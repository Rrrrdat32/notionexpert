import type { Metadata } from "next";
import Link from "next/link";
import { Callout, Container, PageHeader, PropertyList, PropertyRow, SectionHeading } from "@/components/blocks";
import { FadeIn } from "@/components/FadeIn";
import { Pill } from "@/components/Pill";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { kindTone, systems } from "@/data/systems";

export const metadata: Metadata = {
  title: "System Templates",
  description: "Blueprints behind every Ofaba property: Affiliate Catalog SOP, SiteStripe Link QA Checklist, Anti-Clone Design Matrix and Launch & Indexing Tracker.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  const usage = (slug: string) => projects.filter((p) => p.domain && p.systems.includes(slug)).length;

  return (
    <>
      <PageHeader
        wide
        icon="🧩"
        title="System Templates"
        description="The blueprints behind every Ofaba property. Open one to read it as a working document, with checklists you can tick as you go."
        cover="linear-gradient(120deg, #EEF1F8 0%, #F4F1EA 100%)"
      >
        <PropertyList>
          <PropertyRow icon="▦" label="Templates">
            {systems.length} blueprints
          </PropertyRow>
          <PropertyRow icon="◉" label="Kinds">
            {(["SOP", "Checklist", "Matrix", "Tracker"] as const).map((k) => (
              <Pill key={k} tone={kindTone[k]}>
                {k}
              </Pill>
            ))}
          </PropertyRow>
          <PropertyRow icon="◷" label="Last edited">
            {site.edited}
          </PropertyRow>
        </PropertyList>
      </PageHeader>

      <Container wide className="pb-24">
        <div className="mt-5">
          <Callout icon="📋" tone="gray">
            Templates document process only. They never contain account credentials, logins or private tooling.
          </Callout>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {systems.map((s, i) => (
            <li key={s.slug}>
              <FadeIn delay={i * 0.04} className="h-full">
                <Link href={`/systems/${s.slug}`} className="flex h-full flex-col overflow-hidden rounded-[6px] bg-white shadow-block transition-shadow hover:shadow-lift">
                  <span className="relative block h-[84px]" style={{ background: s.cover }}>
                    <span className="absolute -bottom-4 left-4 text-[32px] leading-none" aria-hidden="true">
                      {s.icon}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col px-4 pb-4 pt-6">
                    <span className="text-[15px] font-semibold leading-snug">{s.title}</span>
                    <span className="mt-1.5 line-clamp-3 text-[13.5px] leading-snug text-ink-soft">{s.summary}</span>
                    <span className="mt-auto flex items-center gap-2 pt-3">
                      <Pill tone={kindTone[s.kind]}>{s.kind}</Pill>
                      <span className="text-[12.5px] text-ink-muted">{s.blocks.length} blocks</span>
                    </span>
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>

        <SectionHeading>All templates</SectionHeading>
        <div className="ne-scroll overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-[14px]">
            <thead>
              <tr className="text-left text-ink-muted">
                {["Aa  Name", "◉  Kind", "▦  Used by", "◷  Updated"].map((h) => (
                  <th key={h} scope="col" className="whitespace-pre border-y border-r border-line px-2.5 py-1.5 font-normal last:border-r-0">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {systems.map((s) => (
                <tr key={s.slug} className="hover:bg-[rgba(55,53,47,0.025)]">
                  <td className="border-b border-r border-line px-2.5 py-1.5">
                    <Link href={`/systems/${s.slug}`} className="flex items-center gap-2 font-medium hover:underline">
                      <span aria-hidden="true">{s.icon}</span>
                      {s.title}
                    </Link>
                  </td>
                  <td className="border-b border-r border-line px-2.5 py-1.5">
                    <Pill tone={kindTone[s.kind]}>{s.kind}</Pill>
                  </td>
                  <td className="border-b border-r border-line px-2.5 py-1.5 text-ink-soft">{usage(s.slug)} properties</td>
                  <td className="border-b border-line px-2.5 py-1.5 text-ink-soft">{s.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </>
  );
}
