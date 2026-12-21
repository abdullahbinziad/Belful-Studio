// Central site settings. Edit these values and every page, schema block
// and the llms.txt file pick them up.

export const site = {
  name: "Belful",
  legalName: "Belful Studio & Marketing",
  tagline: "Video production, TVC & live streaming agency in Dhaka",
  description:
    "Belful is a Dhaka-based creative agency for video production, TVC and OVC, live streaming, event coverage, product photography and wedding cinematography across Bangladesh.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://belful.com").replace(/\/$/, ""),
  phone: "01772065894",
  phoneIntl: "+8801772065894",
  whatsapp: "8801772065894",
  email: "", // add the business email when ready
  city: "Dhaka",
  country: "Bangladesh",
  countryCode: "BD",
  areaServed: ["Dhaka", "Chattogram", "Sylhet", "Bangladesh"],
  hours: "Sat–Thu, 10:00–20:00",
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    linkedin: "",
  } as Record<string, string>,
};

export const concerns = [
  {
    slug: "studio",
    name: "Belful Studio & Marketing",
    short: "Studio & Marketing",
    href: "/services",
    line: "TVCs, brand films, live streams and content that moves numbers.",
  },
  {
    slug: "wedding",
    name: "Belful Wedding",
    short: "Wedding",
    href: "/wedding",
    line: "Cinematic wedding films and photography for holud, biye and boubhat.",
  },
];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Wedding", href: "/wedding" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
];

export function telLink() {
  return `tel:${site.phoneIntl}`;
}

export function whatsappLink(message = "Hi Belful, I'd like a quote for a project.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function sameAs() {
  return Object.values(site.social).filter(Boolean);
}
