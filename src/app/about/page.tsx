import type { Metadata } from "next";
import Image from "next/image";
import crewPhoto from "../../../public/images/production/event-camera-operator.webp";
import marketPortrait from "../../../public/images/production/market-day-portrait.webp";
import summitPortrait from "../../../public/images/production/ai-summit-portrait.webp";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Cta } from "@/components/sections/Blocks";

export const metadata: Metadata = {
  title: "About Renoun Studio | Creative Production Agency in Dhaka",
  description:
    "Renoun Studio is a Dhaka-based creative agency with two concerns: Renoun Studio for brands, and Renoun Studio Weddings for couples.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Story first", text: "Every frame serves one clear message. Gear and effects come after the idea." },
  { title: "Planned, not improvised", text: "Shot lists, schedules and backups mean shoot days run on time and on budget." },
  { title: "One team, start to finish", text: "Concept, crew, edit and delivery stay with the same people, so nothing gets lost." },
  { title: "Made for where it plays", text: "TV, YouTube, Reels or a trade-fair screen: we cut for the platform." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Renoun Studio"
        title="A Dhaka studio for"
        accent="moving pictures."
        text="Renoun Studio is a creative production agency based in Dhaka, Bangladesh. We make commercials, brand films, live streams, event coverage, product photography and wedding films."
      />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <div className="rounded-3xl border border-white/8 bg-smoke p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.25em] text-coral">For brands</p>
              <h2 className="mt-4 text-3xl font-medium md:text-4xl">Renoun Studio</h2>
              <p className="mt-4 text-paper/65">
                TVC and OVC production, corporate and promotional films, live streaming, event and program coverage,
                product photography, social content and digital marketing.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-ivory p-8 text-rose-ink md:p-10">
              <p className="text-xs uppercase tracking-[0.25em] text-rose">For couples</p>
              <h2 className="mt-4 font-serif text-4xl italic md:text-5xl">Renoun Studio Weddings</h2>
              <p className="mt-4 text-rose-ink/70">
                Wedding photography and cinematography for holud, biye, akdh and boubhat, with drone, live streaming and
                premium albums.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-smoke">
              <Image
                src={crewPhoto}
                alt="Renoun Studio camera operator setting up a cinema camera on a tripod at an outdoor event in Bangladesh"
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-left event-photo-grade"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/50 px-4 py-2 text-xs tracking-wide backdrop-blur">
                On location · Event coverage
              </figcaption>
            </figure>
          </Reveal>
          <div className="md:col-span-6">
            <SectionHeading
              eyebrow="Behind the scenes"
              title="The crew behind"
              accent="the camera."
              text="Every Renoun Studio shoot is run by people who plan the frames before the day: camera positions, lighting, audio and backups. On location, that means setups go up fast and the important moments are never missed."
            />
            <Reveal delay={0.2}>
              <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-paper/75">
                {["Cinema and mirrorless cameras", "Fluid-head tripods and gimbals", "Multi-camera event setups", "Wireless audio and live switching"].map((x) => (
                  <li key={x} className="rounded-2xl border border-white/10 p-4">{x}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="off-set-heading" className="py-16 md:py-24">
        <Container>
          <h2 id="off-set-heading" className="mb-8 text-4xl font-medium tracking-tight md:mb-12 md:text-6xl">
            Away from <span className="font-serif font-normal text-coral italic">the camera.</span>
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <figure className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-smoke">
                <Image src={marketPortrait} alt="A candid portrait at a busy outdoor market" fill placeholder="blur" sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_38%] transition-transform duration-700 group-hover:scale-[1.025]" />
              </div>
              <figcaption className="mt-3 text-sm text-paper/65">A candid moment</figcaption>
            </figure>
            <figure className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-smoke">
                <Image src={summitPortrait} alt="A Renoun Studio team member at the Bangladesh AI Business Summit 2026" fill placeholder="blur" sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_45%] transition-transform duration-700 group-hover:scale-[1.025]" />
              </div>
              <figcaption className="mt-3 text-sm text-paper/65">Bangladesh AI Business Summit 2026</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="How we think" title="What we" accent="believe." />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
            {values.map((v, i) => (
              <StaggerItem key={v.title} className="border-t border-white/10 pt-8">
                <span className="font-serif text-4xl italic text-coral">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-medium">{v.title}</h3>
                <p className="mt-3 max-w-md text-paper/60">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <Cta />
    </>
  );
}
