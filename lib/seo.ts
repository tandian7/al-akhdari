import type { Metadata } from "next";
import { bookInfo, chapters, type Chapter } from "./book";
import { paths, type PageLang } from "./routes";

export const SITE_URL = "https://al-akhdari.org";
export const SITE_NAME = "Matn al-Akhdari";
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Matn al-Akhdari (متن الأخضري) en arabe, français et anglais",
};

/** French titles (≤ 42 characters, the template adds « | Matn al-Akhdari ») and descriptions (≤ 155). */
export const chapterSeo: Record<string, { title: string; description: string }> = {
  introduction: {
    title: "Introduction",
    description:
      "Basmala et louange d'ouverture du Matn al-Akhdari, traité de fiqh malikite, en arabe vocalisé avec traduction française et anglaise.",
  },
  obligations: {
    title: "Les premières obligations du musulman",
    description:
      "Foi, repentir, protection de la langue et du regard, interdits : le premier chapitre du Matn al-Akhdari en arabe, français et anglais.",
  },
  purification: {
    title: "La purification : ablutions et ghusl",
    description:
      "Eau purifiante, souillures, obligations et sunna des ablutions, ce qui les annule, grand lavage (ghusl) : chapitre du Matn al-Akhdari.",
  },
  tayammum: {
    title: "Le tayammum (ablution sèche)",
    description:
      "Qui peut faire le tayammum, ses obligations, ses sunna et ce qui l'annule selon l'école malikite : texte arabe et traduction du Matn al-Akhdari.",
  },
  menstruation: {
    title: "Les menstrues (ḥayḍ)",
    description:
      "Durée des menstrues pour la débutante, l'habituée et la femme enceinte, et ce qui est interdit : chapitre du Matn al-Akhdari, fiqh malikite.",
  },
  lochies: {
    title: "Les lochies (nifās)",
    description:
      "Durée maximale des lochies et règles en cas de reprise du sang selon l'école malikite : texte arabe et traduction du Matn al-Akhdari.",
  },
  heures: {
    title: "Les heures des prières",
    description:
      "Heures de choix et de nécessité des cinq prières, moments où la prière surérogatoire est interdite : chapitre du Matn al-Akhdari.",
  },
  priere: {
    title: "Conditions et piliers de la prière",
    description:
      "Conditions, obligations, sunna, actes méritoires et blâmables de la prière, recueillement et rattrapage : chapitre du Matn al-Akhdari.",
  },
  oubli: {
    title: "La prosternation d'oubli (sujūd al-sahw)",
    description:
      "Prosternation d'oubli avant ou après le salut, oublis de l'imam, du retardataire et dans la prière surérogatoire : chapitre du Matn al-Akhdari.",
  },
};

export const pageSeo = {
  home: {
    title: "Matn al-Akhdari : fiqh malikite en arabe et en français",
    description:
      "Lisez le Matn al-Akhdari, traité de fiqh malikite sur la purification et la prière, en arabe vocalisé avec traduction française et anglaise.",
  },
  about: {
    title: "À propos du Matn al-Akhdari",
    description:
      "Présentation du Matn al-Akhdari, traité de fiqh malikite d'al-Akhḍarī (m. 983 H) sur les actes d'adoration, et source du texte arabe.",
  },
  legal: {
    title: "Mentions légales",
    description:
      "Mentions légales du site al-akhdari.org : éditeur, hébergement par Cloudflare et informations sur le contenu.",
  },
  privacy: {
    title: "Confidentialité",
    description:
      "Politique de confidentialité d'al-akhdari.org : publicité Google AdSense, cookies et consentement, réglages gardés dans votre navigateur.",
  },
};

/** English titles (≤ 42 characters before « | Matn al-Akhdari ») and descriptions (≤ 155). */
export const chapterSeoEn: Record<string, { title: string; description: string }> = {
  introduction: {
    title: "Introduction",
    description:
      "The opening basmala and praise of the Matn al-Akhdari, a treatise of Maliki fiqh, in vowelled Arabic with English and French translations.",
  },
  obligations: {
    title: "The first obligations of the Muslim",
    description:
      "Faith, repentance, guarding the tongue and the gaze, what is forbidden: the first chapter of the Matn al-Akhdari in Arabic, English and French.",
  },
  purification: {
    title: "Purification: wuḍūʾ and ghusl",
    description:
      "Purifying water, impurities, the obligations and sunnas of ablution, what breaks it, and the full bath (ghusl): a chapter of the Matn al-Akhdari.",
  },
  tayammum: {
    title: "Tayammum (dry ablution)",
    description:
      "Who may perform tayammum, its obligations, its sunnas and what breaks it in the Maliki school: Arabic text and translation of the Matn al-Akhdari.",
  },
  menstruation: {
    title: "Menstruation (ḥayḍ)",
    description:
      "Length of menstruation for a beginner, a woman with a habit and a pregnant woman, and what is forbidden: a chapter of the Matn al-Akhdari.",
  },
  lochies: {
    title: "Post-natal bleeding (nifās)",
    description:
      "Maximum length of post-natal bleeding and the rulings when bleeding returns in the Maliki school: Arabic text and translation of the Matn al-Akhdari.",
  },
  heures: {
    title: "The prayer times",
    description:
      "Preferred and necessary times of the five prayers, and when voluntary prayer is forbidden: a chapter of the Matn al-Akhdari, Maliki fiqh.",
  },
  priere: {
    title: "Conditions and pillars of prayer",
    description:
      "Conditions, obligations, sunnas, meritorious and disliked acts of prayer, humility and making up prayers: a chapter of the Matn al-Akhdari.",
  },
  oubli: {
    title: "Prostration of forgetfulness (sujūd al-sahw)",
    description:
      "Prostration of forgetfulness before or after the salām, mistakes of the imam, the latecomer and in voluntary prayer: a chapter of the Matn al-Akhdari.",
  },
};

