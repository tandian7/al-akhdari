"use client";

import { usePathname } from "next/navigation";
import type { Mode } from "@/lib/settings";
import { alternatePath, pageLangOf, type PageLang } from "@/lib/routes";
import { useSettings } from "./SettingsProvider";

const OPTIONS: { lang: PageLang; label: string; name: string; mode: Mode }[] = [
  { lang: "fr", label: "FR", name: "Français", mode: "ar-fr" },
  { lang: "en", label: "EN", name: "English", mode: "ar-en" },
];

/** Quick switch between the French and English versions of a chapter.
 *  Shown only on chapter pages, where the translation is read. */
export function LangToggle() {
  const { update } = useSettings();
  const pathname = usePathname() ?? "/";
  if (!/^\/(en\/chapters|chapitres)\//.test(pathname)) return null;
  const current = pageLangOf(pathname);
  return (
    <div className="lang-toggle" role="group" aria-label="Langue de traduction / Translation language">
      {OPTIONS.map((o) => (
        <a
          key={o.lang}
          href={alternatePath(pathname, o.lang)}
          hrefLang={o.lang}
          lang={o.lang}
          aria-label={o.name}
          aria-current={current === o.lang ? "true" : undefined}
          onClick={(e) => {
            update({ ui: o.lang, mode: o.mode });
            // Keep the paragraph the reader is on.
            if (location.hash) e.currentTarget.href += location.hash;
          }}
        >
          {o.label}
        </a>
      ))}
    </div>
  );
}
