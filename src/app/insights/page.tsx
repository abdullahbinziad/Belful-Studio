import Link from "next/link";
import Image from "next/image";
import { content } from "@/cms/store";
import { Container, PageHero } from "@/components/ui";
export const metadata = {
  title: "Insights & Case Studies | Renoun Studio",
  alternates: { canonical: "/insights" },
};
export default async function Insights() {
  const { posts } = await content();
  return (
    <>
      <PageHero
        eyebrow="Renoun Studio"
        title="Studio"
        accent="Insights"
        text="Production guides, case studies and stories from our team."
      />
      <Container className="grid gap-6 pb-32 md:grid-cols-2 lg:grid-cols-3">
        {posts.length === 0 && <p>Our first article is coming soon.</p>}
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={"/insights/" + p.slug}
            className="overflow-hidden rounded-3xl bg-coal transition hover:-translate-y-1"
          >
            {p.cover && (
              <Image
                src={p.cover}
                alt={p.alt || p.title}
                width={720}
                height={405}
                className="aspect-video w-full object-cover"
              />
            )}
            <div className="p-6">
              <span className="text-sm text-coral">{p.kind}</span>
              <h2 className="my-3 text-2xl font-semibold wrap-anywhere">
                {p.title}
              </h2>
              <p className="text-mute">{p.summary}</p>
            </div>
          </Link>
        ))}
      </Container>
    </>
  );
}
