import type { MetadataRoute } from "next";
import { chapters } from "@/lib/book";
import { chapterPath, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Generated at build time, so it always lists every chapter. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...chapters.map((c) => ({
      url: `${SITE_URL}${chapterPath(c)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/a-propos/`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/mentions-legales/`, lastModified, changeFrequency: "yearly", priority: 0.1 },
    { url: `${SITE_URL}/confidentialite/`, lastModified, changeFrequency: "yearly", priority: 0.1 },
  ];
}
