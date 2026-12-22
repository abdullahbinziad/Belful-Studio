import { launchPosts } from "@/content/launchPosts";
import { clean } from "./rich";
import { kinds, statuses } from "@/content/postTypes";
import "server-only";
import postgres from "postgres";
import { cache } from "react";
import { connection } from "next/server";
import { z } from "zod";
import { clients } from "@/content/clients";
import { services } from "@/content/services";
import { packages } from "@/content/packages";
import { work, workCategories } from "@/content/work";
import { teamMembers } from "@/content/team";

const text = z.string().trim().min(1).max(5000);
const optional = z.string().max(500).optional();
const image = text.regex(
  /^\/(?:images\/[\w/-]+\.(?:webp|jpg|jpeg|png)|media\/[a-f0-9-]{36})$/,
);
const link = z.url({ protocol: /^https$/ });
const concern = z.enum(["studio", "wedding"]);
const lines = z.array(text).max(100);
const collection = <T extends z.ZodType>(type: T) => z.array(type).max(500);
const rich = z.string().max(250000).transform(clean);
export const schema = z
  .object({
    posts: collection(
      z
        .object({
          title: text,
          slug: z
            .string()
            .max(160)
            .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
          kind: z.enum(kinds),
          status: z.enum(statuses),
          author: text,
          cover: image.or(z.literal("")),
          alt: optional,
          summary: optional,
          metaTitle: optional,
          metaDescription: optional,
          body: rich,
        })
        .refine(
          (p) =>
            p.status === "Draft" || !!p.body.replace(/<[^>]*>/g, "").trim(),
          "Published posts need text",
        ),
    ).default([]),
    hero: z
      .array(
        z.object({
          eyebrow: text,
          title: text,
          accent: text,
          ending: text,
          description: text,
          image,
          alt: text,
        }),
      )
      .length(1),
    clients: collection(
      z.object({
        id: text,
        name: text,
        label: text,
        website: link.or(z.literal("")),
        logo: image,
      }),
    ),
    team: collection(
      z.object({
        id: text,
        name: text,
        designation: text,
        image: image.or(z.literal("")).optional(),
        imagePosition: optional,
      }),
    ),
    work: collection(
      z.object({
        title: text,
        category: z.enum(workCategories),
        client: optional,
        year: optional,
        videoUrl: link.or(z.literal("")).optional(),
        youtubeId: z
          .string()
          .regex(/^([\w-]{11})?$/)
          .optional(),
        cover: image.or(z.literal("")).optional(),
        tone: text.regex(/^#[\da-f]{6}$/i),
      }),
    ),
    packages: collection(
      z.object({
        name: text,
        concern,
        price: z.number().nonnegative().nullable(),
        unit: optional,
        blurb: text,
        features: lines,
        featured: z.boolean().optional(),
      }),
    ),
    services: collection(
      z.object({
        slug: text.regex(/^[a-z0-9-]+$/),
        name: text,
        short: text,
        tagline: text,
        concern,
        keyword: text,
        metaTitle: text,
        metaDescription: text,
        summary: text,
        intro: lines,
        richIntro: rich.optional(),
        deliverables: lines,
        idealFor: lines,
        faqs: z.array(z.object({ q: text, a: text })),
      }),
    ),
  })
  .refine(
    (d) =>
      d.services.some(
        (s) => s.slug === "wedding-cinematography" && s.concern === "wedding",
      ) &&
      d.services.every(
        (s) => s.concern === "studio" || s.slug === "wedding-cinematography",
      ),
    "Keep the wedding service and its original URL",
  )
  .refine(
    (d) =>
      [
        d.posts.map((p) => p.slug),
        d.services.map((s) => s.slug),
        d.clients.map((c) => c.id),
        d.team.map((t) => t.id),
        d.packages.map((p) => p.name),
        d.work.map((w) => w.title),
      ].every((a) => new Set(a).size === a.length),
    "Duplicate name, ID or URL",
  );
export type Content = z.infer<typeof schema>;
const seed = schema.parse({
  posts: launchPosts,
  clients,
  services,
  packages,
  work,
  team: teamMembers.map((m) => ({
    ...m,
    image: "/images/team/" + m.id + ".webp",
  })),
  hero: [
    {
      eyebrow: "Creative production studio · Dhaka",
      title: "We make",
      accent: "brands move",
      ending: "on screen.",
      description:
        "Renoun Studio is a video production agency in Dhaka, creating TVCs, brand films, live streams, event coverage, product photography and wedding films — from idea to final cut.",
      image: "/images/production/renoun-studio-hero.webp",
      alt: "A Renoun Studio camera operator beside a professional camera in the studio",
    },
  ],
});
const url = process.env.DATABASE_URL;
const sql = url
  ? postgres(url, { max: 5, connect_timeout: 4, idle_timeout: 20 })
  : null;
export async function initializeContent(sql: postgres.Sql) {
  await sql.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(758923)`;
    await tx`create table if not exists studio_content (revision serial primary key, body jsonb not null, saved timestamptz default now())`;
    await tx`create table if not exists studio_media (id uuid primary key, mime text not null, data bytea not null)`;
    await tx`create table if not exists studio_sessions (token text primary key, expires timestamptz not null)`;
    await tx`create table if not exists studio_seeds (name text primary key, applied_at timestamptz default now())`;
    const applied =
      await tx`insert into studio_seeds(name) values('insights-launch-v1') on conflict do nothing returning name`;
    if (!applied.length) return;
    const [current] =
      await tx`select body from studio_content order by revision desc limit 1`;
    if (!current) {
      await tx`insert into studio_content(body) values(${tx.json(seed)})`;
      return;
    }
    const existing = schema.parse(current.body).posts;
    const slugs = new Set(existing.map((p) => p.slug));
    const additions = seed.posts.filter((p) => !slugs.has(p.slug));
    if (!additions.length) return;
    const merged = {
      ...current.body,
      posts: [...(current.body.posts ?? []), ...additions],
    };
    schema.parse(merged);
    await tx`insert into studio_content(body) values(${tx.json(merged)})`;
  });
}
async function init() {
  if (!sql) throw Error("DATABASE_URL required");
  await initializeContent(sql);
  return sql;
}
let ready: ReturnType<typeof init> | undefined;
export function database() {
  return (ready ??= init().catch((e) => {
    ready = undefined;
    throw e;
  }));
}
export async function latest() {
  const db = await database();
  const [row] =
    await db`select revision,body,saved from studio_content order by revision desc limit 1`;
  return {
    revision: Number(row.revision),
    body: schema.parse(row.body),
    saved: row.saved,
  };
}
export const content = cache(async (): Promise<Content> => {
  await connection();
  if (!sql) return seed;
  try {
    const body = (await latest()).body;
    return {
      ...body,
      posts: body.posts.filter((p) => p.status === "Published"),
    };
  } catch {
    console.error("Studio database unavailable. Serving bundled content.");
    return seed;
  }
});
