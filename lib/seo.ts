import type { Metadata } from "next";
import { bookInfo, chapters, type Chapter } from "./book";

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

/** Builds the metadata of a page: title, description, canonical URL, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "book";
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: type === "book" ? "book" : type,
      siteName: SITE_NAME,
      locale: "fr_FR",
      alternateLocale: ["ar_AR", "en_US"],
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

export const chapterPath = (c: Chapter) => `/chapitres/${c.id}/`;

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
export function homeJsonLd() {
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
          name: `${c.title.ar} / ${c.title.fr}`,
          url: `${SITE_URL}${chapterPath(c)}`,
        })),
      },
    ],
  };
}

/** JSON-LD for a chapter page: the chapter, part of the book, and its breadcrumb. */
export function chapterJsonLd(c: Chapter) {
  const url = `${SITE_URL}${chapterPath(c)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Chapter",
        "@id": `${url}#chapitre`,
        name: `${c.title.ar} / ${c.title.fr}`,
        position: c.number,
        url,
        inLanguage: ["ar", "fr", "en"],
        description: chapterSeo[c.id]?.description,
        isPartOf: bookNode,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: c.title.fr, item: url },
        ],
      },
    ],
  };
}
