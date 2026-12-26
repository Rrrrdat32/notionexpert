import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout, Container, PageHeader, PropertyList, PropertyRow, SectionHeading } from "@/components/blocks";
import { IconExternal } from "@/components/Icons";
import { Toggle } from "@/components/Interactive";
import { Pill } from "@/components/Pill";
import {
  categoryTone,
  getProject,
  modelTone,
  monetizationTone,
  projects,
  statusTone,
  typeTone,
} from "@/data/projects";
import { kindTone, systems } from "@/data/systems";
import { host } from "@/lib/rich";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.name, description: p.tagline, alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const linked = systems.filter((s) => p.systems.includes(s.slug));
  const index = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const isSlot = p.status === "Planned" && !p.domain;

  return (
    <>
      <PageHeader icon={p.icon} title={p.name} description={p.tagline} cover={p.cover}>
        <PropertyList>
          <PropertyRow icon="◉" label="Status">
            <Pill tone={statusTone[p.status]} dot>
              {p.status}
            </Pill>
          </PropertyRow>
          <PropertyRow icon="≡" label="Type">
            <Pill tone={typeTone[p.type]}>{p.type}</Pill>
          </PropertyRow>
          <PropertyRow icon="#" label="Category">
            <Pill tone={categoryTone[p.category]}>{p.category}</Pill>
          </PropertyRow>
          <PropertyRow icon="$" label="Monetization">
            <Pill tone={monetizationTone[p.monetization]}>{p.monetization}</Pill>
            <Pill tone={modelTone[p.model]}>{p.model}</Pill>
          </PropertyRow>
          <PropertyRow icon="↗" label="Live URL">
            {p.liveUrl ? (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-ink-faint underline-offset-2 hover:text-accent">
                {host(p.liveUrl)}
                <IconExternal />
              </a>
            ) : (
              <span className="text-ink-faint">Empty</span>
            )}
          </PropertyRow>
          {p.previewUrl && (
            <PropertyRow icon="⌁" label="Vercel preview">
              <a href={p.previewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-ink-faint underline-offset-2 hover:text-accent">
                {host(p.previewUrl)}
                <IconExternal />
              </a>
            </PropertyRow>
          )}
          {p.stack.length > 0 && (
            <PropertyRow icon="⚙" label="Stack">
              {p.stack.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </PropertyRow>
          )}
        </PropertyList>
      </PageHeader>

      <Container className="pb-24">
        <SectionHeading>Overview</SectionHeading>
        <p className="text-[16px] leading-[1.7]">{p.summary}</p>

        {isSlot ? (
          <Callout icon="🧱" tone="yellow">
            This is a reserved slot. When the next property is chosen, set its domain, URLs, status and business model in{" "}
            <code className="rounded-[3px] bg-[rgba(135,131,120,0.15)] px-1 font-mono text-[0.85em] text-[#C4554D]">src/data/projects.ts</code>{" "}
            and it moves into the live views.
          </Callout>
        ) : (
          p.liveUrl && (
            <Callout icon="🌐" tone="accent">
              The property is live at{" "}
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-ink underline underline-offset-2">
                {host(p.liveUrl)}
              </a>
              . Everything you buy or book there happens on that site.
            </Callout>
          )
        )}

        <SectionHeading>Systems in use</SectionHeading>
        <ul className="divide-y divide-[rgba(55,53,47,0.09)] border-y border-line">
          {linked.map((s) => (
            <li key={s.slug}>
              <Link href={`/systems/${s.slug}`} className="flex items-center gap-3 px-1 py-2.5 hover:bg-hover">
                <span aria-hidden="true" className="text-[18px]">
                  {s.icon}
                </span>
                <span className="flex-1 text-[15px]">{s.title}</span>
                <Pill tone={kindTone[s.kind]}>{s.kind}</Pill>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Toggle title="How this page is maintained">
            <p>
              Status, model and links come from one data entry per property. A property is only marked Live once it has passed every stage of
              the Launch &amp; Indexing Tracker.
            </p>
          </Toggle>
        </div>

        <nav aria-label="More properties" className="mt-12 grid gap-2 sm:grid-cols-2">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="rounded-[6px] border border-line px-4 py-3 hover:bg-hover">
              <span className="block text-[12px] text-ink-muted">← Previous</span>
              <span className="text-[14.5px] font-medium">
                {prev.icon} {prev.name}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/projects/${next.slug}`} className="rounded-[6px] border border-line px-4 py-3 text-right hover:bg-hover">
              <span className="block text-[12px] text-ink-muted">Next →</span>
              <span className="text-[14.5px] font-medium">
                {next.icon} {next.name}
              </span>
            </Link>
          )}
        </nav>
      </Container>
    </>
  );
}
