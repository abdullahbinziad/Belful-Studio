import { content } from "@/cms/store";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { Cta, PackageGrid } from "@/components/sections/Blocks";

export const metadata: Metadata = {
  title: "Packages & Pricing | Video Production & Wedding Packages in Dhaka | Renoun Studio",
  description:
    "Renoun Studio packages for Reels, brand films, TVC production, live streaming and wedding photography and cinematography in Dhaka. Ask for a tailored quote.",
  alternates: { canonical: "/packages" },
};

export default async function PackagesPage() {
  const { packages } = await content();
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title="Clear packages,"
        accent="tailored to you."
        text="Start from a package and we adjust crew, shoot days and deliverables to your brief. Every quote is itemised, with no hidden costs."
      />
      <section className="py-10 md:py-16">
        <Container>
          <h2 className="mb-10 text-3xl font-medium tracking-tight md:text-5xl">Studio &amp; Marketing</h2>
          <PackageGrid items={packages.filter((p) => p.concern === "studio")} />
        </Container>
      </section>
      <section className="mt-16 bg-ivory py-20 text-rose-ink md:py-28">
        <Container>
          <h2 className="mb-10 font-serif text-5xl italic md:text-6xl">Renoun Studio Weddings</h2>
          <PackageGrid items={packages.filter((p) => p.concern === "wedding")} light />
        </Container>
      </section>
      <Cta title="Need something custom?" accent="Just ask." />
    </>
  );
}
