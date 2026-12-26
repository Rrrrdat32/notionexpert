const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/**
 * Site-wide settings. The public URL comes from the environment, so the
 * default *.vercel.app address works today and a custom domain can be
 * attached later in Vercel without a code change (see DEPLOY.md).
 */
export const site = {
  name: "Notion Expert",
  description:
    "A Notion-style workspace and template showcase for Ofaba.com portfolio projects: a filterable projects database plus the SOPs, checklists and trackers behind every property.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  parent: { name: "Ofaba", url: "https://www.ofaba.com" },
  edited: "December 26, 2026",
};
