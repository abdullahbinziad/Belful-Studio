# Renoun Studio website

Website for **Renoun Studio**, a Dhaka creative agency (Renoun Studio, Renoun Studio Weddings).
Built with Next.js 16 (App Router), Tailwind CSS 4 and Motion. PostgreSQL stores published content, uploads and the administrator account.

## Default administrator

The web server creates one administrator in PostgreSQL at startup, before the first login. No manual seed command is needed.

| Login field | Value |
| --- | --- |
| Dashboard | `/admin` on your HTTPS domain |
| Username | `admin` (prefilled) |
| Initial password | The original value of `STUDIO_ADMIN_KEY` from your deployment secrets |

1. Run `openssl rand -hex 32` twice. Use one result for `POSTGRES_PASSWORD` and the other for `STUDIO_ADMIN_KEY`. Save the admin password in your password manager. Keep both values private.
2. In Dokploy, set both secrets in the Compose environment before deploying. Compose supplies `DATABASE_URL` to the web service. For local development set `DATABASE_URL` and `STUDIO_ADMIN_KEY` in an untracked `.env.local` using a separate test database.
3. Deploy and open `/admin`. Sign in with the credentials above. The initial password must be 32–256 characters. If a configured database is empty and this secret is missing or invalid, startup fails.

Keep the `studio-data` volume across deployments. The database stores a salted scrypt hash. Subsequent starts preserve the existing account and password, even if the environment value changes. Changing the seed secret does not reset the password. Sessions last eight hours. See [STUDIO.md](STUDIO.md) for editing and backup instructions.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where to edit content

Use `/admin` for the homepage hero, services, packages, clients, team and portfolio. The files in `src/content/` provide initial values and static site settings.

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

## Deploy on Dokploy (Compose)

1. In Dokploy create a **Compose** service from this GitHub repo, branch `feature/studio-dashboard` (or `main` after merging).
2. Compose type: **Docker Compose**, compose path: `./docker-compose.yml`.
3. Environment tab: set both secrets above and `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (used for canonical URLs, sitemap and schema).
4. Domains tab: **Add Domain**, service `web`, container port `3000`, HTTPS on with Let's Encrypt.
   Point the domain's DNS `A` record at the server first.
5. Deploy and check the dashboard login.
