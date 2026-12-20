import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini) are
// all welcome: being readable by AI crawlers is part of the GEO plan.
export default function robots(): MetadataRoute.Robots {
  const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiBots.map((ua) => ({ userAgent: ua, allow: "/" })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
