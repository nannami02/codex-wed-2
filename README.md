# NAMI Personal Website

A Korean-first personal bio and portfolio with a retro arcade visual identity. Built with the existing Next.js, React and TypeScript stack.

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

Update `lib/content.ts` with the approved profile, email, links, experience and projects. The portfolio starts empty until real projects are supplied. Store project images under `public/` and use their local paths and descriptive alt text. Each project gets a detail route.

The GitHub link currently points to this website's repository. Replace or extend it with the desired public channels. Add a contact email to enable the email link.

## Configuration

Set `SITE_URL` to the canonical site origin for sitemap generation. See `.env.example`. No database or deployment changes are required to run locally.

## Design

See `DESIGN_SYSTEM.md` for colors, components and responsive conventions.

