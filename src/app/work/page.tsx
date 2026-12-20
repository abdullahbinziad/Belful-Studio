import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Cta } from "@/components/sections/Blocks";

export const metadata: Metadata = {
  title: "Our Work | TVC, Corporate, Event & Wedding Films | Belful Dhaka",
  description:
    "Portfolio of Belful, a Dhaka video production agency: TVCs, corporate films, live streams, event coverage, product photography and wedding films.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work that"
        accent="speaks."
        text="Commercials, brand films, live events, product shoots and weddings. Filter by category to find work like yours."
      />
      <section className="pb-16">
        <Container>
          <WorkGrid />
        </Container>
      </section>
      <Cta />
    </>
  );
}
