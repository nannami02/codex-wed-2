# NAMI Portfolio

A Korean-first personal designer portfolio built with Next.js, React and TypeScript.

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

Edit `lib/content.ts` to manage the profile, strengths, projects, experience, education and contact links. Projects are displayed in array order. The first project is featured. Add local images under `public/` with descriptive alt text. Optional project galleries accept `src`, `alt`, `width`, `height` and `caption`. Each project has a detail route.

The existing GitHub link points to this site's repository. Add a public email to enable email contact. Empty content is identified as such.

## Identity artwork

The decorative identity form is original site artwork and does not represent a portfolio project. Its WebP can be regenerated with `node scripts/generate-identity-art.cjs` after installing dependencies.

## Configuration

Set `SITE_URL` to the canonical site origin for sitemap generation. See `.env.example`.

## Design

See `DESIGN_SYSTEM.md` for visual conventions.
