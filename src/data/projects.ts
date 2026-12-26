import type { Tone } from "@/lib/tones";

export const statuses = ["Live", "Building", "Planned"] as const;
export const types = ["Affiliate catalog", "Travel guide", "Media & newsletter"] as const;
export const categories = ["Jewelry", "Pets", "Travel", "Sports media", "Open slot"] as const;
export const monetizations = ["Amazon Associates", "Travel partners", "Newsletter & sponsors", "To be decided"] as const;
export const models = ["Affiliate", "Content"] as const;

export type ProjectStatus = (typeof statuses)[number];
export type PropertyType = (typeof types)[number];
export type Category = (typeof categories)[number];
export type Monetization = (typeof monetizations)[number];
export type Model = (typeof models)[number];

export interface Project {
  slug: string;
  name: string;
  icon: string;
  /** Public domain, or null for a reserved slot. */
  domain: string | null;
  liveUrl: string | null;
  /** Default Vercel deployment, when there is one. */
  previewUrl: string | null;
  tagline: string;
  summary: string;
  type: PropertyType;
  category: Category;
  status: ProjectStatus;
  monetization: Monetization;
  model: Model;
  /** Slugs from src/data/systems.ts */
  systems: string[];
  stack: string[];
  updated: string;
  cover: string;
}

const ALL_SYSTEMS = ["affiliate-catalog-sop", "sitestripe-link-qa", "anti-clone-design-matrix", "launch-indexing-tracker"];

/**
 * The Ofaba properties shown in every database view.
 * To add a property, fill one of the open slots below (or append a new
 * object) and it appears in Gallery, Table and Board automatically.
 */
