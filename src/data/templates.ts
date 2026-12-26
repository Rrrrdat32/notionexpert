import type { Tone } from "@/lib/tones";

export const categories = ["Content & SEO", "Business & Clients", "Web Projects", "Productivity", "Finance"] as const;
export const useCases = ["Content publishing", "Site launches", "Freelance work", "Weekly planning", "Team SOPs", "Money tracking"] as const;
export const difficulties = ["Beginner", "Intermediate", "Advanced"] as const;
export const formats = ["Notion template", "CSV import", "PDF guide"] as const;
export const statusLabels = ["Not started", "In progress", "Done"] as const;
export const statusTones: Tone[] = ["gray", "blue", "green"];

export type Category = (typeof categories)[number];
export type UseCase = (typeof useCases)[number];
export type Difficulty = (typeof difficulties)[number];
export type Format = (typeof formats)[number];

export const categoryTone: Record<Category, Tone> = {
  "Content & SEO": "orange",
  "Business & Clients": "blue",
  "Web Projects": "purple",
  Productivity: "green",
  Finance: "yellow",
};

export interface Row {
  title: string;
  tag: string;
  /** Index into statusLabels */
  status: number;
}

export interface TemplateDb {
  name: string;
  icon: string;
  tagLabel: string;
  props: string[];
  views: string[];
  rows: Row[];
}

export interface Sop {
  title: string;
  steps: string[];
}

export interface Template {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  category: Category;
  useCase: UseCase;
  /** US dollars. 0 means free. Edit here to change the price shown everywhere. */
  price: number;
  difficulty: Difficulty;
  formats: Format[];
  cover: string;
  featured: boolean;
  /** Shows the optional "built from real workflows" note. */
  proof: boolean;
  databases: TemplateDb[];
  sops: Sop[];
  highlights: string[];
  forWho: string[];
  /** Payment or duplicate link. Leave null until the checkout is wired; the page shows a request flow instead. */
  checkoutUrl: string | null;
}

const r = (title: string, tag: string, status = 0): Row => ({ title, tag, status });

