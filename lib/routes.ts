/**
 * URLs of the French (default) and English versions of the site.
 * Every French page has an English counterpart, linked with hreflang.
 */
export type PageLang = "fr" | "en";
export const PAGE_LANGS: PageLang[] = ["fr", "en"];

type PageKey = "home" | "about" | "legal" | "privacy";

const pages: Record<PageLang, Record<PageKey, string> & { chapters: string }> = {
  fr: {
    home: "/",
    about: "/a-propos/",
    legal: "/mentions-legales/",
    privacy: "/confidentialite/",
    chapters: "/chapitres/",
  },
  en: {
    home: "/en/",
    about: "/en/about/",
    legal: "/en/legal-notice/",
    privacy: "/en/privacy/",
    chapters: "/en/chapters/",
  },
};

export const paths = {
  home: (lang: PageLang) => pages[lang].home,
  about: (lang: PageLang) => pages[lang].about,
  legal: (lang: PageLang) => pages[lang].legal,
  privacy: (lang: PageLang) => pages[lang].privacy,
  chapter: (lang: PageLang, id: string) => `${pages[lang].chapters}${id}/`,
};

/** Language of the page at this path. */
export function pageLangOf(pathname: string): PageLang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** Same page in the other language (the home page if there is no match). */
export function alternatePath(pathname: string, to: PageLang): string {
  const from = pageLangOf(pathname);
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (from === to) return p;
  const src = pages[from];
  const dst = pages[to];
  for (const k of ["home", "about", "legal", "privacy"] as const) {
    if (p === src[k]) return dst[k];
  }
  if (p.startsWith(src.chapters)) return `${dst.chapters}${p.slice(src.chapters.length)}`;
  return dst.home;
}
