import Link from "next/link";
import { formatPrice, type Package } from "@/content/packages";
import { whatsappLink } from "@/content/site";
import { Check, Plus } from "../icons";
import { Container, ButtonLink } from "../ui";
import { Reveal, Stagger, StaggerItem, SplitWords } from "../motion";

export function PackageGrid({ items, light = false }: { items: Package[]; light?: boolean }) {
  return (
    <Stagger className={`grid gap-5 ${items.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
      {items.map((p) => {
        const featured = p.featured;
        const card = light
          ? featured
            ? "bg-rose text-ivory"
            : "bg-white/70 text-rose-ink border border-rose/15"
          : featured
            ? "bg-coral text-ink"
            : "bg-smoke text-paper border border-white/8";
        const sub = light ? (featured ? "text-ivory/75" : "text-rose-ink/65") : featured ? "text-ink/70" : "text-paper/60";
        return (
          <StaggerItem key={p.name} className="h-full">
            <div className={`relative flex h-full flex-col rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5 md:p-8 ${card}`}>
              {featured && (
                <span className={`absolute top-6 right-6 rounded-full px-3 py-1 text-xs font-semibold ${light ? "bg-ivory text-rose" : "bg-ink text-coral"}`}>
                  Most popular
                </span>
              )}
              <h3 className={`text-2xl font-medium ${light ? "font-serif text-3xl italic" : ""}`}>{p.name}</h3>
              <p className={`mt-2 text-sm ${sub}`}>{p.blurb}</p>
              <p className="mt-8 text-3xl font-semibold tracking-tight">{formatPrice(p)}</p>
              {p.unit && <p className={`text-sm ${sub}`}>{p.unit}</p>}
              <ul className="mt-8 mb-10 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Hi Renoun Studio, I'm interested in the ${p.name} package.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto flex min-h-12 items-center justify-center rounded-full font-semibold transition-opacity hover:opacity-85 ${
                  light
                    ? featured ? "bg-ivory text-rose" : "bg-rose text-ivory"
                    : featured ? "bg-ink text-paper" : "bg-paper text-ink"
                }`}
              >
                Ask about {p.name}
              </a>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

export function Faq({ items, light = false }: { items: { q: string; a: string }[]; light?: boolean }) {
  const border = light ? "border-rose/20" : "border-white/10";
  return (
    <div className={`border-t ${border}`}>
      {items.map((f) => (
        <details key={f.q} className={`group border-b ${border}`}>
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-6 text-lg font-medium md:text-xl">
            {f.q}
            <span className={`grid size-10 shrink-0 place-items-center rounded-full border transition-transform duration-500 group-open:rotate-45 ${border}`}>
              <Plus className="size-4" />
            </span>
          </summary>
          <p className={`max-w-3xl pb-7 ${light ? "text-rose-ink/75" : "text-paper/65"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Cta({ title = "Have a project in mind?", accent = "Let's roll." }: { title?: string; accent?: string }) {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral/15 blur-[120px] md:size-[34rem] animate-float" />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-5xl text-5xl leading-[0.95] font-medium tracking-tight md:text-8xl">
          <SplitWords text={title} />{" "}
          <SplitWords text={accent} className="font-serif italic text-coral" delay={0.2} />
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-paper/65">
            Tell us what you need and when. We reply with a plan and a quote, usually the same day.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Get a quote</ButtonLink>
            <ButtonLink href={whatsappLink()} variant="ghost" external>Chat on WhatsApp</ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-paper/50">
      <ol className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <li key={it.href} className="flex gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-paper/80">{it.name}</span>
            ) : (
              <Link href={it.href} className="hover:text-paper">{it.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