export const templates: Template[] = [
  {
    slug: "content-calendar-seo-planner",
    title: "Content Calendar & SEO Planner",
    icon: "🗓️",
    tagline: "Plan, write and refresh every page from one calendar, with keywords mapped to the pages that earn them.",
    description:
      "A publishing system for people who run one or many content sites. Ideas move from keyword to brief to published page, and a refresh log keeps older pages from going stale.",
    category: "Content & SEO",
    useCase: "Content publishing",
    price: 29,
    difficulty: "Beginner",
    formats: ["Notion template", "CSV import"],
    cover: "linear-gradient(135deg, #FDECC8 0%, #F9D9B8 100%)",
    featured: true,
    proof: true,
    databases: [
      {
        name: "Content Pipeline",
        icon: "✍️",
        tagLabel: "Format",
        props: ["Title", "Status", "Target keyword", "Publish date", "Owner", "Format"],
        views: ["Table", "Board by status", "Calendar by publish date"],
        rows: [r("Best gear for first-time hikers", "Guide", 1), r("Gift ideas under $100", "Roundup"), r("Spring care checklist", "Checklist", 2), r("How to choose a travel carrier", "Guide")],
      },
      {
        name: "Keyword Map",
        icon: "🔎",
        tagLabel: "Intent",
        props: ["Keyword", "Intent", "Priority", "Mapped page", "Difficulty"],
        views: ["Table", "By intent", "Unmapped keywords"],
        rows: [r("travel carrier for cats", "Commercial", 1), r("how to trim nails at home", "Informational", 2), r("gifts for dog lovers", "Commercial")],
      },
      {
        name: "Refresh Log",
        icon: "♻️",
        tagLabel: "Reason",
        props: ["Page", "Last updated", "Reason", "Next review"],
        views: ["Table", "Due for review"],
        rows: [r("Winter walking guide", "Seasonal", 1), r("Grooming basics", "Outdated links", 2)],
      },
    ],
    sops: [
      { title: "Publish a page", steps: ["Confirm the brief is approved", "Check title, description and one clear heading structure", "Add internal links to two related pages", "Publish, then set the status to Done"] },
      { title: "Refresh a page in 20 minutes", steps: ["Open the Refresh Log entry", "Update anything dated or broken", "Add one new section that answers a real question", "Log the date and set the next review"] },
      { title: "Write a content brief", steps: ["Name the reader and the question", "List the 3 to 5 sections the page needs", "Note sources and internal links"] },
    ],
    highlights: ["Idea to published page in one pipeline", "Keywords mapped to pages, with unmapped ones flagged", "A refresh log so old pages get reviewed on a schedule"],
    forWho: ["Solo publishers and small content teams", "Anyone running more than one site from one workspace"],
    checkoutUrl: null,
  },
  {
    slug: "affiliate-site-command-center",
    title: "Affiliate Site Command Center",
    icon: "🛒",
    tagline: "Products, links, content and link checks for an affiliate catalog, in one connected workspace.",
    description:
      "For catalogs that grow one product at a time. Every product has a photo status, a link check, a category and the pages that mention it, so nothing goes live half finished.",
    category: "Content & SEO",
    useCase: "Content publishing",
    price: 49,
    difficulty: "Intermediate",
    formats: ["Notion template", "CSV import", "PDF guide"],
    cover: "linear-gradient(135deg, #FADEC9 0%, #F5E6D3 100%)",
    featured: true,
    proof: true,
    databases: [
      {
        name: "Products",
        icon: "📦",
        tagLabel: "Category",
        props: ["Product", "Category", "Photo ready", "Link checked", "Price tier", "Added"],
        views: ["Gallery", "Table", "Board by status", "Missing photo"],
        rows: [r("Dog grooming kit, 6 piece", "Grooming", 2), r("Cat disc launcher", "Play", 1), r("Pet coat care oil", "Grooming"), r("Travel water bottle", "Travel", 2)],
      },
      {
        name: "Link QA",
        icon: "🔗",
        tagLabel: "Issue",
        props: ["Product", "Checked on", "Lands on product", "Variant matches", "Issue"],
        views: ["Table", "Needs recheck"],
        rows: [r("Dog grooming kit, 6 piece", "None", 2), r("Cat disc launcher", "Variant", 1), r("Travel water bottle", "None", 2)],
      },
      {
        name: "Guides",
        icon: "📚",
        tagLabel: "Type",
        props: ["Guide", "Products featured", "Status", "Publish date"],
        views: ["Table", "Board by status"],
        rows: [r("Grooming at home, step by step", "How-to", 1), r("Road trip essentials", "Roundup")],
      },
      {
        name: "Sites",
        icon: "🌐",
        tagLabel: "Stage",
        props: ["Site", "Domain", "Stage", "Launch date"],
        views: ["Table", "Board by stage"],
        rows: [r("Pet gear catalog", "Live", 2), r("Jewelry gift guide", "Live", 2), r("Next catalog", "Planning")],
      },
    ],
    sops: [
      { title: "Add one product", steps: ["Save a clean photo and the affiliate link", "Add the product with category and price tier", "Mark Photo ready only when the image is saved", "Run the link check before publishing"] },
      { title: "Link QA in two minutes", steps: ["Open the link and confirm it lands on the product page", "Check the variant matches the photo", "Log the date and any issue"] },
      { title: "Retire a product", steps: ["Remove it from every guide that features it", "Archive the product, keep the history", "Log why it was retired"] },
    ],
    highlights: ["Nothing goes live without a photo and a checked link", "Products and guides are connected, so removing one shows what it affects", "A disclosure and compliance checklist is built in"],
    forWho: ["Publishers building product catalogs", "Anyone managing affiliate links across several pages"],
    checkoutUrl: null,
  },
  {
    slug: "site-launch-indexing-tracker",
    title: "Site Launch & Indexing Tracker",
    icon: "🚀",
    tagline: "Ten stages from first deploy to indexed pages, for every site you launch.",
    description:
      "A launch runbook with a status for every stage: preview deploy, content QA, domain, canonical, sitemap, search consoles and monitoring. Run it once per site and keep the history.",
    category: "Web Projects",
    useCase: "Site launches",
    price: 24,
    difficulty: "Intermediate",
    formats: ["Notion template", "PDF guide"],
    cover: "linear-gradient(135deg, #E3D4F0 0%, #D3E5EF 100%)",
    featured: true,
    proof: true,
    databases: [
      {
        name: "Launches",
        icon: "🚀",
        tagLabel: "Site",
        props: ["Launch", "Site", "Stage", "Owner", "Target date", "Progress"],
        views: ["Table", "Board by stage", "Timeline"],
        rows: [r("Spring guide site", "Travel", 1), r("Gift catalog", "Shopping", 2), r("Newsletter site", "Media")],
      },
      {
        name: "Launch Steps",
        icon: "✅",
        tagLabel: "Stage",
        props: ["Step", "Launch", "Stage", "Done on", "Notes"],
        views: ["Table", "Grouped by launch", "Open steps"],
        rows: [r("Preview deploy is ready", "Deploy", 2), r("Canonical and sitemap use the final host", "SEO", 1), r("Sitemap submitted to Google and Bing", "Indexing"), r("Coverage checked after a week", "Monitor")],
      },
      {
        name: "Indexing Log",
        icon: "📈",
        tagLabel: "Engine",
        props: ["Page", "Engine", "Submitted", "Indexed", "Issue"],
        views: ["Table", "Not indexed yet"],
        rows: [r("Home page", "Google", 2), r("Top category page", "Bing", 1), r("New guide", "Google")],
      },
    ],
    sops: [
      { title: "Launch day checklist", steps: ["Review the preview on mobile and desktop", "Attach the domain and pick one canonical host", "Confirm canonical tags use the final domain", "Submit the sitemap to both search consoles"] },
      { title: "One week later", steps: ["Check coverage in each console", "Fix errors and resubmit key pages", "Log what was indexed"] },
    ],
    highlights: ["Ten clear stages, in the order they should happen", "An indexing log per page so nothing is forgotten", "Reusable: duplicate the launch for the next site"],
    forWho: ["Developers and publishers launching several sites", "Agencies who need a repeatable launch process"],
    checkoutUrl: null,
  },
  {
    slug: "domain-portfolio-tracker",
    title: "Domain Portfolio Tracker",
    icon: "🌐",
    tagline: "Every domain, its renewal date, its project and its status in a single view.",
    description:
      "A tidy register for people who hold more than a handful of domains. Track renewals, registrars, planned projects and which names are live, parked or for sale.",
    category: "Web Projects",
    useCase: "Site launches",
    price: 19,
    difficulty: "Beginner",
    formats: ["Notion template", "CSV import"],
    cover: "linear-gradient(135deg, #D3E5EF 0%, #DBEDDB 100%)",
    featured: false,
    proof: true,
    databases: [
      {
        name: "Domains",
        icon: "🌐",
        tagLabel: "Registrar",
        props: ["Domain", "Registrar", "Renews on", "Status", "Project", "Annual cost"],
        views: ["Table", "Board by status", "Renewing soon"],
        rows: [r("example-one.com", "Registrar A", 2), r("example-two.com", "Registrar B", 1), r("example-three.com", "Registrar A")],
      },
      {
        name: "Renewals",
        icon: "🔔",
        tagLabel: "Month",
        props: ["Domain", "Due", "Auto-renew", "Paid"],
        views: ["Calendar", "Next 90 days"],
        rows: [r("example-two.com", "March", 1), r("example-one.com", "June", 0)],
      },
      {
        name: "Projects",
        icon: "🧱",
        tagLabel: "Type",
        props: ["Project", "Domain", "Stage", "Next step"],
        views: ["Board by stage", "Table"],
        rows: [r("Guide site", "Content", 1), r("Product catalog", "Affiliate", 2), r("Newsletter", "Media")],
      },
    ],
    sops: [
      { title: "Add a new domain", steps: ["Record the registrar and renewal date", "Set the status and a first project idea", "Turn on auto-renew if you plan to keep it"] },
      { title: "Quarterly portfolio review", steps: ["Sort by renewal date", "Decide keep, build or let go", "Update each status"] },
    ],
    highlights: ["Renewal view so nothing lapses by accident", "Status for every name: live, building, parked, for sale", "CSV import for large lists"],
    forWho: ["Domain investors and indie builders", "Anyone with a growing list of domains"],
    checkoutUrl: null,
  },
  {
    slug: "freelance-crm-project-hub",
    title: "Freelance CRM & Project Hub",
    icon: "🤝",
    tagline: "Leads, clients, projects, tasks and invoices tracked in one connected system.",
    description:
      "A lightweight client system for freelancers and small studios. Leads become clients, clients have projects, and every project has tasks and an invoice status.",
    category: "Business & Clients",
    useCase: "Freelance work",
    price: 39,
    difficulty: "Intermediate",
    formats: ["Notion template", "PDF guide"],
    cover: "linear-gradient(135deg, #D3E5EF 0%, #E8DEEE 100%)",
    featured: true,
    proof: false,
    databases: [
      {
        name: "Leads",
        icon: "📥",
        tagLabel: "Source",
        props: ["Lead", "Source", "Stage", "Value", "Next follow-up"],
        views: ["Board by stage", "Table", "Follow-ups this week"],
        rows: [r("Design refresh enquiry", "Referral", 1), r("Monthly retainer", "Website"), r("Store setup", "Outreach", 2)],
      },
      {
        name: "Clients",
        icon: "🧑‍💼",
        tagLabel: "Type",
        props: ["Client", "Type", "Since", "Contact", "Projects"],
        views: ["Table", "Gallery"],
        rows: [r("Studio North", "Retainer", 2), r("Cedar & Co", "Project", 1)],
      },
      {
        name: "Projects",
        icon: "🗂️",
        tagLabel: "Client",
        props: ["Project", "Client", "Status", "Due", "Budget"],
        views: ["Board by status", "Timeline", "Table"],
        rows: [r("Brand site rebuild", "Studio North", 1), r("Landing page", "Cedar & Co", 2), r("Content audit", "Studio North")],
      },
      {
        name: "Invoices",
        icon: "🧾",
        tagLabel: "Client",
        props: ["Invoice", "Client", "Amount", "Sent", "Paid"],
        views: ["Table", "Unpaid"],
        rows: [r("INV-001", "Studio North", 2), r("INV-002", "Cedar & Co", 1)],
      },
    ],
    sops: [
      { title: "Turn a lead into a client", steps: ["Send the proposal and note the date", "On acceptance, create the client and project", "Move the lead to Won"] },
      { title: "Weekly review", steps: ["Clear the follow-ups due", "Check each project's next task", "Chase any unpaid invoice"] },
    ],
    highlights: ["Everything is linked: lead, client, project, task, invoice", "A weekly review view that shows what needs attention", "Simple enough to run in ten minutes a week"],
    forWho: ["Freelancers and one-person studios", "Small agencies that outgrew a spreadsheet"],
    checkoutUrl: null,
  },
  {
    slug: "client-onboarding-portal",
    title: "Client Onboarding Portal",
    icon: "🪪",
    tagline: "A welcome page, intake checklist and kickoff plan you can duplicate for every new client.",
    description:
      "Give each new client a clear first week: what you need from them, what happens next and where to find everything. Duplicate the portal, fill in the names and share the page.",
    category: "Business & Clients",
    useCase: "Freelance work",
    price: 19,
    difficulty: "Beginner",
    formats: ["Notion template", "PDF guide"],
    cover: "linear-gradient(135deg, #E8DEEE 0%, #F5E0E9 100%)",
    featured: false,
    proof: false,
    databases: [
      {
        name: "Intake Checklist",
        icon: "📋",
        tagLabel: "Owner",
        props: ["Item", "Owner", "Due", "Status"],
        views: ["Table", "Waiting on client"],
        rows: [r("Share brand assets", "Client", 1), r("Sign the agreement", "Client", 2), r("Kickoff call booked", "You")],
      },
      {
        name: "Kickoff Plan",
        icon: "🧭",
        tagLabel: "Week",
        props: ["Milestone", "Week", "Owner", "Status"],
        views: ["Timeline", "Table"],
        rows: [r("Discovery notes shared", "Week 1", 2), r("First draft", "Week 2", 1), r("Review and feedback", "Week 3")],
      },
    ],
    sops: [
      { title: "Set up a new client portal", steps: ["Duplicate the portal page", "Replace the names and dates", "Share the page link with the client"] },
      { title: "Handle a missing item", steps: ["Mark the item as waiting on client", "Send one friendly reminder", "Move the timeline if it blocks work"] },
    ],
    highlights: ["A calm, professional first impression", "One page for the checklist, plan and files", "Duplicate once per client"],
    forWho: ["Freelancers, consultants and coaches"],
    checkoutUrl: null,
  },
  {
    slug: "weekly-planner-goals",
    title: "Weekly Planner & Goals",
    icon: "🎯",
    tagline: "A free weekly planner with goals, tasks and a short review, in one page.",
    description:
      "A simple, free starter: set three goals for the quarter, plan each week from them and finish with a two-minute review. A good first Notion template.",
    category: "Productivity",
    useCase: "Weekly planning",
    price: 0,
    difficulty: "Beginner",
    formats: ["Notion template"],
    cover: "linear-gradient(135deg, #DBEDDB 0%, #E7EFE4 100%)",
    featured: true,
    proof: false,
    databases: [
      {
        name: "Goals",
        icon: "🎯",
        tagLabel: "Area",
        props: ["Goal", "Area", "Quarter", "Progress"],
        views: ["Table", "Gallery"],
        rows: [r("Launch the new site", "Work", 1), r("Read twelve books", "Personal"), r("Walk four times a week", "Health", 1)],
      },
      {
        name: "Weekly Tasks",
        icon: "✅",
        tagLabel: "Goal",
        props: ["Task", "Goal", "Day", "Status"],
        views: ["Board by status", "This week", "Table"],
        rows: [r("Draft the launch page", "Launch the new site", 1), r("Book a long walk", "Walk four times a week", 2), r("Choose the next book", "Read twelve books")],
      },
    ],
    sops: [
      { title: "Plan your week in 10 minutes", steps: ["Look at the three goals", "Pick the three tasks that move them", "Place each task on a day"] },
      { title: "Two-minute review", steps: ["What got done?", "What got in the way?", "What is the one thing for next week?"] },
    ],
    highlights: ["Free, simple and quick to adopt", "Tasks link back to goals", "A review habit built in"],
    forWho: ["Anyone new to Notion", "People who want a calm weekly routine"],
    checkoutUrl: null,
  },
  {
    slug: "sop-library-starter",
    title: "SOP Library Starter",
    icon: "📖",
    tagline: "A searchable library of standard operating procedures, with owners and review dates.",
    description:
      "Write a process once and reuse it. Each SOP has an owner, a review date and a status, so the library stays trusted instead of turning into a pile of stale pages.",
    category: "Productivity",
    useCase: "Team SOPs",
    price: 12,
    difficulty: "Beginner",
    formats: ["Notion template", "PDF guide"],
    cover: "linear-gradient(135deg, #E9E9E7 0%, #F1F1EF 100%)",
    featured: false,
    proof: true,
    databases: [
      {
        name: "SOP Library",
        icon: "📖",
        tagLabel: "Team",
        props: ["SOP", "Team", "Owner", "Status", "Next review"],
        views: ["Table", "Gallery", "By team", "Due for review"],
        rows: [r("Publish a page", "Content", 2), r("Run a link check", "Content", 1), r("Onboard a client", "Client"), r("Close the month", "Finance")],
      },
      {
        name: "Review Queue",
        icon: "🔁",
        tagLabel: "Reason",
        props: ["SOP", "Due", "Reviewer", "Outcome"],
        views: ["Table", "Due this month"],
        rows: [r("Run a link check", "Scheduled", 1), r("Close the month", "Changed tool")],
      },
    ],
    sops: [
      { title: "Write a good SOP", steps: ["State the goal in one sentence", "List numbered steps, one action each", "Add the owner and review date"] },
      { title: "Review an SOP", steps: ["Follow the steps as written", "Fix anything unclear or outdated", "Set the next review date"] },
    ],
    highlights: ["A review queue keeps procedures current", "A consistent format for every SOP", "Start with ready-made examples"],
    forWho: ["Small teams and solo operators who document their work"],
    checkoutUrl: null,
  },
  {
    slug: "personal-finance-dashboard",
    title: "Personal Finance Dashboard",
    icon: "💰",
    tagline: "Track income, spending, bills and savings goals with monthly roll-ups.",
    description:
      "A calm, private money tracker: log transactions, see each month's totals, keep an eye on upcoming bills and watch savings goals grow. No bank connections needed.",
    category: "Finance",
    useCase: "Money tracking",
    price: 22,
    difficulty: "Beginner",
    formats: ["Notion template", "CSV import"],
    cover: "linear-gradient(135deg, #FDECC8 0%, #DBEDDB 100%)",
    featured: false,
    proof: false,
    databases: [
      {
        name: "Transactions",
        icon: "💳",
        tagLabel: "Category",
        props: ["Item", "Amount", "Category", "Date", "Account"],
        views: ["Table", "This month", "By category"],
        rows: [r("Groceries", "Food", 2), r("Train pass", "Transport", 2), r("Streaming", "Subscriptions", 1)],
      },
      {
        name: "Bills",
        icon: "🔔",
        tagLabel: "Frequency",
        props: ["Bill", "Amount", "Due", "Frequency", "Paid"],
        views: ["Calendar", "Upcoming", "Table"],
        rows: [r("Rent", "Monthly", 1), r("Insurance", "Yearly"), r("Phone", "Monthly", 2)],
      },
      {
        name: "Savings Goals",
        icon: "🏦",
        tagLabel: "Target",
        props: ["Goal", "Target", "Saved", "Target date"],
        views: ["Gallery", "Table"],
        rows: [r("Emergency fund", "3 months", 1), r("Holiday", "June", 1)],
      },
    ],
    sops: [
      { title: "Monthly close in 15 minutes", steps: ["Log any missing transactions", "Check bills against what was paid", "Move money to the savings goals"] },
      { title: "Import from a CSV", steps: ["Export from your bank as CSV", "Import into the Transactions database", "Map the columns once, then reuse"] },
    ],
    highlights: ["No bank logins or connections", "Monthly roll-ups at a glance", "CSV import for your own statements"],
    forWho: ["People who want a simple, private view of their money"],
    checkoutUrl: null,
  },
];

