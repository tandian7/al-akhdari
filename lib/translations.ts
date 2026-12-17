import type { Lang } from "./book";

/**
 * The translations of the book. The Arabic text is always shown; each translation has
 * its own URLs, with only its own text in the HTML, linked to the others with hreflang.
 *
 * To put a translation online once it has been reviewed: add its texts in
 * data/translations/<file>.json (one per paragraph, in book order, optionally
 * <file>-titres.json for chapter titles) and set `live: true`.
 */
export type Tr = "fr" | "en" | "wo" | "ff" | "ff-Adlm" | "nqo";

export interface TrInfo {
  code: Tr;
  /** Name shown in the settings. */
  label: string;
  /** First URL segment ("" for French, at the root). Full names for African languages. */
  slug: string;
  /** BCP 47 tag, used in hreflang and lang="". */
  hreflang: string;
  dir: "ltr" | "rtl";
  /** Default interface language on its pages. Arabic for Adlam and N'Ko: no French there. */
  ui: Lang;
  /** Pages built, listed in the sitemap and selectable in the settings. */
  live: boolean;
  /** Base name of data/translations/<file>.json (French and English live in the chapters). */
  file?: string;
  /** A downloadable Arabic + translation PDF exists in public/pdf. */
  pdf: boolean;
}

export const TRANSLATIONS: TrInfo[] = [
  { code: "fr", label: "Français", slug: "", hreflang: "fr", dir: "ltr", ui: "fr", live: true, pdf: true },
  { code: "en", label: "English", slug: "en", hreflang: "en", dir: "ltr", ui: "en", live: true, pdf: true },
  { code: "wo", label: "Wolof", slug: "wolof", hreflang: "wo", dir: "ltr", ui: "fr", live: false, file: "wo", pdf: false },
  { code: "ff", label: "Fulfulde", slug: "fulfulde", hreflang: "ff", dir: "ltr", ui: "fr", live: false, file: "ff-Latn", pdf: false },
  { code: "ff-Adlm", label: "Adlam", slug: "adlam", hreflang: "ff-Adlm", dir: "rtl", ui: "ar", live: false, file: "ff", pdf: false },
  { code: "nqo", label: "N'Ko", slug: "nko", hreflang: "nqo", dir: "rtl", ui: "ar", live: false, file: "nqo", pdf: false },
];

export const LIVE = TRANSLATIONS.filter((t) => t.live);

export function trInfo(code: Tr): TrInfo {
  return TRANSLATIONS.find((t) => t.code === code)!;
}

/** Translation of a non-French URL segment ("en", "wolof"…), if it is online. */
export function liveBySlug(slug: string): TrInfo | undefined {
  return LIVE.find((t) => t.slug !== "" && t.slug === slug);
}
