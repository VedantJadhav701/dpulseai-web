import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

const routes = ["", "/products", "/research", "/developers", "/company", "/contact", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