export function getTemplate(slug: string): Template | undefined {
  return templates.find((t) => t.slug === slug);
}

export const countDatabases = (t: Template) => t.databases.length;
export const countViews = (t: Template) => t.databases.reduce((n, d) => n + d.views.length, 0);
export const countSops = (t: Template) => t.sops.length;
export const priceLabel = (t: { price: number }) => (t.price === 0 ? "Free" : `$${t.price}`);
export const tierOf = (t: { price: number }) => (t.price === 0 ? "Free" : t.price < 20 ? "Starter" : t.price < 40 ? "Pro" : "Studio");

export interface Bundle {
  slug: string;
  name: string;
  icon: string;
  pitch: string;
  bestFor: string;
  templates: string[];
  /** 0.25 means 25% off the combined price. */
  discount: number;
  checkoutUrl: string | null;
}

export const bundles: Bundle[] = [
  {
    slug: "publisher-bundle",
    name: "Publisher Bundle",
    icon: "📰",
    pitch: "Everything to plan, publish and launch content sites.",
    bestFor: "Content publishers",
    templates: ["content-calendar-seo-planner", "affiliate-site-command-center", "site-launch-indexing-tracker"],
    discount: 0.25,
    checkoutUrl: null,
  },
  {
    slug: "studio-bundle",
    name: "Studio Bundle",
    icon: "🧑‍💻",
    pitch: "Run clients, projects and procedures from one place.",
    bestFor: "Freelancers and studios",
    templates: ["freelance-crm-project-hub", "client-onboarding-portal", "sop-library-starter"],
    discount: 0.2,
    checkoutUrl: null,
  },
  {
    slug: "everything-bundle",
    name: "Everything Bundle",
    icon: "🧰",
    pitch: "Every paid template in the store, at the best price.",
    bestFor: "Builders who run it all",
    templates: templates.filter((t) => t.price > 0).map((t) => t.slug),
    discount: 0.35,
    checkoutUrl: null,
  },
];

