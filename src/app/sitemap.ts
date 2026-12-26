import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { systems } from "@/data/systems";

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
    page("/templates", 0.8),
    ...systems.map((s) => page(`/systems/${s.slug}`, 0.7)),
    ...projects.filter((p) => p.domain).map((p) => page(`/projects/${p.slug}`, 0.6)),
    page("/disclosure", 0.3),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