export const projects: Project[] = [
  {
    slug: "leajewels",
    name: "LEA Jewels",
    icon: "💎",
    domain: "LeaJewels.com",
    liveUrl: "https://www.leajewels.com",
    previewUrl: "https://leajewels.vercel.app",
    tagline: "Curated fine-feeling jewelry and a gift guide, bought directly on Amazon.",
    summary:
      "An editor-led jewelry catalog: everyday chains, pearls and hoops, gifts under $100, organizers and the care rituals that keep pieces bright. Every pick carries an editor's note and an Amazon link.",
    type: "Affiliate catalog",
    category: "Jewelry",
    status: "Live",
    monetization: "Amazon Associates",
    model: "Affiliate",
    systems: ALL_SYSTEMS,
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    updated: "2026-12-26",
    cover: "linear-gradient(135deg, #F4EEE6 0%, #E7D8C4 100%)",
  },
  {
    slug: "treejewellery",
    name: "Tree Jewels",
    icon: "🌳",
    domain: "TreeJewellery.com",
    liveUrl: "https://www.treejewellery.com",
    previewUrl: "https://treejewellery.vercel.app",
    tagline: "Nature-crafted jewelry and heirloom gifts, chosen for their story and craft.",
    summary:
      "Tree of life pendants, botanical lockets and meaningful gifts, plus the stands and care essentials that keep them beautiful. Each piece links to Amazon.",
    type: "Affiliate catalog",
    category: "Jewelry",
    status: "Live",
    monetization: "Amazon Associates",
    model: "Affiliate",
    systems: ALL_SYSTEMS,
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    updated: "2026-12-26",
    cover: "linear-gradient(135deg, #E7EFE4 0%, #CFDFC9 100%)",
  },
  {
    slug: "tailstrail",
    name: "TailsTrail",
    icon: "🐾",
    domain: "TailsTrail.com",
    liveUrl: "https://www.tailstrail.com",
    previewUrl: "https://tailstrail.vercel.app",
    tagline: "Dog and cat gear for walks, road trips and cozy naps.",
    summary:
      "Hand-picked harnesses, carriers, beds, toys and grooming gear, each with a practical note, size tags and a link to Amazon, plus a pack builder for the trip ahead.",
    type: "Affiliate catalog",
    category: "Pets",
    status: "Live",
    monetization: "Amazon Associates",
    model: "Affiliate",
    systems: ALL_SYSTEMS,
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    updated: "2026-12-26",
    cover: "linear-gradient(135deg, #F6EEDC 0%, #DCE8D2 100%)",
  },
  {
    slug: "alpsbooking",
    name: "AlpsBooking",
    icon: "🏔️",
    domain: "AlpsBooking.com",
    liveUrl: "https://www.alpsbooking.com",
    previewUrl: null,
    tagline: "Alpine travel guides: scenic tours, outdoor activities and car rentals.",
    summary:
      "Region guides across mountain destinations, from the Swiss Alps to the Rockies, with tours, activities, scenic train journeys and stays organized for trip planning.",
    type: "Travel guide",
    category: "Travel",
    status: "Live",
    monetization: "Travel partners",
    model: "Content",
    systems: ["anti-clone-design-matrix", "launch-indexing-tracker"],
    stack: ["Next.js", "Vercel"],
    updated: "2026-12-26",
    cover: "linear-gradient(135deg, #E8EEF6 0%, #CBD8EA 100%)",
  },
  {
    slug: "hihonolulu",
    name: "HiHonolulu",
    icon: "🌺",
    domain: "HiHonolulu.com",
    liveUrl: "https://www.hihonolulu.com",
    previewUrl: null,
    tagline: "A local-feeling guide to Honolulu and Oʻahu.",
    summary:
      "Things to do, beaches, neighborhoods and island insights for planning a Honolulu trip, from Waikīkī classics to quieter corners of Oʻahu.",
    type: "Travel guide",
    category: "Travel",
    status: "Live",
    monetization: "Travel partners",
    model: "Content",
    systems: ["anti-clone-design-matrix", "launch-indexing-tracker"],
    stack: ["Next.js", "Vercel"],
    updated: "2026-12-26",
    cover: "linear-gradient(135deg, #FBEDE6 0%, #F5D7CF 100%)",
  },
  {
    slug: "boxingnewsletter",
    name: "BoxingNewsletter",
    icon: "🥊",
    domain: "BoxingNewsletter.com",
    liveUrl: "https://www.boxingnewsletter.com",
    previewUrl: null,
    tagline: "Boxing news, results and rankings, plus a free weekly newsletter.",
    summary:
      "Fight previews, results, scorecards and rankings written for fans who want the facts fast, with a free email that rounds up the week.",
    type: "Media & newsletter",
    category: "Sports media",
    status: "Live",
    monetization: "Newsletter & sponsors",
    model: "Content",
    systems: ["anti-clone-design-matrix", "launch-indexing-tracker"],
    stack: ["Next.js", "Vercel"],
    updated: "2026-12-26",
    cover: "linear-gradient(135deg, #F2E6E6 0%, #E2CACA 100%)",
  },
  {
    slug: "slot-affiliate-catalog",
    name: "Open slot · Affiliate catalog",
    icon: "➕",
    domain: null,
    liveUrl: null,
    previewUrl: null,
    tagline: "Reserved for the next Ofaba Amazon catalog property.",
    summary:
      "A structured placeholder. Fill in the domain, URLs and properties in src/data/projects.ts and the page appears in every database view, with the four system templates already linked.",
    type: "Affiliate catalog",
    category: "Open slot",
    status: "Planned",
    monetization: "To be decided",
    model: "Affiliate",
    systems: ALL_SYSTEMS,
    stack: [],
    updated: "2026-12-26",
    cover: "repeating-linear-gradient(135deg, #F4F4F2 0 12px, #EEEEEB 12px 24px)",
  },
  {
    slug: "slot-content-property",
    name: "Open slot · Content property",
    icon: "➕",
    domain: null,
    liveUrl: null,
    previewUrl: null,
    tagline: "Reserved for the next Ofaba guide, media or newsletter property.",
    summary:
      "A structured placeholder for a content-led property. Set its type, category and business model in src/data/projects.ts when the domain is chosen.",
    type: "Media & newsletter",
    category: "Open slot",
    status: "Planned",
    monetization: "To be decided",
    model: "Content",
    systems: ["anti-clone-design-matrix", "launch-indexing-tracker"],
    stack: [],
    updated: "2026-12-26",
    cover: "repeating-linear-gradient(135deg, #F4F4F2 0 12px, #EEEEEB 12px 24px)",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const statusTone: Record<ProjectStatus, Tone> = { Live: "green", Building: "yellow", Planned: "gray" };

export const typeTone: Record<PropertyType, Tone> = {
  "Affiliate catalog": "orange",
  "Travel guide": "blue",
  "Media & newsletter": "purple",
};

export const categoryTone: Record<Category, Tone> = {
  Jewelry: "pink",
  Pets: "brown",
  Travel: "blue",
  "Sports media": "red",
  "Open slot": "gray",
};

export const monetizationTone: Record<Monetization, Tone> = {
  "Amazon Associates": "yellow",
  "Travel partners": "blue",
  "Newsletter & sponsors": "purple",
  "To be decided": "gray",
};

export const modelTone: Record<Model, Tone> = { Affiliate: "orange", Content: "green" };
