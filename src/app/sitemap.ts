import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { projectsList } from "@/data/projectsData";
import { researchArticles } from "@/data/researchData";

const staticRoutes = [
  "",
  "/physical-ai",
  "/agriculture",
  "/enterprise-ai",
  "/engine",
  "/platform",
  "/platform/work-chips",
  "/projects",
  "/research",
  "/research/literature",
  "/partners",
  "/contact",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticRoutes.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projectsList.map((p) => ({
      url: `${siteConfig.url}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...researchArticles.map((a) => ({
      url: `${siteConfig.url}/research/${a.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
