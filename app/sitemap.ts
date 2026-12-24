import type { MetadataRoute } from "next";
import { siteProfile } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/research", priority: 0.9, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.85, changeFrequency: "monthly" },
    { path: "/experience", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/llms.txt", priority: 0.8, changeFrequency: "weekly" },
    { path: "/llms-full.txt", priority: 0.8, changeFrequency: "weekly" },
    { path: "/agent-card.json", priority: 0.7, changeFrequency: "monthly" },
    {
      path: "/documents/Paper-1.pdf",
      priority: 0.6,
      changeFrequency: "yearly",
    },
  ];

  return routes.map((r) => ({
    url: `${siteProfile.url}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
