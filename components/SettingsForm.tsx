"use client";

import { useEffect, useState } from "react";
import { alternatePath, paths, trOfPath } from "@/lib/routes";
import { TRANSLATIONS, type Tr } from "@/lib/translations";
import { useSettings } from "./SettingsProvider";
import { T } from "./T";
import { ui } from "@/lib/i18n";
import type { Lang } from "@/lib/book";

const UI_LANGS: { value: Lang; label: string }[] = [
  { value: "fr", label: "Français" },
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
];

/** Page the reader came from (?from=…), only if it is a path of this site. */
function readFrom(fallback: string): string {
  const from = new URLSearchParams(location.search).get("from") ?? "";
  return from.startsWith("/") && !from.startsWith("//") ? from : fallback;
}

/**
 * The settings page. Language, vowel marks and theme apply at once. The
 * translation is a page of its own: "Back" returns to the page the reader came from,
 * in the translation chosen here.
 */
export function SettingsForm({ tr }: { tr: Tr }) {
  const { settings, update } = useSettings();
  const [from, setFrom] = useState(paths.home(tr));
  const [chosen, setChosen] = useState<Tr>(tr);

  useEffect(() => {
    // Always open at the top, with "Back" in view, whatever the scroll of the page left.
    window.scrollTo(0, 0);
    const f = readFrom(paths.home(tr));
    setFrom(f);
    setChosen(trOfPath(f.split("#")[0]));
  }, [tr]);

  /** The interface language only changes the interface. */
  const chooseUi = (lang: Lang) => update({ ui: lang, uiSet: true });
  const [path, hash = ""] = from.split("#");
  const back = alternatePath(path, chosen) + (hash ? `#${hash}` : "");

  return (
    <div className="settings-page">
      <div className="settings-top">
        <a href={back} className="settings-back">
          <span aria-hidden="true" className="settings-back-arrow">‹</span>
          <T k="back" />
        </a>
        <h1>
          <T k="settings" />
        </h1>
      </div>

      <div className="settings-form">
      <div className="settings-block">
        {/* Language and translation: one dropdown menu each. */}
        <div className="settings-row">
          <label htmlFor="set-ui">
            <T k="interfaceLang" />
          </label>
          <select id="set-ui" value={settings.ui} onChange={(e) => chooseUi(e.target.value as Lang)}>
            {UI_LANGS.map((l) => (
              <option key={l.value} value={l.value} lang={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        {/* Each translation has its own pages: on the way back, the reader gets the page in it. */}
        <div className="settings-row">
          <label htmlFor="set-tr">
            <T k="displayedText" />
          </label>
          <select id="set-tr" value={chosen} onChange={(e) => setChosen(e.target.value as Tr)}>
            {TRANSLATIONS.map((t) => (
              <option key={t.code} value={t.code} lang={t.hreflang} disabled={!t.live}>
                {t.live ? t.label : `${t.label} (${ui.soon[settings.ui]})`}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="settings-block">
        <div className="settings-row" role="group" aria-labelledby="set-tashkil">
          <span id="set-tashkil" className="settings-label">
            <T k="tashkil" />
          </span>
          <div className="switch">
            <button type="button" aria-pressed={settings.tashkil} onClick={() => update({ tashkil: true })}>
              <T k="shown" />
            </button>
            <button type="button" aria-pressed={!settings.tashkil} onClick={() => update({ tashkil: false })}>
              <T k="hidden" />
            </button>
          </div>
        </div>
      </div>
      <div className="settings-block">
        <div className="settings-row" role="group" aria-labelledby="set-theme">
          <span id="set-theme" className="settings-label">
            <T k="theme" />
          </span>
          <div className="switch">
            <button type="button" aria-pressed={settings.theme === "dark"} onClick={() => update({ theme: "dark" })}>
              <T k="dark" />
            </button>
            <button type="button" aria-pressed={settings.theme === "light"} onClick={() => update({ theme: "light" })}>
              <T k="light" />
            </button>
          </div>
        </div>
      </div>
      </div>

    </div>
  );
}
