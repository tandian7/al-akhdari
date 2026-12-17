import type { Localized } from "@/lib/book";
import { ui, type UiKey } from "@/lib/i18n";
import type { PageLang } from "@/lib/routes";

/**
 * Renders a string in the three languages; CSS shows only the one matching
 * the interface language (html[data-ui]). This keeps static pages flash-free.
 *
 * With `lang`, only Arabic and that page language are rendered. A page never
 * shows the other Latin language (switching language changes the URL), and
 * leaving it out keeps the French and English pages distinct for search engines.
 */
export function L({ text, lang }: { text: Localized; lang?: PageLang }) {
  return (
    <>
      <span className="t t-ar" lang="ar" dir="rtl">
        {text.ar}
      </span>
      {lang !== "en" && (
        <span className="t t-fr" lang="fr" dir="ltr">
          {text.fr}
        </span>
      )}
      {lang !== "fr" && (
        <span className="t t-en" lang="en" dir="ltr">
          {text.en}
        </span>
      )}
    </>
  );
}

export function T({ k, lang }: { k: UiKey; lang?: PageLang }) {
  return <L text={ui[k]} lang={lang} />;
}
