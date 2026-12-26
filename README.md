# Notion Expert

A storefront for ready-made Notion templates. Visitors browse a filterable catalog, open a live preview of each template, read the databases and SOPs it includes, and request or buy it.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

## Edit the catalog

Everything for sale lives in `src/data/templates.ts`: templates, prices, bundles and FAQ. Set a template's `checkoutUrl` to your payment or duplicate link and its button changes from "Request access" to a real purchase link. Prices and bundle discounts are placeholders to adjust.

Legal copy is in `src/data/legal.ts`; site name and contact settings are in `src/data/site.ts`.
