import { content } from "@/cms/store";
import type { Metadata } from "next";
import { Container, JsonLd } from "@/components/ui";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion";
import { Faq, PackageGrid } from "@/components/sections/Blocks";
import { site, whatsappLink } from "@/content/site";
import { youtubeThumb, youtubeUrl } from "@/content/work";
import { LiteYouTube } from "@/components/LiteYouTube";
import { ArrowUpRight } from "@/components/icons";

export async function generateMetadata():Promise<Metadata>{
  const { services } = await content();
  const s = services.find(x=>x.slug==="wedding-cinematography")!;
 return {
  title: s.metaTitle,
  description: s.metaDescription,
  alternates: { canonical: "/wedding" },
  openGraph: { title: s.metaTitle, description: s.metaDescription, url: "/wedding" },
};}

const events = [
  { name: "Gaye Holud", text: "Colour, music and turmeric. We catch the laughter and the chaos." },
  { name: "Biye & Akdh", text: "The vows, the families, the quiet glances between the big moments." },
  { name: "Boubhat", text: "Elegant portraits and a reception film your guests will ask for." },
  { name: "Pre-wedding", text: "A relaxed couple shoot before the day, in Dhaka or anywhere you love." },
];

export default async function WeddingPage() {
  const { services,packages,work } = await content();
  const s = services.find(x=>x.slug==="wedding-cinematography")!;
  const pkg = packages.filter((p) => p.concern === "wedding");
  const films = work.filter((w) => w.category === "Wedding" && w.youtubeId);
  return (
    <div className="bg-ivory text-rose-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: s.name,
              serviceType: "Wedding photography and cinematography",
              description: s.summary,
              url: `${site.url}/wedding`,
              provider: { "@type": "Organization", name: "Renoun Studio Weddings", parentOrganization: { "@id": `${site.url}/#org` } },
              areaServed: site.areaServed.map((a) => ({ "@type": "Place", name: a })),
            },
            ...films.map((f) => ({
              "@type": "VideoObject",
              name: f.title,
              description: `${f.title}. Wedding film by Renoun Studio Weddings, Bangladesh.`,
              thumbnailUrl: youtubeThumb(f.youtubeId!),
              embedUrl: `https://www.youtube.com/embed/${f.youtubeId}`,
              contentUrl: youtubeUrl(f.youtubeId!),
            })),
            {
              "@type": "FAQPage",
              mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />

      <section className="relative overflow-hidden pt-36 pb-20 md:pt-48 md:pb-32">
        <div aria-hidden="true" className="absolute -top-32 left-1/2 size-[50rem] -translate-x-1/2 rounded-full bg-rose/15 blur-[130px] animate-float" />
        <div aria-hidden="true" className="absolute right-0 bottom-16 size-[26rem] rounded-full bg-coral/25 blur-[110px] animate-float [animation-delay:-5s]" />
        <Container className="relative text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-rose">Renoun Studio Weddings · Dhaka</p>
          </Reveal>
          <h1 className="mx-auto mt-8 max-w-5xl font-serif text-6xl leading-[0.95] md:text-9xl">
            <SplitWords text="Your story," />{" "}
            <SplitWords text="beautifully told." className="italic text-rose" delay={0.2} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-rose-ink/75 md:text-xl">{s.summary}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink("Hi Renoun Studio Weddings, I'd like to check a date for our wedding.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-rose py-2 pr-2 pl-6 font-semibold text-ivory"
              >
                Check your date
                <span className="grid size-8 place-items-center rounded-full bg-ivory/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
              <a href="#packages" className="inline-flex min-h-12 items-center rounded-full border border-rose/30 px-6 font-semibold text-rose hover:bg-rose/5">
                See packages
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-28">
        <Container>
          <h2 className="max-w-3xl font-serif text-5xl leading-none md:text-7xl">
            Every ritual, <span className="italic text-rose">every feeling.</span>
          </h2>
          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {events.map((e, i) => (
              <StaggerItem key={e.name}>
                <div className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[2rem] bg-rose-ink p-7 text-ivory">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-transform duration-[1.4s] group-hover:scale-110"
                    style={{ background: ["#134556", "#542a38", "#173e50", "#234d54"][i] }}
                  >
                    <div className="absolute top-1/4 left-1/4 size-2/3 rounded-full bg-coral/30 blur-3xl" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="relative">
                    <span className="font-mono text-xs text-coral">0{i + 1}</span>
                    <h3 className="mt-2 font-serif text-4xl italic">{e.name}</h3>
                    <p className="mt-3 text-sm text-ivory/80">{e.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-16 md:py-28">
        <Container className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-5xl leading-none md:text-6xl">What&apos;s <span className="italic text-rose">included</span></h2>
            <div className="mt-8 space-y-5 text-lg text-rose-ink/75">
              {s.richIntro!==undefined?<div className="articleCopy" dangerouslySetInnerHTML={{__html:s.richIntro}}/>:s.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="divide-y divide-rose/15 border-y border-rose/15">
              {s.deliverables.map((d, i) => (
                <li key={d} className="flex items-baseline gap-6 py-5 text-xl">
                  <span className="font-mono text-sm text-rose">0{i + 1}</span>
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {films.length > 0 && (
        <section className="py-16 md:py-28">
          <Container>
            <h2 className="font-serif text-5xl leading-none md:text-6xl">Recent <span className="italic text-rose">films</span></h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {films.map((f, i) => (
                <Reveal key={f.youtubeId} delay={(i % 2) * 0.1} className={i === 0 && films.length % 2 === 1 ? "md:col-span-2" : ""}>
                  <LiteYouTube id={f.youtubeId!} title={f.title} className="rounded-[2rem] shadow-2xl shadow-rose-ink/20" />
                  <h3 className="mt-5 font-serif text-3xl italic">{f.title}</h3>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section id="packages" className="scroll-mt-24 py-16 md:py-28">
        <Container>
          <h2 className="font-serif text-5xl leading-none md:text-7xl">Wedding <span className="italic text-rose">packages</span></h2>
          <p className="mt-5 max-w-xl text-rose-ink/70">Every wedding is different. Pick a starting point and we tailor it to your events, guests and venues.</p>
          <div className="mt-12"><PackageGrid items={pkg} light /></div>
        </Container>
      </section>

      <section className="py-16 md:py-28">
        <Container className="grid gap-12 md:grid-cols-12">
          <h2 className="font-serif text-5xl leading-none md:col-span-5 md:text-6xl">Good to <span className="italic text-rose">know</span></h2>
          <div className="md:col-span-7"><Faq items={s.faqs} light /></div>
        </Container>
      </section>

      <section className="py-24 text-center md:py-36">
        <Container>
          <h2 className="mx-auto max-w-4xl font-serif text-6xl leading-[0.95] md:text-8xl">
            Let&apos;s save <span className="italic text-rose">your date.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-rose-ink/70">Peak season dates fill fast. Message us with your dates and venues.</p>
          <a
            href={whatsappLink("Hi Renoun Studio Weddings, I'd like to check a date for our wedding.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center rounded-full bg-rose px-8 font-semibold text-ivory transition-transform hover:scale-105"
          >
            WhatsApp {site.phone}
          </a>
        </Container>
      </section>
    </div>
  );
}
