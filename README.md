# Belful website

Website for **Belful**, a Dhaka creative agency (Belful Studio & Marketing, Belful Wedding).
Built with Next.js 16 (App Router), Tailwind CSS 4 and Motion. Every page is prerendered static HTML for speed and SEO.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where to edit content

All content lives in `src/content/` (no dashboard yet):

| File | What it holds |
| --- | --- |
| `site.ts` | Name, phone, WhatsApp, email, social links, domain |
| `services.ts` | Every service page: copy, deliverables, FAQs, SEO title/description |
| `packages.ts` | Packages and prices (`price: null` shows "Custom quote") |
| `work.ts` | Portfolio items (placeholders now: add real titles, YouTube links, covers) |

Images go in `public/images/` and are referenced as `/images/...`.
To show the real showreel, pass a YouTube id: `<Showreel videoId="..." />` in `src/app/page.tsx`.

## SEO / GEO built in

- Per-page titles, descriptions and canonicals
- JSON-LD: Organization/ProfessionalService, Service, FAQPage, BreadcrumbList
- `/sitemap.xml`, `/robots.txt` (AI crawlers allowed), `/llms.txt`, generated Open Graph image

## Deploy on Dokploy

1. In Dokploy create an **Application** from this GitHub repo, branch `main`.
2. Build type: **Dockerfile** (the repo's `Dockerfile`).
3. Add build arg / env `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (used for canonical URLs, sitemap and schema).
4. Container port: **3000**. Add the domain and enable HTTPS (Let's Encrypt).
5. Turn on auto-deploy so each push to `main` redeploys.
