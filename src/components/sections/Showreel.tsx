"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Play } from "../icons";

/**
 * Scroll-scaled showreel frame. Set `videoId` to a YouTube id to make it
 * play the real reel (loaded only on click, so the page stays fast).
 */
export function Showreel({ videoId }: { videoId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [reduce ? 24 : 48, 24]);

  return (
    <section aria-label="Showreel" className="px-3 py-10 md:px-6 md:py-20">
      <motion.div
        ref={ref}
        style={{ scale, borderRadius: radius }}
        className="grain relative mx-auto aspect-[4/5] max-w-[1400px] overflow-hidden bg-smoke sm:aspect-video"
      >
        {playing && videoId ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title="Renoun Studio showreel"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <div aria-hidden="true" className="absolute inset-0">
              <div className="absolute top-1/4 left-1/5 size-[70%] rounded-full bg-coral/20 blur-[100px] animate-float" />
              <div className="absolute right-0 bottom-0 size-[60%] rounded-full bg-rose/40 blur-[110px] animate-float [animation-delay:-3s]" />
            </div>
            <Viewfinder />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center">
              <button
                type="button"
                onClick={() => videoId && setPlaying(true)}
                aria-label={videoId ? "Play showreel" : "Showreel coming soon"}
                className="group relative grid size-24 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 hover:scale-110 md:size-32"
              >
                <span aria-hidden="true" className="absolute inset-0 rounded-full border border-paper/40 animate-ping [animation-duration:2.4s]" />
                <Play className="size-8 translate-x-0.5 md:size-10" />
              </button>
              <p className="text-sm uppercase tracking-[0.3em] text-paper/70">
                Showreel {new Date().getFullYear()}
              </p>
            </div>
          </>
        )}
      </motion.div>
    </section>
  );
}

function Viewfinder() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const start = performance.now();
    const id = setInterval(() => {
      const t = (performance.now() - start) / 1000;
      const f = Math.floor((t * 25) % 25);
      const s = Math.floor(t % 60);
      const m = Math.floor((t / 60) % 60);
      const pad = (n: number) => String(n).padStart(2, "0");
      setTc(`00:${pad(m)}:${pad(s)}:${pad(f)}`);
    }, 40);
    return () => clearInterval(id);
  }, []);
  const corner = "absolute size-8 border-paper/60 md:size-12";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-5 font-mono text-[11px] text-paper/70 md:inset-10 md:text-xs">
      <span className={`${corner} top-0 left-0 border-t border-l`} />
      <span className={`${corner} top-0 right-0 border-t border-r`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} right-0 bottom-0 border-r border-b`} />
      <span className="absolute top-3 left-12 flex items-center gap-2 md:top-4 md:left-16">
        <span className="size-2 rounded-full bg-red-500 animate-blink" /> REC
      </span>
      <span className="absolute top-3 right-12 md:top-4 md:right-16">4K · 25P</span>
      <span className="absolute bottom-3 left-12 md:bottom-4 md:left-16">{tc}</span>
      <span className="absolute right-12 bottom-3 md:right-16 md:bottom-4">ISO 800 · f/2.8</span>
    </div>
  );
}
