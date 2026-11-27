"use client";

import { usePathname } from "next/navigation";
import type { Mode } from "@/lib/settings";
import { useSettings } from "./SettingsProvider";

const OPTIONS: { lang: "fr" | "en"; label: string; name: string; mode: Mode }[] = [
  { lang: "fr", label: "FR", name: "Français", mode: "ar-fr" },
  { lang: "en", label: "EN", name: "English", mode: "ar-en" },
];

/** Quick switch between the French and English translations (and interface).
 *  Shown only on chapter pages, where the translation is read. */
export function LangToggle() {
  const { settings, update } = useSettings();
  const pathname = usePathname();
  if (!pathname?.startsWith("/chapitres/")) return null;
  return (
    <div className="lang-toggle" role="group" aria-label="Langue de traduction / Translation language">
      {OPTIONS.map((o) => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-label={o.name}
          aria-pressed={settings.ui === o.lang}
          onClick={() => update({ ui: o.lang, mode: o.mode })}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
