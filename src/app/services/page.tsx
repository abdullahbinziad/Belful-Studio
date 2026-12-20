import type { Metadata } from "next";
import { PageHero, Container } from "@/components/ui";
import { ServiceList } from "@/components/sections/ServiceList";
import { Cta } from "@/components/sections/Blocks";
import { studioServices } from "@/content/services";

export const metadata: Metadata = {
  title: "Video Production Services in Dhaka | TVC, Live Streaming, Events | Belful",
  description:
    "All Belful services: TVC and OVC production, corporate video, live streaming, event coverage, product photography, social media content and digital marketing in Dhaka.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Belful Studio & Marketing"
        title="Video production services"
        accent="in Dhaka."
        text="Belful Studio & Marketing produces commercials, brand films, live streams, event coverage, product photography and social content for businesses across Bangladesh."
      />
      <section className="pb-10">
        <Container>
          <ServiceList items={studioServices} />
        </Container>
      </section>
      <Cta />
    </>
  );
}
