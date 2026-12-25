# NAMI Portfolio

Korean-first personal design portfolio built with Next.js, React and TypeScript.

## Local development

Install Node.js 20.9 or newer and run

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run typecheck
npm run build
npm start
```

## Content

Edit `lib/content.ts` to update the profile, strengths, projects, experience, education and external links. Project entries generate their own detail pages. The included projects and illustrations are examples. Replace them with approved portfolio materials before publishing.

Set `profile.email` to enable email drafts from the inquiry dialog. Until then, the dialog copies the entered text. It does not send or store inquiries. Set `profile.resumeUrl` to a PDF URL to enable viewing and downloading.

## Deployment and data

Set `SITE_URL` to the canonical origin for sitemap generation. See `.env.example`. Vercel can build this as a Next.js project using the default build command.

Supabase and email delivery are not connected. Database schema, storage and notification integration require a separate design and user approval before implementation. No deployment has been performed.

## Design

See `DESIGN_SYSTEM.md` for visual tokens and component conventions.
