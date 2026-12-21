export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-brand/80 bg-brand/35 py-6 md:py-8" aria-label={items.join(", ")}>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-3xl font-medium tracking-tight md:text-5xl">
            <span className={i % 2 ? "font-serif italic text-coral" : ""}>{t}</span>
            <svg viewBox="0 0 24 24" className="size-5 text-coral/70" aria-hidden="true">
              <path d="M6 3.5v17l15-8.5z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
