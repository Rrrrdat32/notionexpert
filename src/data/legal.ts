import type { Block } from "./blocks";

export interface LegalDoc {
  slug: string;
  icon: string;
  title: string;
  description: string;
  blocks: Block[];
}

export const legal: Record<"licensing" | "privacy" | "terms", LegalDoc> = {
  licensing: {
    slug: "licensing",
    icon: "📄",
    title: "Licensing & Refunds",
    description: "What you can do with a template, what you can't, and what happens if something is wrong.",
    blocks: [
      { type: "callout", icon: "✅", tone: "accent", text: "Use templates for your own work, personal or commercial. Don't resell or redistribute the template itself." },
      { type: "h2", text: "What you can do" },
      {
        type: "bullets",
        items: [
          "Duplicate a template into your own Notion workspace and change anything in it.",
          "Use it for your own business, your own sites and your own clients' work as part of a service you deliver.",
          "Keep using it after you buy, with no time limit.",
        ],
      },
      { type: "h2", text: "What you can't do" },
      {
        type: "bullets",
        items: [
          "Resell, share, publish or give away the template, in whole or in part, including as part of another template pack.",
          "Share your purchase link or a duplicate link with people who have not bought it.",
          "Present the template, its documentation or its previews as your own product.",
        ],
      },
      { type: "h2", text: "Free templates" },
      { type: "p", text: "Free templates follow the same rules: use them freely in your own work, but don't redistribute them." },
      { type: "h2", text: "Bundles" },
      { type: "p", text: "A bundle gives you the licence for each template in it, on the same terms as buying them separately." },
      { type: "h2", text: "Refunds" },
      {
        type: "p",
        text: "Templates are digital and copied instantly, so refunds are limited. If a template cannot be duplicated, or is materially different from its description, contact us within 14 days of purchase and we will fix it or refund you.",
      },
      { type: "p", text: "We can't refund a change of mind after a template has been duplicated and used. Every template has a live preview so you can check before you buy." },
      { type: "h2", text: "Support" },
      { type: "p", text: "Questions about using a template, or a problem with one, can be sent through the Contact page." },
      { type: "divider" },
      { type: "p", text: "Last updated: December 26, 2026." },
    ],
  },
  privacy: {
    slug: "privacy",
    icon: "🔒",
    title: "Privacy",
    description: "What this site stores, and what it doesn't.",
    blocks: [
      { type: "callout", icon: "🔒", tone: "accent", text: "No accounts and no tracking cookies on this site." },
      { type: "h2", text: "What this site collects" },
      { type: "p", text: "Browsing the store needs no account, and the site does not set advertising or analytics cookies." },
      { type: "h2", text: "Stored on your device" },
      { type: "p", text: "Your browser may keep small display preferences locally, such as an open filter panel. They never leave your device." },
      { type: "h2", text: "Purchases" },
      {
        type: "p",
        text: "When checkout is available it is handled by a payment provider, who collects the details needed to take payment and deliver the template. This site does not see or store card numbers.",
      },
      { type: "h2", text: "Contacting us" },
      { type: "p", text: "If you contact us, we use your message and address only to reply and to support your purchase." },
      { type: "h2", text: "Hosting" },
      { type: "p", text: "The site is hosted on Vercel, which processes standard request data such as IP address and browser type to deliver pages and keep the service secure." },
      { type: "h2", text: "Changes" },
      { type: "p", text: "If this changes, the page is updated and the date below revised." },
      { type: "divider" },
      { type: "p", text: "Last updated: December 26, 2026." },
    ],
  },
  terms: {
    slug: "terms",
    icon: "📜",
    title: "Terms",
    description: "The plain terms for using this store and its templates.",
    blocks: [
      { type: "h2", text: "The store" },
      { type: "p", text: "Notion Expert sells and shares Notion templates. Descriptions, previews and prices may change over time." },
      { type: "h2", text: "Your licence" },
      { type: "p", text: "Purchases come with the licence described on the Licensing & Refunds page. Breaking those terms ends your licence." },
      { type: "h2", text: "No guarantees of results" },
      { type: "p", text: "Templates are tools. We don't promise any business, traffic or financial result from using them, and they are not legal, tax or financial advice." },
      { type: "h2", text: "Availability" },
      { type: "p", text: "We aim to keep the store available but don't promise uninterrupted service. Templates depend on Notion, which can change its own features." },
      { type: "h2", text: "Liability" },
      { type: "p", text: "To the extent allowed by law, our liability for any claim is limited to the amount you paid for the template concerned." },
      { type: "h2", text: "Trademarks" },
      { type: "p", text: "Notion is a trademark of Notion Labs, Inc. This store is independent and not affiliated with, endorsed by or sponsored by Notion Labs, Inc." },
      { type: "divider" },
      { type: "p", text: "Last updated: December 26, 2026." },
    ],
  },
};
