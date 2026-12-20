"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Container, ButtonLink } from "../ui";
import { whatsappLink } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  const lines = [
    { text: "We make", cls: "" },
    { text: "brands move", cls: "font-serif italic text-gold font-normal" },
    { text: "on screen.", cls: "" },
  ];

  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] items-end overflow-hidden pt-28 pb-28 md:pb-20">
      {/* light leaks */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute -top-1/4 -left-1/4 size-[60rem] rounded-full bg-gold/15 blur-[140px] animate-float" />
        <div className="absolute -right-1/4 bottom-[-30%] size-[50rem] rounded-full bg-rose/30 blur-[140px] animate-float [animation-delay:-4s]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,var(--color-ink))]" />
      </div>

      <motion.div style={{ y, opacity: fade }} className="relative w-full">
        <Container>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-paper/60"
          >
            <span className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5">
              <span className="size-2 rounded-full bg-red-500 animate-blink" aria-hidden="true" />
              Rec
            </span>
            Creative production studio · Dhaka, Bangladesh
          </motion.div>

          <h1 className="text-[15vw] leading-[0.9] font-semibold tracking-[-0.04em] md:text-[9.5vw] xl:text-[9rem]">
            {lines.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${l.cls}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.12 }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.9 }}
              className="max-w-xl text-lg text-paper/70 md:text-xl"
            >
              Belful is a video production agency in Dhaka. TVCs, brand films, live streaming, event coverage,
              product photography and wedding films, from idea to final cut.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1.05 }}
              className="flex flex-wrap gap-3"
            >
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href={whatsappLink()} variant="ghost" external>
                WhatsApp
              </ButtonLink>
            </motion.div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}
