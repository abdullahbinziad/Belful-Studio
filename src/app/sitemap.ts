import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ["", 1],
    ["/services", 0.9],
    ["/wedding", 0.9],
    ["/packages", 0.8],
    ["/work", 0.8],
    ["/about", 0.6],
    ["/team", 0.6],
    ["/clients", 0.7],
    ["/contact", 0.7],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: "weekly" as const, priority })),
    ...services
      .filter((s) => s.concern === "studio")
      .map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 })),
  ];
}
