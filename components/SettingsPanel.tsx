"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { alternatePath, pageLangOf } from "@/lib/routes";
import { useSettings } from "./SettingsProvider";
import { T } from "./T";
import { FONT_STEPS, type Mode } from "@/lib/settings";
import type { Lang } from "@/lib/book";

/** Translations shown under the Arabic. Those without a text yet are listed as coming soon. */
const TRANSLATIONS: { label: string; mode?: Mode }[] = [
  { label: "Français", mode: "ar-fr" },
  { label: "English", mode: "ar-en" },
  { label: "Wolof" },
  { label: "Fulfulde" },
  { label: "Adlam" },
  { label: "N'Ko" },
];

const UI_LANGS: { value: Lang; label: string }[] = [
  { value: "fr", label: "Français" },
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
];

export function SettingsPanel() {
  const { settings, update } = useSettings();
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const pageLang = pageLangOf(pathname);

  /** French and English switch to the other version of the page; Arabic only changes the interface. */
  const chooseUi = (lang: Lang) => {
    if (lang === "ar" || lang === pageLang) {
      update({ ui: lang });
      return;
    }
    update({ ui: lang });
    location.assign(alternatePath(pathname, lang) + location.hash);
  };
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="settings" ref={panelRef}>
      <button
        type="button"
        className="icon-btn"
        aria-expanded={open}
        aria-controls="settings-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="icon-btn-label">
          <T k="settings" />
        </span>
      </button>

      {open && (
        <div id="settings-panel" className="settings-panel" role="dialog" aria-label="Settings">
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
            <div className="segmented segmented-list">
              {TRANSLATIONS.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  aria-pressed={t.mode ? settings.mode === t.mode : false}
                  disabled={!t.mode}
                  onClick={() => t.mode && update({ mode: t.mode })}
                >
                  <span>{t.label}</span>
                  {!t.mode && (
                    <small>
                      <T k="soon" />
                    </small>
                  )}
                </button>
              ))}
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
      )}
    </div>
  );
}
