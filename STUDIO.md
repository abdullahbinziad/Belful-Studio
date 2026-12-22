# Renoun Studio CMS

## Dokploy

Use the Compose project with the web service behind HTTPS on port 3000. Preserve the original Host header. Set NEXT_PUBLIC_SITE_URL to the public origin. Set POSTGRES_PASSWORD and STUDIO_ADMIN_KEY to **different** random hex secrets, each generated with `openssl rand -hex 32`. Keep both in the deployment secret store. Never prefix either with NEXT_PUBLIC_. The database has no published host port. Preserve the studio-data volume on redeploys. Changing POSTGRES_PASSWORD alone will not rotate an initialized database password.

For an existing PostgreSQL server run the web service separately with DATABASE_URL and STUDIO_ADMIN_KEY. Use a dedicated database and a role with table creation rights. For local development put these values in .env.local and run npm ci and npm run dev. Do not use production credentials in development.

At startup the server seeds the admin account. At startup the server also initializes content and runs the one-time insights-launch-v1 seed. Existing posts (including drafts with matching slugs) take precedence. Preserve studio_seeds in backups to keep deleted articles from returning. Without a database the public pages show bundled defaults and editing is disabled. A database outage during startup blocks initialization. A later outage falls back to bundled content, which may be outdated. Check the logs and restore connectivity before publishing.

## Editing

Open /admin and sign in as admin with the original STUDIO_ADMIN_KEY password. Redeploying preserves that account. Sessions last eight hours. To revoke all sessions, run `DELETE FROM studio_sessions;` in the studio database. Limit login traffic at the reverse proxy.

Select a section, search, add or edit an entry and use the arrows for ordering. Done returns to the list. Draft changes stay in the browser tab until Publish all writes a new revision. Previous version loads the preceding snapshot into the editor for review. Discard cancels edits. Reloading loses unpublished edits. A stale publish fails with 409 to protect more recent work.

Use 11-character YouTube IDs for embedded videos. Keep service slugs stable to preserve incoming links. The dedicated wedding service and homepage remain present. Upload only public images (JPEG, PNG or WebP up to 3 MB). Files receive public URLs immediately and persist even after discarding a draft, so older revisions retain their images.

## Operations

Back up studio_content and studio_media with pg_dump before updates. Keep backups outside the container. Test restores on a separate database. History and media are retained until explicitly pruned. Check storage regularly.

Run npm run lint and npm run build. For an integration test run a disposable PostgreSQL database and a fresh development server with a test key. Run the smoke test only against the disposable server, as it publishes sample content.
Use `npm run dev -- -p 3210` then `STUDIO_TEST_DB=disposable node --env-file=.env.local tests/studio.mjs` with an empty test database.

## Writing articles

In Posts choose Add, give the post a title and a unique lowercase slug, and choose its type. Use the editor for headings, media, links and tables. On phones swipe the toolbar horizontally. Preview shows the sanitized article body. Focus expands the editor.

Choose Draft and Save all to store a private post. Choose Published and Save all to list it under /insights and include it in the sitemap. Saving applies all pending dashboard changes together. Changing a published post to Draft removes its public page. Uploaded images remain publicly accessible by URL. Keep the same slug to preserve links.

Service introductions also use the editor. Unedited introductions still use their original paragraphs.
