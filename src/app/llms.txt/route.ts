import { collections, launch, launchFaqs } from "@/data/launch";
import { site } from "@/data/site";

// llms.txt: a plain summary of the site for AI assistants and answer engines.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# " + site.name + " (" + site.domain + ")",
    "",
    "> " + launch.summary,
    "",
    "Status: " + launch.status + ". No templates are on sale yet; names and prices will be announced at launch.",
    "Contact: " + site.contactUrl,
    "",
    "## Main pages",
    "- [Home](" + site.url + "/): what Notion Expert is and what is coming",
    "- [Templates](" + site.url + "/templates): the template store, coming soon",
    "- [Notion template collections](" + site.url + "/notion-templates): every planned collection",
    "- [Licensing & refunds](" + site.url + "/licensing)",
    "",
    "## Template collections (coming soon)",
    ...collections.map((c) => "- [" + c.h1 + "](" + site.url + "/notion-templates/" + c.slug + "): " + c.line),
    "",
    "## FAQ",
    ...launchFaqs.flatMap((f) => ["- Q: " + f.q, "  A: " + f.a]),
    "",
    "## Optional",
    "- [Full text for AI assistants](" + site.url + "/llms-full.txt)",
    "- [Sitemap](" + site.url + "/sitemap.xml)",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
