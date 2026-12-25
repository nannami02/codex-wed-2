# NAMI Personal Website

A mobile-first personal bio and portfolio built with Next.js, React and TypeScript.

## Local development

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run typecheck
npm run build
```

## Content

Edit `lib/content.ts` to update the profile, links, email, projects and optional experience or education. Portfolio links and sections appear when projects are registered. The contact link appears when an email is provided. The existing GitHub link points to this site's repository.

Project images can be stored under `public/` and referenced by local paths with descriptive alt text. Each project generates a detail page.

## Configuration

Set `SITE_URL` to the canonical site origin for sitemap generation. See `.env.example`.

## Design

See `DESIGN_SYSTEM.md` for visual conventions.
