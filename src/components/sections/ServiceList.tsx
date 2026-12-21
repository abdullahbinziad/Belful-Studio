"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Service } from "@/content/services";
import { ArrowUpRight } from "../icons";

export function ServiceList({ items }: { items: Service[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useReducedMotion();
  return (
    <ul className="border-t border-white/10" onMouseLeave={() => setHover(null)}>
      {items.map((s, i) => (
        <motion.li
          key={s.slug}
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-white/10"
        >
          <Link
            href={`/services/${s.slug}`}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 py-7 md:gap-10 md:py-9"
          >
            <span className="font-mono text-sm text-paper/40">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0">
              <span
                className={`block text-2xl font-medium tracking-tight transition-all duration-500 md:text-5xl ${
                  hover !== null && hover !== i ? "opacity-30" : "opacity-100"
                } group-hover:translate-x-3 md:group-hover:translate-x-6`}
              >
                {s.name}
              </span>
              <span className="mt-2 block max-w-2xl text-sm text-paper/55 md:text-base">{s.tagline}</span>
            </span>
            <span className="grid size-11 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-ink md:size-14">
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
