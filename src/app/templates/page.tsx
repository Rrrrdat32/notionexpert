import type { Metadata } from "next";
import { CollectionGrid } from "@/components/CollectionGrid";
import { Doodle, Highlight, Reveal } from "@/components/Motion";
import { SoonCta } from "@/components/SoonCta";
import { launch } from "@/data/launch";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Notion templates · coming soon",
  description: "The Notion Expert templates are coming soon: content calendars, SEO planners, client portals, launch trackers, SOP libraries, weekly planners and finance trackers.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Templates", path: "/templates" }])} />
      <section className="mx-auto max-w-[1160px] px-4 pb-10 pt-12 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_320px]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13.5px] shadow-block">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E5484D]" aria-hidden="true" /> {launch.status}
            </p>
            <h1 className="mt-4 text-[36px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[52px]">
              Our Notion templates are <Highlight>coming soon</Highlight>
            </h1>
            <p className="mt-4 max-w-[600px] text-[17px] leading-relaxed text-ink-soft">{launch.summary}</p>
          </Reveal>
          <Doodle src="/illustrations/astronaut.png" w={810} h={840} className="mx-auto hidden w-[260px] md:block" />
        </div>
        <div className="mt-12">
          <CollectionGrid />
        </div>
      </section>
      <SoonCta />
    </>
  );
}
