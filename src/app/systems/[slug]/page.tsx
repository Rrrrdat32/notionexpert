import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockRenderer, Container, PageHeader, PropertyList, PropertyRow } from "@/components/blocks";
import { Pill } from "@/components/Pill";
import { projects } from "@/data/projects";
import { getSystem, kindTone, systems } from "@/data/systems";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return systems.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getSystem(slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/systems/${s.slug}` } };
}

export default async function SystemPage({ params }: Props) {
  const { slug } = await params;
  const s = getSystem(slug);
  if (!s) notFound();

  const usedBy = projects.filter((p) => p.domain && p.systems.includes(s.slug));
  const index = systems.findIndex((x) => x.slug === s.slug);
  const prev = systems[index - 1];
  const next = systems[index + 1];

  return (
    <>
      <PageHeader icon={s.icon} title={s.title} description={s.summary} cover={s.cover}>
        <PropertyList>
          <PropertyRow icon="◉" label="Kind">
            <Pill tone={kindTone[s.kind]}>{s.kind}</Pill>
          </PropertyRow>
          <PropertyRow icon="▦" label="Used by">
            {usedBy.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="rounded-[4px] hover:opacity-80">
                <Pill>
                  <span aria-hidden="true">{p.icon}</span> {p.name}
                </Pill>
              </Link>
            ))}
          </PropertyRow>
          <PropertyRow icon="◎" label="Owner">
            {s.owner}
          </PropertyRow>
          <PropertyRow icon="◷" label="Last edited">
            {s.updated}
          </PropertyRow>
        </PropertyList>
      </PageHeader>

      <Container className="pb-24 pt-2">
        <BlockRenderer blocks={s.blocks} />

        <nav aria-label="More templates" className="mt-14 grid gap-2 sm:grid-cols-2">
          {prev ? (
            <Link href={`/systems/${prev.slug}`} className="rounded-[6px] border border-line px-4 py-3 hover:bg-hover">
              <span className="block text-[12px] text-ink-muted">← Previous</span>
              <span className="text-[14.5px] font-medium">
                {prev.icon} {prev.title}
              </span>
            </Link>
          ) : (
            <Link href="/templates" className="rounded-[6px] border border-line px-4 py-3 hover:bg-hover">
              <span className="block text-[12px] text-ink-muted">← Back</span>
              <span className="text-[14.5px] font-medium">🧩 All templates</span>
            </Link>
          )}
          {next ? (
            <Link href={`/systems/${next.slug}`} className="rounded-[6px] border border-line px-4 py-3 text-right hover:bg-hover">
              <span className="block text-[12px] text-ink-muted">Next →</span>
              <span className="text-[14.5px] font-medium">
                {next.icon} {next.title}
              </span>
            </Link>
          ) : (
            <Link href="/templates" className="rounded-[6px] border border-line px-4 py-3 text-right hover:bg-hover">
              <span className="block text-[12px] text-ink-muted">Back →</span>
              <span className="text-[14.5px] font-medium">🧩 All templates</span>
            </Link>
          )}
        </nav>
      </Container>
    </>
  );
}
