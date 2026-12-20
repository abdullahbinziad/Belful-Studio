/** Text wordmark with a small jasmine (beli phul) mark. Swap for the real logo file when ready. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7 text-gold" aria-hidden="true">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx="16" cy="8.5" rx="4.2" ry="7" fill="currentColor" opacity="0.92" transform={`rotate(${r} 16 16)`} />
        ))}
        <circle cx="16" cy="16" r="3" fill="#0a0a0b" />
      </svg>
      <span className="text-xl font-semibold tracking-tight">
        Belful<span className="text-gold">.</span>
      </span>
    </span>
  );
}
