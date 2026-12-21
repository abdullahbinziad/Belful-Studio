import Image from "next/image";
import { Container, ButtonLink } from "../ui";
import { whatsappLink } from "@/content/site";
import studioHero from "../../../public/images/production/renoun-studio-hero.webp";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pt-[clamp(21rem,53svh,30rem)] pb-16 lg:min-h-[max(42rem,96svh)] lg:items-center lg:pt-28 lg:pb-20">
      <Image
        src={studioHero}
        alt="A Renoun Studio camera operator beside a professional camera in the studio"
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-[36%_center] lg:object-center"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0" />
      <Container className="relative z-10 w-full">
        <div className="lg:ml-auto lg:w-[46%] xl:w-[44%]">
          <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.19em] text-paper md:mb-8">
            <span aria-hidden="true" className="h-px w-7 shrink-0 bg-coral" />
            Creative production studio · Dhaka
          </p>
          <h1 className="text-[clamp(3.2rem,9.4vw,5.4rem)] leading-[0.92] font-semibold tracking-[-0.057em] lg:text-[clamp(3.5rem,5.8vw,5.8rem)]">
            <span className="block">We make</span>
            <span className="block font-serif font-normal text-coral italic tracking-[-0.035em]">brands move</span>
            <span className="block">on screen.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/80 md:mt-8 md:text-lg">
            Renoun Studio is a video production agency in Dhaka, creating TVCs, brand films, live streams, event coverage, product photography and wedding films — from idea to final cut.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href={whatsappLink()} variant="ghost" external>WhatsApp</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
