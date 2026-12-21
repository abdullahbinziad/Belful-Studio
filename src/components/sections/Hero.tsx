import Image from "next/image";
import { Container, ButtonLink } from "../ui";
import { whatsappLink } from "@/content/site";
import eventPhoto from "../../../public/images/production/event-camera-operator.webp";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20 lg:flex lg:min-h-[min(880px,95svh)] lg:items-center">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 -left-40 -z-10 size-[42rem] rounded-full bg-gold/8 blur-[130px]" />
      <Container className="w-full">
        <div className="grid items-center gap-10 lg:grid-cols-[0.93fr_1.07fr] lg:gap-10 xl:gap-14">
          <div className="relative py-4 md:py-8">
            <p className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.19em] text-gold md:mb-9">
              <span aria-hidden="true" className="h-px w-7 shrink-0 bg-gold" />
              Creative production studio · Dhaka
            </p>
            <h1 className="text-[clamp(3.2rem,8.3vw,6.15rem)] leading-[0.91] font-semibold tracking-[-0.057em] lg:text-[clamp(3.75rem,6.1vw,6rem)]">
              <span className="block">We make</span>
              <span className="block font-serif font-normal text-gold italic tracking-[-0.035em]">brands move</span>
              <span className="block">on screen.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/70 md:mt-9 md:text-lg">
              Belful is a video production agency in Dhaka, creating TVCs, brand films, live streams, event coverage, product photography and wedding films — from idea to final cut.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href={whatsappLink()} variant="ghost" external>WhatsApp</ButtonLink>
            </div>
          </div>

          <figure className="group relative min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-smoke md:rounded-[2rem] lg:aspect-[5/4]">
              <Image
                src={eventPhoto}
                alt="Belful camera operator adjusting a professional camera on a tripod during an outdoor event shoot"
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1280px) 640px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover object-left event-photo-grade transition-transform duration-700 group-hover:scale-[1.025]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-5 py-5 text-sm font-medium text-white md:px-7 md:py-6">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-gold" />
              Behind the scenes · Event production
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