export const pageSeoEn: typeof pageSeo = {
  home: {
    title: "Matn al-Akhdari: Maliki fiqh in Arabic and English",
    description:
      "Read the Matn al-Akhdari, a treatise of Maliki fiqh on purification and prayer, in vowelled Arabic with English and French translations.",
  },
  about: {
    title: "About the Matn al-Akhdari",
    description:
      "About the Matn al-Akhdari, a treatise of Maliki fiqh on acts of worship by al-Akhḍarī (d. 983 AH), and the source of the Arabic text.",
  },
  legal: {
    title: "Legal notice",
    description:
      "Legal notice of al-akhdari.org: publisher, hosting by Cloudflare and information about the content.",
  },
  privacy: {
    title: "Privacy",
    description:
      "Privacy policy of al-akhdari.org: Google AdSense advertising, cookies and consent, settings kept in your browser.",
  },
};

export const seoFor = (lang: PageLang) => (lang === "en" ? pageSeoEn : pageSeo);
export const chapterSeoFor = (lang: PageLang) => (lang === "en" ? chapterSeoEn : chapterSeo);

const OG_LOCALE: Record<PageLang, string> = { fr: "fr_FR", en: "en_US" };

/** Site-wide metadata, set in the root layout of each language. */
export function baseMetadata(lang: PageLang): Metadata {
  const seo = seoFor(lang);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { default: seo.home.title, template: `%s | ${SITE_NAME}` },
    description: seo.home.description,
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, title: "al-Akhdari", statusBarStyle: "default" },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  };
}

/**
 * Builds the metadata of a page: title, description, canonical URL, hreflang
 * alternates, Open Graph and Twitter card. `alt` gives the page's path in each language.
 */
export function pageMetadata({
  title,
  description,
  lang,
  alt,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  lang: PageLang;
  alt: Record<PageLang, string>;
  type?: "website" | "article" | "book";
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const path = alt[lang];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: { fr: alt.fr, en: alt.en, "x-default": alt.fr },
    },
    openGraph: {
      type: type === "book" ? "book" : type,
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      alternateLocale: lang === "fr" ? ["en_US", "ar_AR"] : ["fr_FR", "ar_AR"],
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Paths of a fixed page in both languages, for pageMetadata's `alt`. */
export const altPaths = (page: "home" | "about" | "legal" | "privacy") => ({
  fr: paths[page]("fr"),
  en: paths[page]("en"),
});

export const chapterPath = (c: Chapter, lang: PageLang = "fr") => paths.chapter(lang, c.id);

const bookNode = {
  "@type": "Book",
  "@id": `${SITE_URL}/#livre`,
  name: bookInfo.title.ar,
  alternateName: [bookInfo.title.fr, bookInfo.title.en, "Mukhtasar al-Akhdari"],
  author: {
    "@type": "Person",
    name: "عبد الرحمن الأخضري",
    alternateName: "Abū Zayd ʿAbd al-Raḥmān al-Akhḍarī",
  },
  inLanguage: ["ar", "fr", "en"],
  genre: "Fiqh malikite",
  about: ["Fiqh", "École malikite", "Purification rituelle", "Prière"],
  isAccessibleForFree: true,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
};

/** JSON-LD for the home page: the website and the book with its chapters. */
export function homeJsonLd(lang: PageLang = "fr") {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: pageSeo.home.description,
        inLanguage: ["fr", "ar", "en"],
      },
      {
        ...bookNode,
        hasPart: chapters.map((c) => ({
          "@type": "Chapter",
          position: c.number,
          name: `${c.title.ar} / ${c.title[lang]}`,
          url: `${SITE_URL}${chapterPath(c, lang)}`,
        })),
      },
    ],
  };
}

/** JSON-LD for a chapter page: the chapter, part of the book, and its breadcrumb. */
export function chapterJsonLd(c: Chapter, lang: PageLang = "fr") {
  const url = `${SITE_URL}${chapterPath(c, lang)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Chapter",
        "@id": `${url}#chapitre`,
        name: `${c.title.ar} / ${c.title[lang]}`,
        position: c.number,
        url,
        inLanguage: ["ar", lang],
        description: chapterSeoFor(lang)[c.id]?.description,
        isPartOf: bookNode,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}${paths.home(lang)}` },
          { "@type": "ListItem", position: 2, name: c.title[lang], item: url },
        ],
      },
    ],
  };
}
