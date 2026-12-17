import { TRANSLATIONS, trInfo, type Tr } from "./translations";

/**
 * URLs. The first segment gives the translation: French at the root, then /en/,
 * /wolof/, /fulfulde/, /adlam/, /nko/. The home page and the chapters exist in every
 * translation that is online; the about, legal and privacy pages only in French and English.
 */
export type PageLang = "fr" | "en";
export const PAGE_LANGS: PageLang[] = ["fr", "en"];

type InfoPage = "about" | "legal" | "privacy";

const infoPages: Record<PageLang, Record<InfoPage, string>> = {
  fr: { about: "/a-propos/", legal: "/mentions-legales/", privacy: "/confidentialite/" },
  en: { about: "/en/about/", legal: "/en/legal-notice/", privacy: "/en/privacy/" },
};

/** Language of the about / legal / privacy pages linked from a translation's pages. */
export const infoLang = (tr: Tr): PageLang => (tr === "en" ? "en" : "fr");

export const paths = {
  home: (tr: Tr) => (tr === "fr" ? "/" : `/${trInfo(tr).slug}/`),
  chapter: (tr: Tr, id: string) =>
    tr === "fr" ? `/chapitres/${id}/` : `/${trInfo(tr).slug}/chapters/${id}/`,
  about: (tr: Tr) => infoPages[infoLang(tr)].about,
  legal: (tr: Tr) => infoPages[infoLang(tr)].legal,
  privacy: (tr: Tr) => infoPages[infoLang(tr)].privacy,
  /** Settings page, in each translation so that its interface matches (Arabic on /adlam/). */
  settings: (tr: Tr) => (tr === "fr" ? "/reglages/" : `/${trInfo(tr).slug}/settings/`),
};

/** Translation of the page at this path (French when the first segment is not a translation). */
export function trOfPath(pathname: string): Tr {
  const first = pathname.split("/")[1] ?? "";
  return TRANSLATIONS.find((t) => t.slug !== "" && t.slug === first)?.code ?? "fr";
}

/** Same page in another translation: the chapter if it is one, otherwise the home page. */
export function alternatePath(pathname: string, to: Tr): string {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const m = p.match(/^\/(?:[^/]+\/)?(?:chapitres|chapters)\/([^/]+)\/$/);
  if (m) return paths.chapter(to, m[1]);
  for (const page of ["about", "legal", "privacy"] as const) {
    for (const l of PAGE_LANGS) {
      if (p === infoPages[l][page] && (to === "fr" || to === "en")) return infoPages[to][page];
    }
  }
  return paths.home(to);
}
