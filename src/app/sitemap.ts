import type { MetadataRoute } from "next";
import { collections } from "@/data/launch";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(site.updatedISO);
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "weekly"): MetadataRoute.Sitemap[number] => ({
    url: site.url + path,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1),
    page("/templates", 0.9),
    page("/notion-templates", 0.9),
    ...collections.map((c) => page("/notion-templates/" + c.slug, 0.8)),
    page("/licensing", 0.3, "monthly"),
    page("/contact", 0.4, "monthly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
