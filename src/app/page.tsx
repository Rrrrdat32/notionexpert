import Link from "next/link";
import { Callout, Container, PageHeader, PropertyList, PropertyRow, SectionHeading } from "@/components/blocks";
import { Toggle } from "@/components/Interactive";
import { Pill } from "@/components/Pill";
import { ProjectsDatabase } from "@/components/ProjectsDatabase";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { kindTone, systems } from "@/data/systems";

export default function HomePage() {
  const live = projects.filter((p) => p.status === "Live").length;
  const slots = projects.filter((p) => p.status === "Planned").length;

  return (
    <>
      <PageHeader
        wide
        icon="🗂️"
        title="Ofaba Projects"
        description="A Notion-style database of the Ofaba.com portfolio: what each property is, how it earns, where it lives, and the system templates behind it."
        cover="linear-gradient(120deg, #EAF0FA 0%, #F5F1EA 55%, #F2EEF6 100%)"
      >
        <PropertyList>
          <PropertyRow icon="◎" label="Owner">
            <Pill tone="gray">Ofaba Studio</Pill>
          </PropertyRow>
          <PropertyRow icon="▦" label="Properties">
            <span>
              {projects.length} pages · {live} live · {slots} open slots
            </span>
          </PropertyRow>
          <PropertyRow icon="◷" label="Last edited">
            {site.edited}
          </PropertyRow>
          <PropertyRow icon="↗" label="Parent">
            <a href={site.parent.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink-faint underline-offset-2 hover:text-accent">
              ofaba.com
            </a>
          </PropertyRow>
        </PropertyList>
      </PageHeader>

      <Container wide className="pb-24">
        <div className="mt-5">
          <Callout icon="💡" tone="accent">
            Filter by property type, status or business model, switch between Gallery, Table and Board, and open any card for its live site.
            Open slots are reserved for the next Ofaba properties.
          </Callout>
        </div>

        <ProjectsDatabase projects={projects} />

        <SectionHeading>Linked system templates</SectionHeading>
        <ul className="grid gap-2 sm:grid-cols-2">
          {systems.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/systems/${s.slug}`}
                className="flex items-center gap-3 rounded-[6px] border border-line bg-white px-3.5 py-3 transition-colors hover:bg-[#FAFAF9]"
              >
                <span className="text-[22px] leading-none" aria-hidden="true">
                  {s.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14.5px] font-medium">{s.title}</span>
                  <span className="block truncate text-[12.5px] text-ink-muted">{s.summary}</span>
                </span>
                <Pill tone={kindTone[s.kind]}>{s.kind}</Pill>
              </Link>
            </li>
          ))}
        </ul>

        <SectionHeading>Questions</SectionHeading>
        <div className="max-w-[760px]">
          <Toggle title="What is this workspace?">
            <p>
              A single place to see every Ofaba property at a glance, laid out like a team workspace: one database for the portfolio, and the
              SOPs, checklists and trackers used to build and run each site.
            </p>
          </Toggle>
          <Toggle title="How is a new property added?">
            <p>
              Each property is one entry in the projects data file. Filling an open slot with a domain, status and business model makes it
              appear in the Gallery, Table and Board views with its templates linked.
            </p>
          </Toggle>
          <Toggle title="Does this site sell anything?">
            <p>
              No. Some listed properties earn affiliate commissions on their own sites; this workspace has no affiliate links, ads or checkout.
              See the <Link href="/disclosure" className="text-accent hover:underline">disclosure</Link>.
            </p>
          </Toggle>
          <Toggle title="Is this connected to Notion?">
            <p>It borrows the document-and-database style only. It is an independent showcase, not affiliated with Notion Labs, Inc.</p>
          </Toggle>
        </div>
      </Container>
    </>
  );
}
