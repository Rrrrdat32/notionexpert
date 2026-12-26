import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { templates } from "@/data/templates";

export const metadata: Metadata = {
  title: "All Notion templates",
  description: "Browse every Notion template in the store. Filter by category, use case, price, difficulty and format, and open a live preview.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-20 pt-10 sm:px-6">
      <h1 className="text-[34px] font-bold tracking-[-0.015em]">All templates</h1>
      <p className="mb-6 mt-1 text-[15.5px] text-ink-soft">
        {templates.length} Notion templates. Filter on the left, preview any card, then duplicate into your own workspace.
      </p>
      <Catalog />
    </div>
  );
}
