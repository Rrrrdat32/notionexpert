# Deploying Notion Expert

Notion Expert is a static-friendly Next.js 15 app (App Router, TypeScript, Tailwind CSS, Framer Motion). It deploys to Vercel with zero configuration and runs on the default `*.vercel.app` URL until a custom domain is attached.

## 1. Environment variables

None are required.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Overrides the canonical/sitemap base URL, e.g. `https://example.com`. Leave unset to use Vercel's production URL automatically. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Set by Vercel | Used as the canonical host when `NEXT_PUBLIC_SITE_URL` is not set. |

No API keys, credentials or secrets are used anywhere in this project.

## 2. First deploy

1. Push to `main` on GitHub (`Rrrrdat32/notionexpert`).
2. In Vercel: **Add New → Project → Import** the repository. Framework preset: **Next.js**. Build command `next build`, output handled automatically.
3. Every push to `main` creates a production deployment; other branches get preview URLs.

Local development:

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
```

## 3. Attaching the custom domain later

The domain is intentionally **not** referenced in code or middleware. When it is time:

1. Vercel → project **notionexpert** → **Settings → Domains → Add**.
2. Add the apex domain and the `www` subdomain. Choose one as primary and let Vercel redirect the other to it.
3. At the registrar, add the DNS records Vercel shows (an `A` record for the apex, a `CNAME` for `www`), or point the nameservers to Vercel.
4. Wait for the domain to show **Valid Configuration** and for HTTPS to be issued.
5. Optional: set `NEXT_PUBLIC_SITE_URL` to the primary domain in **Settings → Environment Variables** (Production) and redeploy. Without it, Vercel's production URL is used, which also follows the primary domain once it is assigned.

## 4. Post-deploy verification

Run these against the deployment URL (the `*.vercel.app` address now, the custom domain later):

- [ ] `/` loads the Ofaba Projects database; Gallery, Table and Board views switch; Type / Status / Model filters narrow the list and **Reset** restores it.
- [ ] Sidebar collapses and reopens (desktop) and opens as a drawer (mobile); the search box filters sidebar pages.
- [ ] `/templates` lists four templates; each `/systems/<slug>` page renders callouts, toggles, tables and checklists.
  - `/systems/affiliate-catalog-sop`
  - `/systems/sitestripe-link-qa`
  - `/systems/anti-clone-design-matrix`
  - `/systems/launch-indexing-tracker`
- [ ] `/projects/<slug>` pages open for every property, and live URLs open in a new tab.
- [ ] `/disclosure`, `/privacy`, `/terms` load.
- [ ] `/robots.txt` and `/sitemap.xml` return 200 and use the expected host.
- [ ] With the OS "reduce motion" setting on, pages render without animated transitions.
- [ ] An unknown path (e.g. `/nope`) shows the workspace 404 page.

## 5. Adding a property

Edit `src/data/projects.ts`: fill one of the open slots (or append an entry) with the domain, URLs, status, type, category, monetization and model. Commit to `main`; Vercel redeploys and the property appears in every view.
