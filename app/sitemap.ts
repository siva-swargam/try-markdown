import type { MetadataRoute } from "next";
import { tools } from "@/lib/tools-registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://trymarkdown.com";
  const toolPages = tools.filter((tool) => tool.path !== "/").map((tool) => ({ url: `${base}${tool.path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }));
  return [{ url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }, { url: `${base}/tools`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 }, ...toolPages];
}
