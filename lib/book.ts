import introduction from "@/data/chapters/00-introduction.json";
import obligations from "@/data/chapters/01-obligations.json";
import purification from "@/data/chapters/02-purification.json";
import tayammum from "@/data/chapters/03-tayammum.json";
import menstruation from "@/data/chapters/04-menstruation.json";
import lochia from "@/data/chapters/05-lochia.json";
import times from "@/data/chapters/06-times.json";
import prayer from "@/data/chapters/07-prayer.json";
import forgetfulness from "@/data/chapters/08-forgetfulness.json";

export const LANGS = ["ar", "fr", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Localized = Record<Lang, string>;

export interface Paragraph extends Localized {}

export interface Section {
  id: string;
  title: Localized;
  paragraphs: Paragraph[];
}

export interface Chapter {
  id: string;
  number: number;
  title: Localized;
  sections: Section[];
}

export const chapters: Chapter[] = [
  introduction,
  obligations,
  purification,
  tayammum,
  menstruation,
  lochia,
  times,
  prayer,
  forgetfulness,
];

export function getChapter(id: string): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}

export function getNeighbours(id: string) {
  const i = chapters.findIndex((c) => c.id === id);
  return {
    prev: i > 0 ? chapters[i - 1] : undefined,
    next: i >= 0 && i < chapters.length - 1 ? chapters[i + 1] : undefined,
  };
}

/** Number of paragraphs before this chapter, so paragraph numbers run through the whole book. */
export function paragraphOffset(id: string): number {
  let n = 0;
  for (const c of chapters) {
    if (c.id === id) return n;
    for (const s of c.sections) n += s.paragraphs.length;
  }
  return n;
}

export const bookInfo = {
  title: {
    ar: "متن الأخضري في العبادات على مذهب الإمام مالك",
    fr: "Le Matn d'al-Akhdari sur les actes d'adoration selon l'école de l'imam Mālik",
    en: "The Matn of al-Akhdari on Worship according to the School of Imam Mālik",
  } satisfies Localized,
  shortTitle: {
    ar: "متن الأخضري",
    fr: "Matn al-Akhdari",
    en: "Matn al-Akhdari",
  } satisfies Localized,
  author: {
    ar: "أبو زيد عبد الرحمن بن محمد الصغير الأخضري (ت ٩٨٣ هـ)",
    fr: "Abū Zayd ʿAbd al-Raḥmān ibn Muḥammad al-Ṣaghīr al-Akhḍarī (m. 983 H)",
    en: "Abū Zayd ʿAbd al-Raḥmān ibn Muḥammad al-Ṣaghīr al-Akhḍarī (d. 983 AH)",
  } satisfies Localized,
};
