import { content } from "@/cms/store";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import eventPhoto from "../../../../public/images/production/event-coverage-camera.webp";
import { Container, Eyebrow, JsonLd, ButtonLink } from "@/components/ui";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion";
import { Breadcrumbs, Cta, Faq, PackageGrid } from "@/components/sections/Blocks";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { productionProcess } from "@/content/services";
import { site, whatsappLink } from "@/content/site";
import { Check } from "@/components/icons";


export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { services } = await content();
  const { slug } = await params;
  const s = services.find(x=>x.slug===slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { services,packages,work } = await content();
  const { slug } = await params;
  const s = services.find(x=>x.slug===slug);
  if (!s || s.concern !== "studio") notFound();

  const related = services.filter((x) => x.concern === "studio" && x.slug !== s.slug).slice(0, 3);
  const pkg = packages.filter((p) => p.concern === "studio");
  const url = `${site.url}/services/${s.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: s.name,
              serviceType: s.name,
              description: s.summary,
              url,
              provider: { "@id": `${site.url}/#org` },
              areaServed: site.areaServed.map((a) => ({ "@type": "Place", name: a })),
            },
            {
              "@type": "FAQPage",
              mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
                { "@type": "ListItem", position: 3, name: s.name, item: url },
              ],
            },
          ],
        }}
      />

      <section className="relative overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
        <div aria-hidden="true" className="absolute -top-40 right-[-15%] size-[45rem] rounded-full bg-coral/10 blur-[120px] animate-float" />
        <Container className="relative">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: s.name, href: `/services/${s.slug}` }]} />
          <Reveal className="mt-8"><Eyebrow>{s.keyword}</Eyebrow></Reveal>
          <SplitWords as="h1" text={s.name} className="mt-6 block max-w-5xl text-5xl leading-[0.98] font-medium tracking-tight md:text-8xl" />
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-3xl text-xl text-paper/75 md:text-2xl">{s.summary}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Get a quote</ButtonLink>
              <ButtonLink href={whatsappLink(`Hi Renoun Studio, I'd like a quote for ${s.name}.`)} variant="ghost" external>
                WhatsApp
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-14 md:grid-cols-12">
          <div className="space-y-6 text-lg text-paper/70 md:col-span-7">
            {s.richIntro!==undefined?<div className="articleCopy" dangerouslySetInnerHTML={{__html:s.richIntro}}/>:s.intro.map((p) => (
              <Reveal key={p}><p>{p}</p></Reveal>
            ))}
            <Reveal>
              <h2 className="pt-6 text-sm uppercase tracking-[0.2em] text-paper/45">Ideal for</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.idealFor.map((x) => (
                  <span key={x} className="rounded-full border border-white/12 px-4 py-2 text-sm text-paper/80">{x}</span>
                ))}
              </div>
            </Reveal>
            {slug === "event-coverage" && (
              <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-smoke">
                <Image src={eventPhoto} alt="Camera screen framing a live stage event" fill placeholder="blur" sizes="(min-width: 768px) 58vw, 100vw" className="object-cover object-[50%_72%]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-sm font-medium text-white">Capturing moments on the event floor</figcaption>
              </figure>
            )}
          </div>
          <Reveal className="md:col-span-5">
            <div className="rounded-3xl border border-white/8 bg-smoke p-8">
              <h2 className="text-2xl font-medium">What you get</h2>
              <ul className="mt-6 space-y-4">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-paper/80">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-coral text-ink"><Check className="size-3.5" /></span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <h2 className="text-4xl font-medium tracking-tight md:text-5xl">Our <span className="font-serif italic text-coral">process</span></h2>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-5">
            {productionProcess.map((p, i) => (
              <StaggerItem key={p.step} className="rounded-2xl border border-white/8 p-6">
                <span className="font-mono text-sm text-coral">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-medium">{p.step}</h3>
                <p className="mt-2 text-sm text-paper/60">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <h2 className="mb-12 text-4xl font-medium tracking-tight md:text-5xl">Related <span className="font-serif italic text-coral">work</span></h2>
          <WorkGrid work={work} limit={3} filter={false} />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <h2 className="mb-12 text-4xl font-medium tracking-tight md:text-5xl">Packages</h2>
          <PackageGrid items={pkg} />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-12">
          <h2 className="text-4xl font-medium tracking-tight md:col-span-5 md:text-5xl">
            {s.short} <span className="font-serif italic text-coral">FAQ</span>
          </h2>
          <div className="md:col-span-7"><Faq items={s.faqs} /></div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <h2 className="text-sm uppercase tracking-[0.2em] text-paper/45">Other services</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="rounded-2xl border border-white/8 p-6 transition-colors hover:border-coral">
                <h3 className="text-xl font-medium">{r.name}</h3>
                <p className="mt-2 text-sm text-paper/55">{r.tagline}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Cta />
    </>
  );
}
