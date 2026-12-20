export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/8 py-6 md:py-8" aria-label={items.join(", ")}>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-3xl font-medium tracking-tight md:text-5xl">
            <span className={i % 2 ? "font-serif italic text-gold" : ""}>{t}</span>
            <svg viewBox="0 0 24 24" className="size-5 text-gold/70" aria-hidden="true">
              <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
