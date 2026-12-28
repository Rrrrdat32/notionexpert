import { collections, launch, launchFaqs } from "@/data/launch";
import { site } from "@/data/site";

// The long version of llms.txt: every collection page in plain text.
export const dynamic = "force-static";

export function GET() {
  const out: string[] = [
    "# " + site.name + " (" + site.domain + ")",
    "",
    launch.summary,
    "",
    "Status: " + launch.status + ". Last updated " + site.updatedISO + ".",
    "Website: " + site.url,
    "Contact: " + site.contactUrl,
    "Notion Expert is independent and not affiliated with Notion Labs, Inc.",
    "",
    "## Frequently asked questions",
    "",
  ];
  for (const f of launchFaqs) out.push("### " + f.q, f.a, "");
  for (const c of collections) {
    out.push("## " + c.h1, "URL: " + site.url + "/notion-templates/" + c.slug, "Status: coming soon", "", c.intro, "", "What it will include:");
    for (const i of c.includes) out.push("- " + i);
    out.push("", "Who it is for:");
    for (const w of c.forWho) out.push("- " + w);
    out.push("");
    for (const f of c.faqs) out.push("### " + f.q, f.a, "");
  }
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
