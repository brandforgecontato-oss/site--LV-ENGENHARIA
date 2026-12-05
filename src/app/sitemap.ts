import type { MetadataRoute } from "next";
import { obras } from "@/content/obras";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const abs = (p: string) => `${site.url}${p}`;
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: abs("/obras/"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...obras.map((o) => ({
      url: abs(`/obras/${o.slug}/`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: abs("/orcamento/"), lastModified: now, changeFrequency: "yearly", priority: 0.9 },
    { url: abs("/politica-de-privacidade/"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
