"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { workCategories, type WorkItem } from "@/content/work";
import { Play } from "../icons";
import { LiteYouTube } from "../LiteYouTube";

export function WorkGrid({ work, limit, filter = true }: { work: WorkItem[]; limit?: number; filter?: boolean }) {
  const [cat, setCat] = useState<string>("All");
  const list = (cat === "All" ? work : work.filter((w) => w.category === cat)).slice(0, limit);

  return (
    <div>
      {filter && (
        <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
          {["All", ...workCategories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${
                cat === c ? "border-coral bg-coral text-ink" : "border-white/15 text-paper/75 hover:border-paper"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
        <AnimatePresence mode="popLayout">
          {list.map((w) => (
            <WorkCard key={w.title} item={w} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function WorkCard({ item }: { item: WorkItem }) {
  const href = item.videoUrl;
  const Inner = (
    <>
      <div
        className="grain relative aspect-[4/3] overflow-hidden rounded-2xl"
        style={{ backgroundColor: item.tone }}
      >
        {item.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.cover} alt={item.title} className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" loading="lazy" />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-110">
            <div className="absolute top-1/3 left-1/4 size-2/3 rounded-full bg-coral/25 blur-3xl" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs tracking-wide backdrop-blur">
          {item.category}
        </span>
        <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
          <Play className="size-6 translate-x-0.5" />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium">{item.title}</h3>
        {item.year && <span className="text-sm text-paper/45">{item.year}</span>}
      </div>
      {item.client && <p className="text-sm text-paper/55">{item.client}</p>}
    </>
  );
  if (item.youtubeId) {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative">
          <LiteYouTube id={item.youtubeId} title={item.title} aspect="aspect-[4/3]" className="rounded-2xl" />
          <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs tracking-wide backdrop-blur">
            {item.category}
          </span>
        </div>
        <h3 className="mt-4 text-lg font-medium">{item.title}</h3>
        {item.client && <p className="text-sm text-paper/55">{item.client}</p>}
      </motion.article>
    );
  }
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block">{Inner}</a>
      ) : (
        <div>{Inner}</div>
      )}
    </motion.article>
  );
}
