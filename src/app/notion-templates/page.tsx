import type { Metadata } from "next";
import Link from "next/link";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Doodle, Highlight, Reveal } from "@/components/Motion";
import { SoonCta } from "@/components/SoonCta";
import { collections } from "@/data/launch";
import { site } from "@/data/site";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Notion template collections",
  description: "Every Notion template collection Notion Expert is preparing: content calendars, SEO, freelancers, client portals, website launches, weekly planners, SOPs and finance. Coming soon.",
  alternates: { canonical: "/notion-templates" },
};

export default function CollectionsHub() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Notion template collections",
    itemListElement: collections.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.h1, url: site.url + "/notion-templates/" + c.slug })),
  };
  return (
    <>
      <JsonLd data={[itemList, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Notion templates", path: "/notion-templates" }])]} />
      <section className="mx-auto max-w-[1160px] px-4 pb-10 pt-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-[13px] text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link> / <span>Notion templates</span>
        </nav>
        <div className="mt-4 grid items-center gap-8 md:grid-cols-[1fr_320px]">
          <Reveal>
            <h1 className="text-[36px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[52px]">
              Notion template <Highlight>collections</Highlight>
            </h1>
            <p className="mt-4 max-w-[620px] text-[17px] leading-relaxed text-ink-soft">
              Notion Expert is preparing {collections.length} collections of ready-made Notion templates, each built around one job. They are coming soon. Open any collection to see what it will include and who it is for.
            </p>
          </Reveal>
          <Doodle src="/illustrations/reader.png" w={647} h={517} className="mx-auto hidden w-[280px] md:block" />
        </div>
        <div className="mt-12">
          <CollectionGrid />
        </div>
      </section>
      <SoonCta />
    </>
  );
}
