import type { Localized } from "./book";

/** Interface strings. Every string exists in the three languages. */
export const ui = {
  contents: { ar: "المحتويات", fr: "Sommaire", en: "Contents" },
  startReading: { ar: "ابدأ القراءة", fr: "Commencer la lecture", en: "Start reading" },
  downloadPdf: { ar: "تحميل PDF", fr: "Télécharger le PDF", en: "Download the PDF" },
  about: { ar: "عن المشروع", fr: "À propos", en: "About" },
  home: { ar: "الرئيسية", fr: "Accueil", en: "Home" },
  settings: { ar: "الإعدادات", fr: "Réglages", en: "Settings" },
  interfaceLang: { ar: "لغة الواجهة", fr: "Langue de l'interface", en: "Interface language" },
  displayedText: { ar: "النص المعروض", fr: "Texte affiché", en: "Displayed text" },
  modeAr: { ar: "العربية فقط", fr: "Arabe seul", en: "Arabic only" },
  modeFr: { ar: "الفرنسية فقط", fr: "Français seul", en: "French only" },
  modeEn: { ar: "الإنجليزية فقط", fr: "Anglais seul", en: "English only" },
  modeArFr: { ar: "العربية + الفرنسية", fr: "Arabe + français", en: "Arabic + French" },
  modeArEn: { ar: "العربية + الإنجليزية", fr: "Arabe + anglais", en: "Arabic + English" },
  fontSize: { ar: "حجم الخط", fr: "Taille du texte", en: "Text size" },
  tashkil: { ar: "التشكيل", fr: "Voyelles (tashkīl)", en: "Vowel marks (tashkīl)" },
  shown: { ar: "ظاهر", fr: "Affichées", en: "Shown" },
  hidden: { ar: "مخفي", fr: "Masquées", en: "Hidden" },
  theme: { ar: "المظهر", fr: "Thème", en: "Theme" },
  dark: { ar: "داكن", fr: "Sombre", en: "Dark" },
  light: { ar: "فاتح", fr: "Clair", en: "Light" },
  previous: { ar: "السابق", fr: "Précédent", en: "Previous" },
  next: { ar: "التالي", fr: "Suivant", en: "Next" },
  sections: { ar: "الأقسام", fr: "Sections", en: "Sections" },
  paragraphsCount: { ar: "فقرة", fr: "paragraphes", en: "paragraphs" },
  chapter: { ar: "الفصل", fr: "Chapitre", en: "Chapter" },
  tagline: {
    ar: "متن مختصر في فقه العبادات على مذهب الإمام مالك، بالعربية مع ترجمة فرنسية وإنجليزية.",
    fr: "Un court traité de fiqh des actes d'adoration selon l'école malikite, en arabe avec traduction française et anglaise.",
    en: "A short treatise on the fiqh of worship in the Maliki school, in Arabic with French and English translations.",
  },
  legal: { ar: "الإشعارات القانونية", fr: "Mentions légales", en: "Legal notice" },
  privacy: { ar: "الخصوصية", fr: "Confidentialité", en: "Privacy" },
  support: { ar: "ادعمنا على Ko-fi", fr: "Soutenir sur Ko-fi", en: "Support on Ko-fi" },
  skipToContent: { ar: "تخطَّ إلى المحتوى", fr: "Aller au contenu", en: "Skip to content" },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof ui;
