import { clean } from "@/cms/rich";
import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { authenticate } from "@/cms/admin";
import { database, latest, schema } from "@/cms/store";
const hash = (s: string) => createHash("sha256").update(s).digest();
const fail = (error: string, status = 400) =>
  NextResponse.json({ error }, { status });
export async function POST(req: NextRequest) {
  if (!process.env.DATABASE_URL)
    return fail("Configure DATABASE_URL first.", 503);
  if (
    req.headers.get("x-studio") !== "1" ||
    !URL.canParse(req.headers.get("origin") ?? "") ||
    new URL(req.headers.get("origin")!).host !== req.headers.get("host")
  )
    return fail("Invalid origin", 403);
  const action = req.nextUrl.searchParams.get("action");
  if (Number(req.headers.get("content-length")) > 3000000)
    return fail("Maximum 3 MB", 413);
  try {
    const db = await database();
    const key = (s: string) => hash("studio-admin-v2:" + s).toString("hex");
    const token = key(req.cookies.get("studio")?.value ?? "");
    if (action === "login") {
      const { username, password } = await req.json();
      if (!(await authenticate(db, username, password)))
        return fail("Incorrect username or password", 401);
      const raw = randomBytes(32).toString("hex");
      await db`delete from studio_sessions where expires<=now()`;
      await db`insert into studio_sessions values(${key(raw)},now()+interval '8 hours')`;
      const res = NextResponse.json(await latest());
      res.cookies.set("studio", raw, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        path: "/api/studio",
        maxAge: 28800,
      });
      return res;
    }
    if (
      !(
        await db`select 1 from studio_sessions where token=${token} and expires>now()`
      ).length
    )
      return fail("Sign in to continue", 401);
    if (action === "logout") {
      await db`delete from studio_sessions where token=${token}`;
      const res = NextResponse.json({});
      res.cookies.set("studio", "", { path: "/api/studio", maxAge: 0 });
      return res;
    }
    if (action === "upload") {
      const b = Buffer.from(await req.arrayBuffer());
      const mime =
        b.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
          ? "image/png"
          : b.subarray(0, 3).toString("hex") === "ffd8ff"
            ? "image/jpeg"
            : b.toString("ascii", 0, 4) === "RIFF" &&
                b.toString("ascii", 8, 12) === "WEBP"
              ? "image/webp"
              : null;
      if (!mime || b.length > 3000000)
        return fail("Use PNG, JPEG or WebP up to 3 MB");
      const id = randomUUID();
      await db`insert into studio_media values(${id},${mime},${b})`;
      return NextResponse.json({ url: "/media/" + id });
    }
    if (action === "preview") {
      const { html } = await req.json();
      if (typeof html !== "string" || html.length > 250000)
        return fail("Article too long");
      return NextResponse.json({ html: clean(html) });
    }
    if (action === "save") {
      const { body, revision } = await req.json();
      const result = schema.safeParse(body);
      if (!result.success) {
        const i = result.error.issues[0];
        return fail(i.path.join(" › ") + " " + i.message);
      }
      const saved = await db.begin(async (tx) => {
        await tx`select pg_advisory_xact_lock(758923)`;
        const [last] =
          await tx`select max(revision) as rev from studio_content`;
        if (last.rev !== revision) return null;
        const [r] =
          await tx`insert into studio_content(body) values(${tx.json(result.data)}) returning *`;
        return r;
      });
      return saved
        ? NextResponse.json(saved)
        : fail("Another editor published changes. Reload before editing.", 409);
    }
    if (action === "previous") {
      const [previous] =
        await db`select body,revision from studio_content order by revision desc offset 1 limit 1`;
      if (!previous) return fail("No previous revision yet");
      return NextResponse.json({
        body: schema.parse(previous.body),
        revision: previous.revision,
      });
    }
    if (action === "load") return NextResponse.json(await latest());
    return fail("Unknown action");
  } catch {
    return fail("Unable to complete request. Check database and input.", 503);
  }
}
