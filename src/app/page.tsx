import { content } from "@/cms/store";
import Link from "next/link";
import { Clients } from "@/components/sections/Clients";
import { Hero } from "@/components/sections/Hero";
import { OnLocation } from "@/components/sections/OnLocation";
import { Marquee } from "@/components/sections/Marquee";
import { ServiceList } from "@/components/sections/ServiceList";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Team } from "@/components/sections/Team";
import { Cta, Faq } from "@/components/sections/Blocks";
import { Container, SectionHeading, ButtonLink, JsonLd } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ArrowUpRight } from "@/components/icons";
import { concerns, site } from "@/content/site";
import { productionProcess } from "@/content/services";

const homeFaqs = [
  {
    q: "What does Renoun Studio do?",
    a: "Renoun Studio is a creative production agency in Dhaka, Bangladesh. We produce TVCs and online commercials, corporate and promotional videos, multi-camera live streams, event coverage, product photography, social media content and, through Renoun Studio Weddings, wedding photography and cinematography.",
  },
  {
    q: "Do you work outside Dhaka?",
    a: "Yes. We are based in Dhaka and travel with our crew and equipment anywhere in Bangladesh, including Chattogram, Sylhet, Gazipur and Narayanganj.",
  },
  {
    q: "How do I get a quote?",
    a: `Send your brief through the contact form or WhatsApp us at ${site.phone}. Share the type of video, date, location and rough budget, and we reply with a plan and a quote.`,
  },
  {
    q: "How much does video production cost in Bangladesh?",
    a: "It depends on crew size, shoot days, locations and post-production. A short social video costs far less than a full TVC with casting and sets. Tell us your goal and budget and we will suggest the best option for it.",
  },
];

export default async function Home() {
  const { services,work } = await content();
  const studioServices = services.filter(s=>s.concern==="studio");
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <Hero />
      <Marquee items={["TVC & OVC", "Brand films", "Live streaming", "Event coverage", "Product photography", "Wedding films", "Reels & social"]} />
      <Clients />
      <OnLocation />

      {/* Concerns */}
      <section className="py-20 md:py-32">
        <Container>
          <SectionHeading eyebrow="One studio, two houses" title="Made for" accent="your story." />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
            {concerns.map((c, i) => (
              <StaggerItem key={c.slug}>
                <Link
                  href={c.href}
                  className={`group grain relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl p-8 md:aspect-[5/4] md:p-12 ${
                    i === 0 ? "bg-smoke" : "bg-ivory text-rose-ink"
                  }`}
                >
                  <div aria-hidden="true" className={`absolute -right-20 -bottom-20 size-96 rounded-full blur-3xl transition-transform duration-[1.2s] group-hover:scale-125 ${i === 0 ? "bg-coral/25" : "bg-rose/25"}`} />
                  <span className={`relative text-xs uppercase tracking-[0.25em] ${i === 0 ? "text-coral" : "text-rose"}`}>
                    {i === 0 ? "Brands & businesses" : "Couples & families"}
                  </span>
                  <div className="relative">
                    <h3 className={`text-4xl leading-none tracking-tight md:text-6xl ${i === 1 ? "font-serif italic" : "font-medium"}`}>{c.name}</h3>
                    <p className={`mt-4 max-w-md ${i === 0 ? "text-paper/65" : "text-rose-ink/70"}`}>{c.line}</p>
                    <span className={`mt-8 inline-flex items-center gap-2 font-semibold ${i === 0 ? "text-coral" : "text-rose"}`}>
                      Explore <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Services */}
      <section className="py-20 md:py-32">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="Production, end to"
              accent="end."
              text="From the first idea to the final export, one team handles concept, crew, shoot and post."
            />
            <Reveal><ButtonLink href="/services" variant="ghost">All services</ButtonLink></Reveal>
          </div>
          <ServiceList items={studioServices} />
        </Container>
      </section>

      {/* Work */}
      <section className="py-20 md:py-32">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Selected work" title="Frames we're" accent="proud of." />
            <Reveal><ButtonLink href="/work" variant="ghost">See all work</ButtonLink></Reveal>
          </div>
          <WorkGrid work={work} limit={6} filter={false} />
        </Container>
      </section>

      {/* Process */}
      <section className="py-20 md:py-32">
        <Container>
          <SectionHeading eyebrow="How we work" title="Five steps from brief to" accent="final cut." />
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 md:grid-cols-5">
            {productionProcess.map((p, i) => (
              <StaggerItem key={p.step} className="bg-ink p-7 md:min-h-72">
                <span className="font-serif text-5xl italic text-coral">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-xl font-medium">{p.step}</h3>
                <p className="mt-3 text-sm text-paper/60">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <Team />

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHeading eyebrow="FAQ" title="Questions," accent="answered." />
          </div>
          <div className="md:col-span-7">
            <Faq items={homeFaqs} />
          </div>
        </Container>
      </section>

      <Cta />
    </>
  );
}
