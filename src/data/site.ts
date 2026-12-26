const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/**
 * Site-wide settings. The public URL comes from the environment, so the
 * default *.vercel.app address works today and a custom domain can be
 * attached later in Vercel without a code change (see DEPLOY.md).
 */
export const site = {
  name: "Notion Expert",
  tagline: "Notion templates that run your content, clients and launches.",
  description:
    "Notion Expert is a store of ready-made Notion templates for content publishers, freelancers and site builders. Preview every template, then duplicate it into your own workspace.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  parent: { name: "Ofaba", url: "https://www.ofaba.com" },
  /** Set a public support address here (or via env) and it appears on /contact. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  edited: "December 26, 2026",
};
