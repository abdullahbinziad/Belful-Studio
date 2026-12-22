import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { content } from "@/cms/store";
import { site } from "@/content/site";
import { JsonLd } from "@/components/ui";
async function lookup({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  return (await content()).posts.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/insights/[slug]">) {
  const p = await lookup(props);
  const title = p.metaTitle || p.title,
    description = p.metaDescription || p.summary,
    url = site.url + "/insights/" + p.slug;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      ...(p.cover ? { images: [site.url + p.cover] } : {}),
    },
  } as const;
}
export default async function Article(props: PageProps<"/insights/[slug]">) {
  const p = await lookup(props);
  return (
    <article className="mx-auto max-w-4xl px-6 pt-36 pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": p.kind === "Blog" ? "BlogPosting" : "Article",
          headline: p.title,
          author: {
            "@type": p.author === site.name ? "Organization" : "Person",
            name: p.author,
          },
          image: p.cover ? site.url + p.cover : undefined,
          description: p.summary,
        }}
      />
      <Link className="text-coral" href="/insights">
        ← Insights
      </Link>{" "}
      · {p.kind}
      <h1 className="my-6 text-4xl font-semibold wrap-anywhere md:text-6xl">
        {p.title}
      </h1>
      <p className="mb-8 text-mute">{p.author}</p>
      {p.cover && (
        <Image
          src={p.cover}
          width={1280}
          height={720}
          alt={p.alt || p.title}
          className="mb-10 w-full rounded-2xl"
        />
      )}
      <div
        className="articleCopy rounded-2xl bg-white p-5 text-ink md:p-10"
        dangerouslySetInnerHTML={{ __html: p.body }}
      />
    </article>
  );
}
