import { content } from "@/cms/store";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { ClientCard } from "@/components/clients/ClientCard";
import { Stagger, StaggerItem } from "@/components/motion";
import { Cta } from "@/components/sections/Blocks";

export const metadata: Metadata = {
  title: "Our Clients | Renoun Studio",
  description: "Meet the organizations that have worked with Renoun Studio.",
  alternates: { canonical: "/clients" },
};

export default async function ClientsPage() {
  const { clients } = await content();
  return (
    <>
      <PageHero eyebrow="Our clients" title="Our Valuable" accent="Clients." text="Meet the organizations that have worked with Renoun Studio." />
      <section aria-label="Our clients" className="bg-ivory py-14 text-brand md:py-20">
        <Container>
          <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-5">
            {clients.map(client => (
              <StaggerItem key={client.id} className="h-full">
                <ClientCard client={client} detailed />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
      <Cta />
    </>
  );
}
