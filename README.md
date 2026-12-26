# Notion Expert

A Notion-style workspace and template showcase for the **Ofaba.com** portfolio.

- **Ofaba Projects** (`/`): an interactive database of Ofaba properties with Gallery, Table and Board views and Type / Status / Model filters.
- **System Templates** (`/templates`, `/systems/[slug]`): Affiliate Catalog SOP, SiteStripe Link QA Checklist, Anti-Clone Design Matrix, Launch & Indexing Tracker.
- **Property pages** (`/projects/[slug]`), plus `/disclosure`, `/privacy` and `/terms`.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion (motion respects `prefers-reduced-motion`).

Portfolio data lives in `src/data/projects.ts`; templates in `src/data/systems.ts`.

```bash
npm install
npm run dev
```

Deployment, environment variables and attaching a custom domain: see [DEPLOY.md](./DEPLOY.md).

Independent showcase, not affiliated with Notion Labs, Inc.
