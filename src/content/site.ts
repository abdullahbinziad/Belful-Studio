// Central site settings. Edit these values and every page, schema block
// and the llms.txt file pick them up.

export const site = {
  name: "Renoun Studio",
  legalName: "Renoun Studio",
  tagline: "Video production, TVC & live streaming agency in Dhaka",
  description:
    "Renoun Studio is a Dhaka-based creative agency for video production, TVC and OVC, live streaming, event coverage, product photography and wedding cinematography across Bangladesh.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://belful.com").replace(/\/$/, ""),
  phone: "+880 1957 515275",
  phoneIntl: "+8801957515275",
  whatsapp: "8801957515275",
  email: "renounstudio@gmail.com",
  website: "https://www.renounstudio.com",
  websiteLabel: "www.renounstudio.com",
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
    name: "Renoun Studio",
    short: "Studio & Marketing",
    href: "/services",
    line: "TVCs, brand films, live streams and content that moves numbers.",
  },
  {
    slug: "wedding",
    name: "Renoun Studio Weddings",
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
  { label: "Clients", href: "/clients" },
  { label: "Insights", href: "/insights" },
];

export function telLink() {
  return `tel:${site.phoneIntl}`;
}

export function whatsappLink(message = "Hi Renoun Studio, I'd like a quote for a project.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function sameAs() {
  return Object.values(site.social).filter(Boolean);
}
