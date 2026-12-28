import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Faq } from "@/components/Faq";
import { Doodle, Highlight, Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { SoonCta } from "@/components/SoonCta";
import { collections, getCollection } from "@/data/launch";
import { site } from "@/data/site";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  const path = "/notion-templates/" + c.slug;
  return {
    title: c.h1 + " (coming soon)",
    description: c.line + " " + c.intro.split(". ")[0] + ".",
    keywords: [c.keyword, "notion templates", "notion template"],
    alternates: { canonical: path },
    openGraph: { title: c.h1 + " · " + site.name, description: c.line, url: path },
  };
}

const doodles = [
  { src: "/illustrations/planner.png", w: 900, h: 498 },
  { src: "/illustrations/reader.png", w: 647, h: 517 },
  { src: "/illustrations/astronaut.png", w: 810, h: 840 },
  { src: "/illustrations/bundles.png", w: 900, h: 630 },
];

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();
  const path = "/notion-templates/" + c.slug;
  const d = doodles[collections.indexOf(c) % doodles.length];

  return (
    <>
      <JsonLd
        data={[
          faqSchema(c.faqs, site.url + path),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Notion templates", path: "/notion-templates" },
            { name: c.name, path },
          ]),
        ]}
      />
      <article>
        <section className="mx-auto max-w-[1160px] px-4 pb-6 pt-12 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-[13px] text-ink-muted">
            <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/notion-templates" className="hover:text-ink">Notion templates</Link> / <span>{c.name}</span>
          </nav>
          <div className="mt-4 grid items-center gap-8 md:grid-cols-[1fr_340px]">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13.5px] shadow-block">
                <span aria-hidden="true">{c.icon}</span> Coming soon
              </p>
              <h1 className="mt-4 text-[34px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[50px]">
                <Highlight>{c.h1}</Highlight>
              </h1>
              <p className="mt-4 text-[19px] font-medium leading-snug">{c.line}</p>
              <p className="mt-3 max-w-[640px] text-[16.5px] leading-relaxed text-ink-soft">{c.intro}</p>
            </Reveal>
            <Doodle src={d.src} w={d.w} h={d.h} className="mx-auto hidden w-full max-w-[320px] md:block" />
          </div>
        </section>

        <section className="mx-auto grid max-w-[1160px] gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-[22px] bg-white p-6 shadow-block sm:p-8">
            <h2 className="text-[24px] font-bold">What it will include</h2>
            <Stagger className="mt-4 space-y-3">
              {c.includes.map((x) => (
                <StaggerItem key={x} className="flex gap-3 text-[15.5px] leading-relaxed text-ink-soft">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DDF0E2] text-[13px] text-[#1C6B43]" aria-hidden="true">✓</span>
                  <span>{x}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[22px] bg-[#F6E3E7] p-6 shadow-block sm:p-8">
            <h2 className="text-[24px] font-bold">Who it is for</h2>
            <ul className="mt-4 space-y-2.5 text-[15.5px]">
              {c.forWho.map((x) => (
                <li key={x} className="rounded-full bg-white px-4 py-2 shadow-block">{x}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6">
          <h2 className="mb-6 text-[28px] font-bold tracking-[-0.01em] sm:text-[34px]">{c.h1}: questions and answers</h2>
          <Faq items={c.faqs} />
        </section>

        <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6">
          <h2 className="mb-6 text-[24px] font-bold">More collections coming soon</h2>
          <CollectionGrid exclude={c.slug} />
        </section>
      </article>
      <SoonCta title={c.name + " are coming soon"} />
    </>
  );
}
