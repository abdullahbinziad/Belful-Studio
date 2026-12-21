import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "./icons";
import { Reveal, SplitWords } from "./motion";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-coral ${className}`}>
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>}
      <h2 className="mt-5 text-4xl leading-[1.02] font-medium tracking-tight md:text-6xl">
        <SplitWords text={title} />
        {accent && (
          <>
            {" "}
            <SplitWords text={accent} className="font-serif italic text-coral" delay={0.2} />
          </>
        )}
      </h2>
      {text && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-lg text-paper/65">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "coral",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "coral" | "ghost";
  external?: boolean;
}) {
  const cls =
    variant === "coral"
      ? "bg-coral text-ink hover:bg-paper"
      : "border border-white/20 text-paper hover:border-paper hover:bg-white/5";
  const inner = (
    <>
      {children}
      <span className="grid size-7 place-items-center rounded-full bg-ink/10 transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </>
  );
  const className = `group inline-flex min-h-12 items-center gap-3 rounded-full py-2 pr-2 pl-6 font-semibold transition-colors duration-300 ${cls}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{inner}</a>
  ) : (
    <Link href={href} className={className}>{inner}</Link>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PageHero({ eyebrow, title, accent, text }: { eyebrow: string; title: string; accent?: string; text: string }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-48 md:pb-24">
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-coral/10 blur-[120px] animate-float" />
      <Container className="relative">
        <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <h1 className="mt-6 max-w-5xl text-5xl leading-[0.98] font-medium tracking-tight md:text-8xl">
          <SplitWords text={title} />
          {accent && (
            <>
              {" "}
              <SplitWords text={accent} className="font-serif italic text-coral" delay={0.25} />
            </>
          )}
        </h1>
        <Reveal delay={0.3}>
          <p className="mt-8 max-w-2xl text-lg text-paper/65 md:text-xl">{text}</p>
        </Reveal>
      </Container>
    </section>
  );
}
