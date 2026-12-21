import { content } from "@/cms/store";
import type { Metadata } from "next";
import { PageHero, Container } from "@/components/ui";
import { ServiceList } from "@/components/sections/ServiceList";
import { Cta } from "@/components/sections/Blocks";

export const metadata: Metadata = {
  title: "Video Production Services in Dhaka | TVC, Live Streaming, Events | Renoun Studio",
  description:
    "All Renoun Studio services: TVC and OVC production, corporate video, live streaming, event coverage, product photography, social media content and digital marketing in Dhaka.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const { services } = await content();
  const studioServices = services.filter(s=>s.concern==="studio");
  return (
    <>
      <PageHero
        eyebrow="Renoun Studio"
        title="Video production services"
        accent="in Dhaka."
        text="Renoun Studio produces commercials, brand films, live streams, event coverage, product photography and social content for businesses across Bangladesh."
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
