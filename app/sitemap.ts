import type { MetadataRoute } from "next";
import { chapters } from "@/lib/book";
import { altPaths, chapterAlt, hreflangs, SITE_URL } from "@/lib/seo";
import type { Tr } from "@/lib/translations";

export const dynamic = "force-static";

type Freq = "monthly" | "yearly";

/** Every version of a page (one per translation), each listing its hreflang alternates. */
function entries(alt: Partial<Record<Tr, string>>, changeFrequency: Freq, priority: number, lastModified: Date) {
  const languages = hreflangs(alt, true);
  return (Object.entries(alt) as [Tr, string][]).map(([tr, path]) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority: tr === "fr" ? priority : Math.round(priority * 9) / 10,
    alternates: { languages },
  }));
}

/** Generated at build time, so it always lists every chapter and every translation online. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...entries(altPaths("home"), "monthly", 1, now),
    ...chapters.flatMap((c) => entries(chapterAlt(c), "monthly", 0.8, now)),
    ...entries(altPaths("about"), "yearly", 0.4, now),
    ...entries(altPaths("legal"), "yearly", 0.1, now),
    ...entries(altPaths("privacy"), "yearly", 0.1, now),
  ];
}
