/**
 * The store is in pre-launch: no template names or prices are public yet.
 * Everything visitors see is about what is coming, organised by the job a
 * template does. Each collection also powers a landing page at
 * /notion-templates/<slug>, its FAQ schema and the llms.txt summary.
 */

export const launch = {
  status: "Coming soon",
  headline: "Notion templates are coming soon",
  summary:
    "Notion Expert is preparing a store of ready-made Notion templates for content publishers, freelancers, site builders and anyone who wants a calmer week. Every template will come with a live preview, a one-time price and a one-click duplicate into your own Notion.",
  contactUrl: "https://www.ofaba.com/contact",
};

export interface Collection {
  slug: string;
  icon: string;
  /** Short label for cards and the ticker. */
  name: string;
  /** Page heading and title tag. */
  h1: string;
  keyword: string;
  line: string;
  intro: string;
  includes: string[];
  forWho: string[];
  faqs: { q: string; a: string }[];
}

export const collections: Collection[] = [
  {
    slug: "content-calendar",
    icon: "🗓️",
    name: "Content calendars",
    h1: "Notion content calendar templates",
    keyword: "notion content calendar template",
    line: "Plan, write and publish on a schedule you can actually keep.",
    intro:
      "A content calendar in Notion turns a list of ideas into a schedule: every piece has a status, an owner and a publish date, and the board, calendar and table views all read from the same database. The Notion Expert content calendars are being built for people who publish every week, alone or with a small team.",
    includes: [
      "A content pipeline database that moves each piece from idea to brief, draft, review and published",
      "Calendar, board and table views of the same pipeline, filtered by site, channel or writer",
      "A refresh log so older posts get reviewed before they go stale",
      "A short SOP page that explains how the calendar is meant to be run each week",
    ],
    forWho: ["Bloggers and newsletter writers", "Content marketers running one or several sites", "Small teams who plan content in shared docs today"],
    faqs: [
      { q: "What is a Notion content calendar template?", a: "It is a ready-made Notion workspace with a content database and calendar, board and table views already set up, so you can plan and track every post without building the system yourself." },
      { q: "Can a Notion content calendar handle more than one website?", a: "Yes. A site or channel property on each entry lets one calendar hold several sites, and filtered views show each one on its own." },
      { q: "When will the Notion Expert content calendar be available?", a: "It is coming soon. Use the Contact us link to ask to be told when it launches." },
    ],
  },
  {
    slug: "seo",
    icon: "🔎",
    name: "SEO planners",
    h1: "Notion SEO templates",
    keyword: "notion seo template",
    line: "Map keywords to pages and track what each page needs next.",
    intro:
      "SEO work is a lot of small tasks spread over many pages. A Notion SEO template keeps the keyword research, the page each keyword belongs to and the work still to do in one connected place, so nothing depends on a spreadsheet only one person understands.",
    includes: [
      "A keyword map linked to the page that targets each keyword, so two pages never compete for the same term",
      "Page briefs with search intent, headings and internal links to add",
      "An indexing and refresh tracker for pages that need attention",
      "Views for quick wins, pages to refresh and keywords without a page yet",
    ],
    forWho: ["Site owners doing their own SEO", "Freelance SEO consultants", "Content teams that want briefs and keywords in one place"],
    faqs: [
      { q: "Can Notion be used for SEO?", a: "Notion does not replace an SEO tool, but it is a good place to plan the work: keyword maps, content briefs, page audits and refresh schedules can all live in linked databases." },
      { q: "What should a Notion SEO template include?", a: "At minimum a keyword database, a pages database linked to it, a brief template for new pages and a view that shows which pages need to be refreshed." },
      { q: "Is the Notion Expert SEO template available yet?", a: "Not yet. It is part of the first set of templates that is coming soon." },
    ],
  },
  {
    slug: "freelancers",
    icon: "🤝",
    name: "Freelance CRMs",
    h1: "Notion templates for freelancers",
    keyword: "notion template for freelancers",
    line: "Leads, clients, projects and invoices in one workspace.",
    intro:
      "Freelancers lose time switching between a CRM, a project tool and a folder of invoices. A Notion workspace can hold all three and link them, so a client record shows its projects, its tasks and what it still owes you.",
    includes: [
      "A lead and client CRM with stages from first contact to signed",
      "Projects and tasks linked to each client, with due dates and status",
      "An invoice tracker that shows what is sent, paid and overdue",
      "A weekly review page that pulls in this week's deadlines and follow-ups",
    ],
    forWho: ["Designers, developers and writers working for clients", "Consultants who juggle several retainers", "Small studios that have outgrown a spreadsheet"],
    faqs: [
      { q: "Is Notion good for freelancers?", a: "Yes, especially for keeping clients, projects and notes together. Linked databases let one client page show every project, task and invoice connected to it." },
      { q: "Can I run a CRM in Notion?", a: "A simple CRM works well in Notion: a contacts or leads database with a stage property, a board view by stage and a follow-up date that feeds a reminder view." },
      { q: "When does the Notion Expert freelance template launch?", a: "It is coming soon. Contact us to hear when it is ready." },
    ],
  },
  {
    slug: "client-portal",
    icon: "🧑‍💼",
    name: "Client portals",
    h1: "Notion client portal templates",
    keyword: "notion client portal template",
    line: "Give each client one page with everything they need.",
    intro:
      "A client portal in Notion is a single shared page where a client finds their onboarding steps, files, timeline and the decisions waiting on them. It replaces long email threads with one link both sides keep up to date.",
    includes: [
      "An onboarding checklist that clients tick off themselves",
      "A shared timeline and a list of decisions waiting on the client",
      "A tidy place for files, logins to request and meeting notes",
      "A duplicate-ready layout so each new client gets their own portal in a minute",
    ],
    forWho: ["Agencies and studios onboarding new clients", "Coaches and consultants with ongoing clients", "Freelancers who want to look more organised than their inbox"],
    faqs: [
      { q: "How do you make a client portal in Notion?", a: "Create one page per client with their checklist, timeline, files and notes, then share only that page with them. A template gives you the layout so every client portal looks the same." },
      { q: "Can clients edit a Notion client portal?", a: "You choose. Notion sharing lets a client view, comment on or edit the page, so they can tick off onboarding steps without seeing the rest of your workspace." },
      { q: "Is the Notion Expert client portal ready?", a: "It is coming soon, alongside the freelance templates." },
    ],
  },
  {
    slug: "website-launch",
    icon: "🚀",
    name: "Website launch trackers",
    h1: "Notion website launch templates",
    keyword: "notion website launch checklist",
    line: "Every step from first deploy to indexed, for every site.",
    intro:
      "Launching a website is a checklist that is easy to get wrong the third or fourth time: analytics, sitemaps, redirects, search console, legal pages. A Notion launch tracker keeps that checklist reusable and shows where every site you run stands.",
    includes: [
      "A launch checklist split into stages, from domain and hosting to indexing",
      "A sites database that shows the launch stage of every project at a glance",
      "Post-launch checks for search console, sitemaps, speed and broken links",
      "An SOP page you can hand to a developer or assistant",
    ],
    forWho: ["People who build and launch several websites a year", "Agencies shipping client sites", "Indie makers launching side projects"],
    faqs: [
      { q: "What should a website launch checklist include?", a: "Domain and DNS, hosting and SSL, analytics, a sitemap and robots.txt, search console submission, redirects from any old URLs, legal pages and a final check of forms, speed and mobile layout." },
      { q: "Why track website launches in Notion?", a: "Because the same checklist repeats for every site. In Notion it becomes a template you duplicate per site, with one view that shows every launch in progress." },
      { q: "When is the Notion Expert launch tracker available?", a: "It is coming soon. Contact us to be told when it launches." },
    ],
  },
  {
    slug: "weekly-planner",
    icon: "🎯",
    name: "Weekly planners",
    h1: "Notion weekly planner templates",
    keyword: "notion weekly planner template",
    line: "Goals, priorities and habits on one calm weekly page.",
    intro:
      "A weekly planner in Notion connects the week in front of you to the goals behind it. Tasks roll up to goals, habits are ticked off on the same page and a short review at the end of the week shows what moved.",
    includes: [
      "A weekly page with top priorities, tasks and a short review",
      "Goals that tasks link to, so you can see progress over a quarter",
      "A simple habit tracker on the same page",
      "A free starter version so you can try the Notion Expert style first",
    ],
    forWho: ["Anyone who plans their week on Sunday or Monday", "Students and makers balancing several projects", "People new to Notion who want a simple first system"],
    faqs: [
      { q: "How do I make a weekly planner in Notion?", a: "Create a tasks database with a date and a goal relation, then a weekly page with a filtered view for this week, a priorities section and a review block. A template saves you setting up the filters." },
      { q: "Will there be a free Notion weekly planner?", a: "Yes. A free weekly planner is planned as part of the launch so anyone can try a Notion Expert template before buying one." },
      { q: "When will it be available?", a: "It is coming soon." },
    ],
  },
  {
    slug: "sop",
    icon: "📖",
    name: "SOP libraries",
    h1: "Notion SOP templates",
    keyword: "notion sop template",
    line: "Write down how things are done, once, for the whole team.",
    intro:
      "Standard operating procedures stop a business depending on one person's memory. In Notion, an SOP library keeps every procedure searchable, owned and reviewed, and each SOP follows the same structure so it is easy to write and easy to follow.",
    includes: [
      "An SOP database with owner, area, last reviewed date and status",
      "A step-by-step SOP page layout with purpose, tools and checklist",
      "A review view that flags procedures nobody has checked in months",
      "Starter SOPs to adapt instead of writing from a blank page",
    ],
    forWho: ["Small businesses documenting how work gets done", "Teams onboarding new hires or assistants", "Solo operators preparing to delegate"],
    faqs: [
      { q: "What is an SOP template in Notion?", a: "It is a ready-made database and page layout for writing standard operating procedures, with fields for the owner, the review date and the steps, so every procedure follows the same format." },
      { q: "How often should SOPs be reviewed?", a: "A common rhythm is every three to six months, or whenever the tool or process changes. A last reviewed date and a filtered view make overdue SOPs easy to spot." },
      { q: "Is the Notion Expert SOP library available?", a: "It is coming soon." },
    ],
  },
  {
    slug: "finance",
    icon: "💰",
    name: "Finance dashboards",
    h1: "Notion finance tracker templates",
    keyword: "notion finance tracker template",
    line: "Income, spending and savings goals without a spreadsheet.",
    intro:
      "A Notion finance tracker gives you a simple monthly picture: what came in, what went out and how close you are to each savings goal. It is for people who want clarity about their money without learning a budgeting app.",
    includes: [
      "Income and expense databases with categories and months",
      "A monthly dashboard with totals by category",
      "Savings goals that show progress as you add to them",
      "Subscription tracking so recurring costs are easy to review",
    ],
    forWho: ["People who want a simple personal budget", "Freelancers separating business and personal spending", "Anyone tracking a savings goal"],
    faqs: [
      { q: "Can you track finances in Notion?", a: "Yes. Databases with amount, category and date properties, plus formulas and rollups, are enough for a clear monthly budget and savings tracker." },
      { q: "Is a Notion finance tracker safe?", a: "Store only what you are comfortable keeping in your Notion workspace. A tracker needs amounts and categories, not bank logins or card numbers." },
      { q: "When is the Notion Expert finance dashboard coming?", a: "It is coming soon." },
    ],
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

/** Site-wide questions, used on the homepage, in FAQ schema and in llms.txt. */
export const launchFaqs: { q: string; a: string }[] = [
  { q: "What is Notion Expert?", a: "Notion Expert is an upcoming store of ready-made Notion templates for content publishers, freelancers, site builders and planners. The first templates are coming soon." },
  { q: "When will the Notion templates be available?", a: "The templates are coming soon. Use the Contact us link to be told when the store opens." },
  { q: "What will I get when I buy a template?", a: "A link to duplicate the template into your own Notion workspace, with all of its databases, views and SOP pages. You own your copy and can change it freely." },
  { q: "Will I be able to preview a template before buying?", a: "Yes. Every template will have a live preview on this site showing its databases, views and pages, so you know what you get before you pay." },
  { q: "Will the templates be a subscription?", a: "No. Each template will have a one-time price, and there will be at least one free template to try first." },
  { q: "Do I need a paid Notion plan?", a: "No. The templates will use standard Notion databases and views that work on the free plan. Notion's own plan limits still apply to your workspace." },
  { q: "Is Notion Expert affiliated with Notion?", a: "No. Notion Expert is an independent store. Notion is a trademark of Notion Labs, Inc." },
];
