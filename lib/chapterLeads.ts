import type { PageLang } from "@/lib/routes";

/**
 * Short presentation of a chapter, written separately for each page language.
 * Unlike the translations (both present in the HTML and switched by CSS), it is
 * rendered only in the page's own language, so the French and English pages
 * each carry text of their own for search engines.
 */
export const chapterLeads: Record<string, Record<PageLang, string>> = {
  introduction: {
    fr: "Le Matn al-Akhdari s'ouvre, comme la plupart des traités de savoir islamique, sur la basmala puis sur la louange d'Allah et la prière sur le Prophète ﷺ. Cette courte introduction place l'étude du fiqh sous la bénédiction du nom d'Allah avant d'aborder les obligations de la personne responsable, la purification et la prière selon l'école de l'imam Mālik.",
    en: "Like most classical works of Islamic learning, the Matn al-Akhdari opens with the basmala, followed by praise of Allah and blessings upon the Prophet ﷺ. This brief opening places the study of fiqh under the blessing of Allah's name before the author turns to the duties of the accountable person, ritual purification and prayer according to the Maliki school. Below, each line of the vowelled Arabic text is given with an English translation.",
  },
};
