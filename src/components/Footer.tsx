import { content } from "@/cms/store";
import Link from "next/link";
import { concerns, site, telLink, whatsappLink } from "@/content/site";
import { Logo } from "./Logo";

export async function Footer() {
  const { services } = await content();
  const studioServices = services.filter(s=>s.concern==="studio");
  const year = new Date().getFullYear();
  const socials = Object.entries(site.social).filter(([, v]) => v);
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-coal pb-28 lg:pb-10">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-paper/60">{site.description}</p>
            <div className="mt-6 flex flex-col gap-1 text-paper/80">
              <a href={telLink()} className="hover:text-coral">{site.phone}</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-coral">
                WhatsApp us
              </a>
              {site.email && <a href={`mailto:${site.email}`} className="hover:text-coral">{site.email}</a>}
              <a href={site.website} target="_blank" rel="noopener noreferrer" className="break-words hover:text-coral">{site.websiteLabel}</a>
              <span className="text-paper/50">{site.city}, {site.country}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm uppercase tracking-[0.2em] text-paper/40">Services</h2>
            <ul className="mt-5 space-y-2.5">
              {studioServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-paper/75 hover:text-paper">{s.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm uppercase tracking-[0.2em] text-paper/40">{site.name}</h2>
            <ul className="mt-5 space-y-2.5">
              {concerns.map((c) => (
                <li key={c.slug}><Link href={c.href} className="text-paper/75 hover:text-paper">{c.short}</Link></li>
              ))}
              <li><Link href="/work" className="text-paper/75 hover:text-paper">Work</Link></li>
              <li><Link href="/packages" className="text-paper/75 hover:text-paper">Packages</Link></li>
              <li><Link href="/about" className="text-paper/75 hover:text-paper">About</Link></li>
              <li><Link href="/team" className="text-paper/75 hover:text-paper">Team</Link></li>
              <li><Link href="/clients" className="text-paper/75 hover:text-paper">Clients</Link></li>
              <li><Link href="/contact" className="text-paper/75 hover:text-paper">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm uppercase tracking-[0.2em] text-paper/40">Follow</h2>
            <ul className="mt-5 space-y-2.5">
              {socials.length ? (
                socials.map(([k, v]) => (
                  <li key={k}>
                    <a href={v} target="_blank" rel="noopener noreferrer" className="capitalize text-paper/75 hover:text-paper">{k}</a>
                  </li>
                ))
              ) : (
                <li className="text-paper/50">Social links coming soon</li>
              )}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-20 select-none whitespace-nowrap text-center text-[clamp(2.4rem,11.8vw,8.8rem)] leading-[0.94] font-semibold tracking-tighter text-outline"
        >
          {site.name}
        </p>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-sm text-paper/45 md:flex-row">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p>Video production, TVC, live streaming and wedding films in Dhaka, Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
