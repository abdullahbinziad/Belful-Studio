import { content } from "@/cms/store";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ContactForm } from "@/components/sections/ContactForm";
import { site, telLink, whatsappLink } from "@/content/site";
import { Globe, Mail, Phone, Pin, WhatsApp } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Renoun Studio | Get a Video Production Quote in Dhaka",
  description: `Get a quote from Renoun Studio for video production, TVC, live streaming, event coverage, product photography or wedding films. Call or WhatsApp ${site.phone}.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { services } = await content();
  const items = [
    { icon: <Phone />, label: "Call", value: site.phone, href: telLink() },
    { icon: <WhatsApp />, label: "WhatsApp", value: site.phone, href: whatsappLink() },
    ...(site.email ? [{ icon: <Mail />, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    { icon: <Globe />, label: "Website", value: site.websiteLabel, href: site.website },
    { icon: <Pin />, label: "Studio", value: `${site.city}, ${site.country}` },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's make"
        accent="something great."
        text="Tell us about your project. The form opens WhatsApp with your brief filled in, so you get a reply fast."
      />
      <section className="pb-24 md:pb-32">
        <Container className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ContactForm services={services} />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <ul className="space-y-3">
              {items.map((it) => {
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-coral text-ink">{it.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-sm text-paper/50">{it.label}</span>
                      <span className="block break-words text-lg">{it.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={it.label}>
                    {it.href ? (
                      <a
                        href={it.href}
                        {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 rounded-2xl border border-white/8 p-5 transition-colors hover:border-coral"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-white/8 p-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-sm text-paper/50">Hours: {site.hours}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
