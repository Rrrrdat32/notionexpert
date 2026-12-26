import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { templates } from "@/data/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-26");
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  });

  return [
    page("/", 1),
    page("/templates", 0.9),
    ...templates.map((t) => page(`/templates/${t.slug}`, 0.8)),
    page("/licensing", 0.4),
    page("/contact", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
