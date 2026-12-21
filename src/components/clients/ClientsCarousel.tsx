"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/cms/store";
import { ClientCard } from "./ClientCard";

export function ClientsCarousel({clients}:{clients: Content["clients"]}) {
  const scroller = useRef<HTMLDivElement>(null);
  const firstRow = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const node = scroller.current;
    if (!node || paused || interacting || motionPreference.matches) return;
    let frame = 0;
    let last = 0;
    let fractional = 0;
    const tick = (time: number) => {
      const distance = firstRow.current?.getBoundingClientRect().width ?? 0;
      if (last && distance > 0) {
        fractional += Math.min(time - last, 50) * 0.035;
        const pixels = Math.floor(fractional);
        fractional -= pixels;
        if (pixels) node.scrollLeft = (node.scrollLeft + pixels) % distance;
      }
      last = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, interacting]);

  function step(direction: number) {
    setPaused(true);
    scroller.current?.scrollBy({ left: direction * 240, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" aria-label="Previous clients" onClick={() => step(-1)} className="grid size-10 place-items-center rounded-full border border-brand/25 text-xl text-brand hover:bg-brand/10">‹</button>
        <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? "Play client carousel" : "Pause client carousel"} className="rounded-full border border-brand/25 px-4 text-xs font-semibold text-brand hover:bg-brand/10">{paused ? "Play" : "Pause"}</button>
        <button type="button" aria-label="Next clients" onClick={() => step(1)} className="grid size-10 place-items-center rounded-full border border-brand/25 text-xl text-brand hover:bg-brand/10">›</button>
      </div>
      <div ref={scroller} tabIndex={0} aria-label="Client logos; scroll horizontally" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={() => setInteracting(false)} onTouchStart={() => setPaused(true)} className="overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max">
          <div ref={firstRow} className="flex shrink-0 gap-4 pr-4">
            {clients.map(client => <div className="w-[185px] shrink-0 md:w-[232px]" key={client.id}><ClientCard client={client} /></div>)}
          </div>
          <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4">
            {clients.map(client => <div className="w-[185px] shrink-0 md:w-[232px]" key={client.id}><ClientCard client={client} /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
