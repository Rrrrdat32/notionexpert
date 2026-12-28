/**
 * Site-wide settings. The live address is https://www.notionexpert.com
 * (the bare domain redirects there). NEXT_PUBLIC_SITE_URL can override it.
 */
export const site = {
  name: "Notion Expert",
  domain: "NotionExpert.com",
  tagline: "Notion templates for content, clients and launches. Coming soon.",
  description:
    "Notion Expert is an upcoming store of ready-made Notion templates for content publishers, freelancers and site builders: content calendars, SEO planners, client portals, launch trackers, SOP libraries and more. Coming soon.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.notionexpert.com").replace(/\/$/, ""),
  parent: { name: "Ofaba", url: "https://www.ofaba.com" },
  contactUrl: "https://www.ofaba.com/contact",
  /** Set a public support address here (or via env) and it appears on /contact. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  edited: "December 28, 2026",
  updatedISO: "2026-12-28",
};
