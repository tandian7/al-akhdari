import type { MetadataRoute } from "next";
import { chapters } from "@/lib/book";
import { altPaths, chapterPath, SITE_URL } from "@/lib/seo";
import { PAGE_LANGS, type PageLang } from "@/lib/routes";

export const dynamic = "force-static";

type Freq = "monthly" | "yearly";

/** Both language versions of each page, each listing its hreflang alternates. */
function entries(alt: Record<PageLang, string>, changeFrequency: Freq, priority: number, lastModified: Date) {
  const languages = { fr: `${SITE_URL}${alt.fr}`, en: `${SITE_URL}${alt.en}` };
  return PAGE_LANGS.map((lang) => ({
    url: `${SITE_URL}${alt[lang]}`,
    lastModified,
    changeFrequency,
    priority: lang === "fr" ? priority : Math.round(priority * 9) / 10,
    alternates: { languages },
  }));
}

/** Generated at build time, so it always lists every chapter. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...entries(altPaths("home"), "monthly", 1, now),
    ...chapters.flatMap((c) =>
      entries({ fr: chapterPath(c, "fr"), en: chapterPath(c, "en") }, "monthly", 0.8, now),
    ),
    ...entries(altPaths("about"), "yearly", 0.4, now),
    ...entries(altPaths("legal"), "yearly", 0.1, now),
    ...entries(altPaths("privacy"), "yearly", 0.1, now),
  ];
}
