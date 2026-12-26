import type { Tone } from "@/lib/tones";
import type { Block } from "./blocks";

export const kinds = ["SOP", "Checklist", "Matrix", "Tracker"] as const;
export type Kind = (typeof kinds)[number];

export interface SystemTemplate {
  slug: string;
  title: string;
  icon: string;
  kind: Kind;
  summary: string;
  owner: string;
  updated: string;
  cover: string;
  blocks: Block[];
}

export const kindTone: Record<Kind, Tone> = { SOP: "blue", Checklist: "green", Matrix: "purple", Tracker: "orange" };

export const systems: SystemTemplate[] = [
  {
    slug: "affiliate-catalog-sop",
    title: "Affiliate Catalog SOP",
    icon: "📦",
    kind: "SOP",
    summary: "One product in, one verified card out: intake, data entry, images, publishing and verification for every Ofaba Amazon catalog.",
    owner: "Ofaba Studio",
    updated: "2026-12-26",
    cover: "linear-gradient(120deg, #EAF1FC 0%, #F3F0E8 100%)",
    blocks: [
      {
        type: "callout",
        icon: "📌",
        tone: "accent",
        text: "One product in, one verified card out. This SOP is how every Ofaba Amazon catalog (LEA Jewels, Tree Jewels, TailsTrail) adds a product without drift in data, tone or design.",
      },
      { type: "h2", text: "1. Intake" },
      {
        type: "p",
        text: "Every product arrives as a pair: a clean product photo and a SiteStripe short link created by hand in the Amazon Associates toolbar. Nothing is added from a link alone.",
      },
      {
        type: "todo",
        items: [
          { text: "Product photo saved (clean background, at least 800px wide)" },
          { text: "SiteStripe short link copied (`link.amazon/…` or `amzn.to/…`)" },
          { text: "Rating, review count and price noted from the product page" },
          { text: "Variant (colour, size, pack) written down so the photo matches the link" },
        ],
      },
      { type: "h2", text: "2. Write the entry" },
      {
        type: "table",
        columns: ["Field", "Rule", "Example"],
        rows: [
          ["slug", "Brand + product + variant, kebab-case", "`lanswood-6-piece-dog-grooming-kit`"],
          ["title", "Brand first, plain words, no keyword stuffing", "Lanswood 6-Piece Grooming Kit"],
          ["category", "One of the catalog's fixed categories", "`grooming-care`"],
          ["priceTier", "A bucket, never an exact price", "Under $15"],
          ["badge", "Only at 4.4★ or more with a meaningful review count", "Editor's Choice"],
          ["note", "One practical sentence a friend would say", "Gentle enough for short coats"],
          ["addedAt", "ISO date of the day it went live", "`2026-12-26`"],
        ],
      },
      {
        type: "callout",
        icon: "⚠️",
        tone: "yellow",
        text: "Prices change daily on Amazon. Catalogs show a price tier instead of a price, so a card is never wrong the next morning.",
      },
      { type: "h2", text: "3. Image" },
      {
        type: "bullets",
        items: [
          "File name = slug + variant, e.g. `augwind-grooming-gloves-navy-blue.png`",
          "Stored in `public/images/products/`",
          "Alt text describes the product, not the brand slogan",
        ],
      },
      { type: "h2", text: "4. Publish and verify" },
      {
        type: "numbered",
        items: [
          "Commit the image and the entry together with a message like `Add <product>`",
          "Wait for the Vercel deployment to report **Ready**",
          "Open the live card and the product page",
          "Click the Amazon button once and confirm it lands on the same product and variant",
          "Run the SiteStripe Link QA Checklist",
        ],
      },
      {
        type: "toggle",
        title: "When a product has no photo yet",
        items: [
          "Do not publish a placeholder card. Keep the entry out of the catalog until the photo exists.",
          "Empty cards read as a broken store to visitors and to reviewers.",
        ],
      },
      {
        type: "toggle",
        title: "When a product is discontinued",
        items: [
          "Remove the entry and its image in one commit.",
          "If a guide links to it, swap the pick in the same commit so no link breaks.",
        ],
      },
      { type: "divider" },
      { type: "quote", text: "A catalog is trusted one accurate card at a time." },
    ],
  },
  {
    slug: "sitestripe-link-qa",
    title: "SiteStripe Link QA Checklist",
    icon: "🔗",
    kind: "Checklist",
    summary: "A two-minute check for every new or edited Amazon link: destination, variant, tag, attributes, disclosure and mobile behaviour.",
    owner: "Ofaba Studio",
    updated: "2026-12-26",
    cover: "linear-gradient(120deg, #E9F3EC 0%, #F1F4EA 100%)",
    blocks: [
      {
        type: "callout",
        icon: "⏱️",
        tone: "accent",
        text: "Run this on every new or edited Amazon link before it ships. It takes about two minutes and catches almost every broken card.",
      },
      { type: "h2", text: "Link" },
      {
        type: "todo",
        items: [
          { text: "Short link opens the exact product page, not a search or a store page" },
          { text: "Variant on the page matches the photo on the card" },
          { text: "Associate tag is present after the redirect (look for `tag=` in the address)" },
          { text: "Link opens in a new tab" },
          { text: "Link carries `rel=\"sponsored nofollow noopener\"`" },
        ],
      },
      { type: "h2", text: "Page" },
      {
        type: "todo",
        items: [
          { text: "Affiliate disclosure is visible on the page or linked in the footer" },
          { text: "No exact price or “today only” wording on the card" },
          { text: "No Amazon star graphics copied onto the card" },
          { text: "Button label is honest: “View on Amazon” or “Check price on Amazon”" },
          { text: "Product image is the merchant photo or our own, never a screenshot of Amazon" },
        ],
      },
      { type: "h2", text: "Devices" },
      {
        type: "todo",
        items: [
          { text: "Mobile: the button is reachable with a thumb and not covered by banners" },
          { text: "Desktop: the card grid does not jump when the image loads" },
        ],
      },
      { type: "h2", text: "Common failures" },
      {
        type: "table",
        columns: ["Symptom", "Likely cause", "Fix"],
        rows: [
          ["Lands on a search page", "Link copied from a search result", "Recreate it from the product page in SiteStripe"],
          ["Wrong colour opens", "Link created on a different variant", "Select the variant first, then create the link"],
          ["No tag after redirect", "Plain product URL pasted", "Use SiteStripe → Text → Short link"],
          ["Button does nothing on mobile", "Overlay or stacking issue", "Check sticky headers and cookie banners"],
        ],
      },
      {
        type: "callout",
        icon: "🔒",
        tone: "gray",
        text: "Links are created by hand in SiteStripe. This workspace documents process only: account credentials, logins and any private tooling are never published here.",
      },
    ],
  },
  {
    slug: "anti-clone-design-matrix",
    title: "Anti-Clone Design Matrix",
    icon: "🧬",
    kind: "Matrix",
    summary: "A side-by-side matrix that keeps every Ofaba property visually distinct: mood, layout skeleton, hero rhythm, type, palette and signature interaction.",
    owner: "Ofaba Studio",
    updated: "2026-12-26",
    cover: "linear-gradient(120deg, #F1ECF6 0%, #EEF1F8 100%)",
    blocks: [
      {
        type: "callout",
        icon: "🎯",
        tone: "accent",
        text: "Every Ofaba property should be recognisable at a glance and never mistaken for a sibling. Before a new build, fill a column here and compare it with every other column.",
      },
      { type: "h2", text: "The matrix" },
      {
        type: "table",
        columns: ["Dimension", "LEA Jewels", "Tree Jewels", "TailsTrail", "Notion Expert"],
        rows: [
          ["Mood", "Quiet editorial luxury", "Nature-crafted, story-led", "Playful outdoors, practical", "Calm workspace, documentary"],
          ["Layout skeleton", "Magazine sections and numbered edits", "Story chapters with botanical framing", "Shop grid with a pack builder", "Sidebar, document canvas, databases"],
          ["Hero rhythm", "Statement line with one editor's pick", "Rooted headline with collection chips", "Audience switcher, trip-based entry", "No hero: cover, page icon, title"],
          ["Type", "Refined display serif", "Organic serif with a soft sans", "Rounded, friendly sans", "System UI sans at document scale"],
          ["Palette", "Warm ivory and gold", "Forest, moss and bark", "Trail green on cream", "Off-white canvas, ink, one blue accent"],
          ["Signature interaction", "Curated edits", "Collection story pages", "Build your pet's pack", "Gallery, Table and Board views"],
          ["Card system", "Editorial product tiles", "Heirloom story cards", "Tagged gear cards with size chips", "Database cards with property pills"],
        ],
      },
      { type: "h2", text: "Rules" },
      {
        type: "numbered",
        items: [
          "No two properties share a hero structure.",
          "No shared component library between consumer properties: patterns are rebuilt, not imported.",
          "A palette may share at most one colour family with a sibling.",
          "Copy voice is written per property; no reused headlines or taglines.",
          "Logos and monograms are unique per property.",
        ],
      },
      {
        type: "toggle",
        title: "How to run a clone check",
        items: [
          "Put screenshots of the new build and its two closest siblings side by side at the same width.",
          "Cover the logos. If someone can still match them, the build fails.",
          "Change the dimension that gave it away, then repeat.",
        ],
      },
      {
        type: "toggle",
        title: "Adding a new column",
        items: [
          "Add the property to src/data/projects.ts first.",
          "Fill every dimension before any visual design starts.",
          "If two cells in a row read the same as a sibling's, rewrite yours.",
        ],
      },
    ],
  },
  {
    slug: "launch-indexing-tracker",
    title: "Launch & Indexing Tracker",
    icon: "🚀",
    kind: "Tracker",
    summary: "Ten stages from first commit to indexed pages: preview deploy, content QA, domain, canonical, sitemap, Google, Bing, AI discovery and monitoring.",
    owner: "Ofaba Studio",
    updated: "2026-12-26",
    cover: "linear-gradient(120deg, #FCEFE3 0%, #F4F0E6 100%)",
    blocks: [
      {
        type: "callout",
        icon: "🧭",
        tone: "accent",
        text: "From first commit to indexed pages. A property is only marked **Live** in the projects database when every stage below is done.",
      },
      { type: "h2", text: "Stages" },
      {
        type: "table",
        columns: ["Stage", "Done when", "Where"],
        rows: [
          ["1. Repository", "Code pushed to `main` with a clean history", "GitHub"],
          ["2. Preview deploy", "Build is Ready on the default `*.vercel.app` URL", "Vercel"],
          ["3. Content QA", "Every card has a photo and every link passes QA", "SiteStripe Link QA"],
          ["4. Domain", "Apex and www attached, one canonical host, HTTPS issued", "Vercel Domains"],
          ["5. Canonical & metadata", "Canonical, Open Graph and structured data use the final domain", "Next.js metadata"],
          ["6. Sitemap & robots", "`/sitemap.xml` and `/robots.txt` live and correct", "Next.js metadata routes"],
          ["7. Google", "Property verified, sitemap submitted, key pages inspected", "Google Search Console"],
          ["8. Bing", "Site verified, sitemap submitted, IndexNow key in place", "Bing Webmaster Tools"],
          ["9. AI discovery", "`/llms.txt` published and AI crawlers allowed", "robots.txt, llms.txt"],
          ["10. Monitor", "Coverage checked a week after launch and errors fixed", "Search Console, Bing"],
        ],
      },
      { type: "h2", text: "Launch-day checklist" },
      {
        type: "todo",
        items: [
          { text: "Preview URL reviewed on mobile and desktop" },
          { text: "Domain attached and redirecting to one host" },
          { text: "Canonical URL points at the final domain" },
          { text: "Sitemap submitted to Google and Bing" },
          { text: "Home, one category and one detail page inspected in Search Console" },
        ],
      },
      {
        type: "toggle",
        title: "Why the domain comes after the preview",
        items: [
          "The default Vercel URL lets the whole site be checked before a domain is involved.",
          "Canonical tags should switch to the final domain only once it is attached, so search engines never index the preview host as the main one.",
        ],
      },
      {
        type: "toggle",
        title: "This workspace's own status",
        items: [
          "Stages 1 to 3 are done on the default Vercel URL.",
          "The custom domain will be attached later in Vercel Domains, following DEPLOY.md in the repository.",
        ],
      },
    ],
  },
];

export function getSystem(slug: string): SystemTemplate | undefined {
  return systems.find((s) => s.slug === slug);
}
