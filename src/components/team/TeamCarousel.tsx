"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { TeamMember } from "@/content/team";
import { TeamCard } from "./TeamCard";

const cardSizes = "(min-width: 1280px) 290px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 79vw";

export function TeamCarousel({ members }: { members: TeamMember[] }) {
  const track = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", sync);
    };
  }, [members.length]);

  function move(direction: -1 | 1) {
    const el = track.current;
    if (!el) return;
    const first = el.querySelector("li");
    if (!first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (first.getBoundingClientRect().width + gap), behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <div className="min-w-0">
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Team members, scroll to explore more profiles"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-3 scroll-px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:gap-5 md:px-0 md:scroll-px-0"
      >
        {members.map((member, i) => (
          <motion.li
            key={member.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : Math.min(i, 3) * 0.075, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 shrink-0 basis-[79%] snap-start sm:basis-[calc((100%_-_1rem)/2)] lg:basis-[calc((100%_-_2.5rem)/3)] xl:basis-[calc((100%_-_3.75rem)/4)]"
          >
            <TeamCard member={member} sizes={cardSizes} />
          </motion.li>
        ))}
      </ul>
      {members.length > 1 && !(edges.start && edges.end) && (
        <div className="mt-4 flex items-center gap-6 md:mt-6">
          <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <motion.div className="h-full w-full origin-left bg-coral/80" style={{ scaleX: 0.16 + progress * 0.84 }} />
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label="Previous team member" onClick={() => move(-1)} disabled={edges.start} className="grid size-12 place-items-center rounded-full border border-white/20 text-paper transition-colors hover:border-coral hover:text-coral disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-paper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
            </button>
            <button type="button" aria-label="Next team member" onClick={() => move(1)} disabled={edges.end} className="grid size-12 place-items-center rounded-full border border-white/20 text-paper transition-colors hover:border-coral hover:text-coral disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-paper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
