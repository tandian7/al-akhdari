"use client";

import { useEffect, useState } from "react";
import { alternatePath, paths, trOfPath } from "@/lib/routes";
import { TRANSLATIONS, type Tr } from "@/lib/translations";
import { useSettings } from "./SettingsProvider";
import { T } from "./T";
import { FONT_STEPS } from "@/lib/settings";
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
 * The settings page. Language, font size, vowel marks and theme apply at once. The
 * translation is a page of its own: "Done" goes back to the page the reader came from,
 * in the translation chosen here.
 */
export function SettingsForm({ tr }: { tr: Tr }) {
  const { settings, update } = useSettings();
  const [from, setFrom] = useState(paths.home(tr));
  const [chosen, setChosen] = useState<Tr>(tr);

  useEffect(() => {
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
        <a href={from} className="settings-back">
          <span aria-hidden="true" className="settings-back-arrow">‹</span>
          <T k="back" />
        </a>
        <h1>
          <T k="settings" />
        </h1>
      </div>

      <div className="settings-form">
      <fieldset>
        <legend>
          <T k="interfaceLang" />
        </legend>
        <div className="segmented segmented-list">
          {UI_LANGS.map((l) => (
            <button
              key={l.value}
              type="button"
              aria-pressed={settings.ui === l.value}
              onClick={() => chooseUi(l.value)}
              lang={l.value}
            >
              {l.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>
          <T k="displayedText" />
        </legend>
        {/* Each translation has its own pages: on the way back, the reader gets the page in it. */}
        <div className="segmented segmented-list">
          {TRANSLATIONS.map((t) =>
            t.live ? (
              <button
                key={t.code}
                type="button"
                lang={t.hreflang}
                aria-pressed={t.code === chosen}
                onClick={() => setChosen(t.code)}
              >
                <span>{t.label}</span>
              </button>
            ) : (
              <button key={t.code} type="button" disabled>
                <span>{t.label}</span>
                <small>
                  <T k="soon" />
                </small>
              </button>
            ),
          )}
        </div>
      </fieldset>

      <fieldset>
        <legend>
          <T k="fontSize" />
        </legend>
        <div className="segmented">
          <button
            type="button"
            className="font-step font-step-down"
            aria-label="A−"
            disabled={settings.font <= 0}
            onClick={() => update({ font: settings.font - 1 })}
          >
            A
          </button>
          <span className="font-indicator" aria-live="polite" aria-label={`${settings.font + 1} / ${FONT_STEPS}`}>
            {Array.from({ length: FONT_STEPS }, (_, i) => (
              <span key={i} className={i <= settings.font ? "on" : undefined} />
            ))}
          </span>
          <button
            type="button"
            className="font-step font-step-up"
            aria-label="A+"
            disabled={settings.font >= FONT_STEPS - 1}
            onClick={() => update({ font: settings.font + 1 })}
          >
            A
          </button>
        </div>
      </fieldset>

      <fieldset>
        <legend>
          <T k="tashkil" />
        </legend>
        <div className="segmented">
          <button
            type="button"
            aria-pressed={settings.tashkil}
            onClick={() => update({ tashkil: true })}
          >
            <T k="shown" />
          </button>
          <button
            type="button"
            aria-pressed={!settings.tashkil}
            onClick={() => update({ tashkil: false })}
          >
            <T k="hidden" />
          </button>
        </div>
      </fieldset>

      <fieldset>
        <legend>
          <T k="theme" />
        </legend>
        <div className="segmented">
          <button
            type="button"
            aria-pressed={settings.theme === "dark"}
            onClick={() => update({ theme: "dark" })}
          >
            <T k="dark" />
          </button>
          <button
            type="button"
            aria-pressed={settings.theme === "light"}
            onClick={() => update({ theme: "light" })}
          >
            <T k="light" />
          </button>
        </div>
      </fieldset>
      </div>

      <a href={back} className="btn-primary settings-done">
        <T k="done" />
      </a>
    </div>
  );
}