export function bundlePricing(b: Bundle) {
  const items = b.templates.map(getTemplate).filter((t): t is Template => Boolean(t));
  const total = items.reduce((n, t) => n + t.price, 0);
  const price = Math.round(total * (1 - b.discount));
  return {
    items,
    total,
    price,
    save: total - price,
    databases: items.reduce((n, t) => n + countDatabases(t), 0),
    sops: items.reduce((n, t) => n + countSops(t), 0),
  };
}

export const faqs: { q: string; a: string }[] = [
  {
    q: "What exactly do I get?",
    a: "A link to duplicate the template into your own Notion workspace, with all of its databases, views and SOP pages. You own your copy and can edit it freely.",
  },
  {
    q: "Can I preview a template before buying?",
    a: "Yes. Every template has a live preview you can click through on this site, showing its databases, views and SOP pages, plus a full breakdown of what is included.",
  },
  {
    q: "Do I need a paid Notion plan?",
    a: "The templates use standard Notion databases and views. Notion's own plan limits still apply to your workspace, so check that they suit the size of what you plan to store.",
  },
  {
    q: "How does the licence work?",
    a: "Personal and commercial use in your own work is included. You may not resell or redistribute the template itself. The full wording is on the Licensing page.",
  },
  {
    q: "What if something is wrong with my template?",
    a: "Tell us through the Contact page. If a template cannot be duplicated or is materially different from its description, we will fix it or refund you. Details are on the Licensing page.",
  },
  {
    q: "Where does Ofaba.com fit in?",
    a: "Several templates grew out of real multi-site and content workflows used across Ofaba.com. It is where the systems were tested, not the limit of who they are for.",
  },
  {
    q: "Is this affiliated with Notion?",
    a: "No. Notion Expert is an independent store. Notion is a trademark of Notion Labs, Inc.",
  },
];
