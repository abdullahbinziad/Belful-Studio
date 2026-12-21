import { content } from "@/cms/store";
import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/ui";
import { sameAs, site } from "@/content/site";

const sans = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Renoun Studio | Video Production, TVC & Live Streaming Agency in Dhaka",
    template: "%s",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "video production company in Dhaka",
    "TVC production Bangladesh",
    "live streaming service Dhaka",
    "event coverage Dhaka",
    "product photography Dhaka",
    "wedding cinematography Dhaka",
    "creative agency Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_BD",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1 },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#061e28",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { services } = await content();
const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#org`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/brand/renoun-logo-light.webp`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      telephone: site.phoneIntl,
      ...(site.email ? { email: site.email } : {}),
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressCountry: site.countryCode,
      },
      areaServed: site.areaServed.map((a) => ({ "@type": "Place", name: a })),
      openingHours: "Sa-Th 10:00-20:00",
      priceRange: "৳৳",
      sameAs: sameAs(),
      subOrganization: {
        "@type": "Organization",
        name: "Renoun Studio Weddings",
        url: `${site.url}/wedding`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Renoun Studio services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#org` },
      inLanguage: "en",
    },
  ],
};


  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <JsonLd data={orgSchema} />
        <SmoothScroll />
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileBar />
        </MotionProvider>
      </body>
    </html>
  );
}
