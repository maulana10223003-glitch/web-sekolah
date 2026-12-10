<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Stack

- Next.js 16.4.6 App Router (`src/app`), React 19, TypeScript strict, Tailwind CSS v4.
- Package manager: npm (`package-lock.json`).
- Path alias: `@/*` -> `src/*` (`tsconfig.json`).

## Commands

- `npm run dev` — dev server on http://localhost:3000.
- `npm run build` — static export; output goes to `out/`.
- `npm run lint` — runs `eslint` directly (flat config, not `next lint`).
- No test suite and no typecheck script; use `npx tsc --noEmit` to typecheck.
- `npm start` does **not** work with this config; serve `out/` with any static server.

## Static export constraints

`next.config.ts` sets `output: "export"`, `trailingSlash: true`, and unoptimized images. Server-only features are unavailable: cookies/headers, Server Actions, middleware, rewrites/redirects, draft mode, route handlers that read `Request`, dynamic routes without `generateStaticParams()`, and the default `next/image` loader.

- Dynamic routes need `generateStaticParams()` (see `src/app/berita/[slug]/page.tsx`, which also sets `dynamicParams = false`).
- Metadata routes `src/app/sitemap.ts` and `src/app/robots.ts` must export `const dynamic = "force-static"` or the export build fails.
- Internal `href`s are written without a trailing slash (`/berita`, `/berita/${slug}`); `trailingSlash` adds it in output. Do not hardcode `.html` or `/index.html`.

## Content & routing

- Site settings/nav: `src/lib/site.ts`. Page content (program keahlian, berita, galeri, profil, PPDB) lives in `src/lib/content.ts` as static placeholder data with exported types. To adopt a headless CMS, replace these data sources with build-time fetches; keep the component contracts.
- Routes live in `src/app` (`/`, `/profil`, `/jurusan`, `/berita`, `/berita/[slug]`, `/galeri`, `/ppdb`, `/kontak`); shared UI in `src/components/`. Design tokens (brand palette) are in `src/app/globals.css` `@theme`.
- All UI copy and data are Indonesian — keep edits in Indonesian, do not translate to English.
- Gallery and news items can use real photos via the optional `image` field; `gallery-showcase.tsx`/`gallery-grid.tsx`/`news-card.tsx` and the news detail hero fall back to a tone gradient when `image` is empty. Brand assets live in `public/images/brand/`, activity photos in `public/images/galeri/`, and teacher photos in `public/images/guru/`. Staff photos are auto-matched by name slug via `src/lib/staff.ts` (server-only; keep out of client imports).
- Indonesian guide to editing photos/content: `docs/STRUKTUR-FOLDER.md`.

## Tailwind v4

Tailwind is wired through the Turbopack CSS loader in `next.config.ts` (`@tailwindcss/turbopack`), not PostCSS. There is no `tailwind.config.*` or `postcss.config.*`. Define theme tokens in `@theme inline` inside `src/app/globals.css`.

## Notes

- `src/app/layout.tsx` uses generated route types (e.g. `LayoutProps<"/">`) from `.next/types`; run a build/dev once if types are missing.
- `next-env.d.ts` is generated and gitignored — do not edit it.
- Static assets live in `public/`; referenced with root-absolute paths.
