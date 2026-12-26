import type { Block } from "./blocks";

export interface LegalDoc {
  slug: string;
  icon: string;
  title: string;
  description: string;
  cover: string;
  blocks: Block[];
}

const cover = "linear-gradient(120deg, #F1F1EF 0%, #F7F6F3 100%)";

export const legal: Record<"disclosure" | "privacy" | "terms", LegalDoc> = {
  disclosure: {
    slug: "disclosure",
    icon: "📎",
    title: "Affiliate & Portfolio Disclosure",
    description: "How the properties listed in this workspace earn money, and what this workspace itself is.",
    cover,
    blocks: [
      {
        type: "callout",
        icon: "💬",
        tone: "accent",
        text: "Short version: this workspace sells nothing. Some of the properties it lists earn a commission when you buy through their links.",
      },
      { type: "h2", text: "Affiliate links on listed properties" },
      {
        type: "p",
        text: "Several Ofaba properties listed here, including LEA Jewels, Tree Jewels and TailsTrail, are Amazon affiliate catalogs. As an Amazon Associate, those properties earn from qualifying purchases. The price you pay is the same whether or not you use an affiliate link.",
      },
      {
        type: "p",
        text: "Travel and media properties may work with travel partners or sponsors. Each property publishes its own disclosure on its own site.",
      },
      { type: "h2", text: "This workspace" },
      {
        type: "bullets",
        items: [
          "Notion Expert has no affiliate links, ads, checkout or sign-up.",
          "Links to properties open their public sites; anything you buy there is between you and that site or merchant.",
          "Portfolio details such as status and business model are descriptive and may change.",
        ],
      },
      { type: "h2", text: "Independence from Notion" },
      {
        type: "p",
        text: "Notion Expert is an independent showcase that uses a document-and-database style. It is not affiliated with, endorsed by or sponsored by Notion Labs, Inc. Notion is a trademark of Notion Labs, Inc.",
      },
      { type: "h2", text: "Contact" },
      { type: "p", text: "Questions about the portfolio can be sent through ofaba.com." },
      { type: "divider" },
      { type: "p", text: "Last updated: December 26, 2026." },
    ],
  },
  privacy: {
    slug: "privacy",
    icon: "🔒",
    title: "Privacy",
    description: "What this site stores, and what it doesn't.",
    cover,
    blocks: [
      { type: "callout", icon: "🔒", tone: "accent", text: "No accounts, no forms, no tracking cookies." },
      { type: "h2", text: "What we collect" },
      {
        type: "p",
        text: "This site has no sign-up, contact form or checkout, and it does not set advertising or analytics cookies.",
      },
      { type: "h2", text: "Stored on your device" },
      {
        type: "p",
        text: "The sidebar remembers whether you collapsed it, using your browser's local storage. Nothing else is stored, and it never leaves your device.",
      },
      { type: "h2", text: "Hosting" },
      {
        type: "p",
        text: "The site is hosted on Vercel, which processes standard request data such as IP address and browser type to deliver pages and keep the service secure. Vercel's own privacy policy describes that processing.",
      },
      { type: "h2", text: "Links to other sites" },
      {
        type: "p",
        text: "Links to Ofaba properties and other sites are governed by those sites' own privacy policies.",
      },
      { type: "h2", text: "Changes" },
      { type: "p", text: "If anything here changes, this page will be updated and the date below revised." },
      { type: "divider" },
      { type: "p", text: "Last updated: December 26, 2026." },
    ],
  },
  terms: {
    slug: "terms",
    icon: "📜",
    title: "Terms",
    description: "The plain terms for using this workspace and its templates.",
    cover,
    blocks: [
      { type: "h2", text: "Use of this site" },
      {
        type: "p",
        text: "Notion Expert is an informational showcase of Ofaba portfolio projects and the process templates behind them.",
      },
      { type: "h2", text: "Templates" },
      {
        type: "p",
        text: "System templates are shared as-is. You may adapt them for your own work. They are not legal, financial or tax advice, and following them does not guarantee any result with Amazon, search engines or any other platform.",
      },
      { type: "h2", text: "Third-party sites" },
      {
        type: "p",
        text: "Links to properties and other sites are provided for convenience. Their content, products and terms are their own.",
      },
      { type: "h2", text: "No warranty" },
      {
        type: "p",
        text: "The site is provided without warranties of any kind. To the extent allowed by law, Ofaba is not liable for losses arising from its use.",
      },
      { type: "h2", text: "Trademarks" },
      {
        type: "p",
        text: "Notion is a trademark of Notion Labs, Inc. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates. Other names belong to their owners.",
      },
      { type: "divider" },
      { type: "p", text: "Last updated: December 26, 2026." },
    ],
  },
};
