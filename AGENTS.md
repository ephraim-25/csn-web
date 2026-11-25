<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Projet CSN — notes

- Site institutionnel du CSN (Next.js 16 App Router + TypeScript + Tailwind v4 + Prisma/SQLite).
- Commandes : `npm run dev`, `npm run build`, `npm run lint`, `npm run db:seed`.
- Base : `npx prisma migrate dev` après modif de `prisma/schema.prisma`.
- Cache Components activé : tout accès runtime (prisma, cookies, searchParams) doit être sous `<Suspense>` + `await connection()`.
- Admin : `/admin/login` — seed via `ADMIN_EMAIL`/`ADMIN_PASSWORD` + `npm run db:seed`. `AUTH_SECRET` dans `.env`.
- Uploads : fichiers déposés dans `public/uploads/` par les actions admin.
- Design tokens dans `src/app/globals.css` (`@theme`) : primary #0A2A66, accent #0A5BD6, yellow #F5C400, red #C8102E, bg #F6F5F0, ink #0F1B33 ; polices Newsreader (titres) / Public Sans (texte).
