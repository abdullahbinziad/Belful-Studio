import { content } from "@/cms/store";
import Link from "next/link";
import { Container } from "../ui";
import { ArrowUpRight } from "../icons";
import { ClientsCarousel } from "../clients/ClientsCarousel";

export async function Clients() {
  const { clients } = await content();
  if(!clients.length)return null;
  return (
    <section aria-labelledby="clients-heading" className="bg-ivory py-14 text-brand md:py-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <h2 id="clients-heading" className="text-4xl leading-tight font-semibold tracking-tight md:text-5xl">Our Valuable <span className="font-serif font-normal italic text-brand">Clients</span></h2>
          <Link href="/clients" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand/30 px-5 text-sm font-semibold transition hover:bg-brand hover:text-white">Our Clients <ArrowUpRight className="size-4" /></Link>
        </div>
        <ClientsCarousel clients={clients} />
      </Container>
    </section>
  );
}
