import type { Localized } from "@/lib/book";
import { ui, type UiKey } from "@/lib/i18n";

/**
 * Renders a string in the three languages; CSS shows only the one matching
 * the interface language (html[data-ui]). This keeps static pages flash-free.
 */
export function L({ text }: { text: Localized }) {
  return (
    <>
      <span className="t t-ar" lang="ar" dir="rtl">
        {text.ar}
      </span>
      <span className="t t-fr" lang="fr" dir="ltr">
        {text.fr}
      </span>
      <span className="t t-en" lang="en" dir="ltr">
        {text.en}
      </span>
    </>
  );
}

export function T({ k }: { k: UiKey }) {
  return <L text={ui[k]} />;
}
