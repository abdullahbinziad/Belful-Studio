import { content } from "@/cms/store";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Cta } from "@/components/sections/Blocks";
import { LiteYouTube } from "@/components/LiteYouTube";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Our Work | TVC, Corporate, Event & Wedding Films | Renoun Studio Dhaka",
  description:
    "Portfolio of Renoun Studio, a Dhaka video production agency: TVCs, corporate films, live streams, event coverage, product photography and wedding films.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const { work } = await content();
  const media = work.filter((w) => w.category === "News Media" && w.youtubeId);
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work that"
        accent="speaks."
        text="Commercials, brand films, live events, product shoots and weddings. Filter by category to find work like yours."
      />
      {media.length > 0 && (
        <section className="pb-20 md:pb-28">
          <Container>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="text-4xl font-medium tracking-tight md:text-5xl">
                News media <span className="font-serif italic text-coral">productions</span>
              </h2>
              <p className="max-w-md text-paper/60">
                Interviews and features produced with Bangladeshi news media.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {media.map((m, i) => (
                <Reveal key={m.youtubeId} delay={(i % 2) * 0.1} className={media.length === 1 ? "md:col-span-2" : ""}>
                  <LiteYouTube id={m.youtubeId!} title={m.title} className="rounded-3xl" />
                  <h3 className="mt-5 text-xl font-medium">{m.title}</h3>
                  {m.client && <p className="text-sm text-paper/55">With {m.client}</p>}
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
      <section className="pb-16">
        <Container>
          <h2 className="mb-10 text-4xl font-medium tracking-tight md:text-5xl">All work</h2>
          <WorkGrid work={work} />
        </Container>
      </section>
      <Cta />
    </>
  );
}
