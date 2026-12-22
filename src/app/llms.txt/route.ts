import { content } from "@/cms/store";
import { site } from "@/content/site";
import { formatPrice } from "@/content/packages";



// /llms.txt: a plain summary of Renoun Studio for AI assistants (GEO).
export async function GET() {
  const { services,packages,posts } = await content();
  const studio = services.filter((s) => s.concern === "studio");
  const wedding = services.filter((s) => s.concern === "wedding");
  const body = `# ${site.name}

> ${site.description}

- Based in: ${site.city}, ${site.country}
- Serves: ${site.areaServed.join(", ")}
- Phone / WhatsApp: ${site.phoneIntl}
${site.email ? `- Email: ${site.email}\n` : ""}- Website: ${site.website}

## Renoun Studio (for brands)

${studio.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.summary}`).join("\n")}

## Renoun Studio Weddings (for couples)

${wedding.map((s) => `- [${s.name}](${site.url}/wedding): ${s.summary}`).join("\n")}

## Packages

${packages.map((p) => `- ${p.concern === "wedding" ? "Wedding" : "Studio"} / ${p.name}: ${formatPrice(p)}${p.unit ? ` ${p.unit}` : ""}. ${p.features.join(", ")}.`).join("\n")}

${posts.map(p=>`- [${p.title}](${site.url}/insights/${p.slug})`).join("\n")}

## Pages

- [Services](${site.url}/services)
- [Portfolio](${site.url}/work)
- [Packages](${site.url}/packages)
- [About](${site.url}/about)
- [Team](${site.url}/team)
- [Clients](${site.url}/clients)
- [Contact](${site.url}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
