"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { alternatePath, pageLangOf } from "@/lib/routes";
import { useSettings } from "./SettingsProvider";
import { T } from "./T";
import { FONT_STEPS, type Mode } from "@/lib/settings";
import type { Lang } from "@/lib/book";
import type { UiKey } from "@/lib/i18n";

const MODES: { value: Mode; label: UiKey }[] = [
  { value: "ar-fr", label: "modeArFr" },
  { value: "ar-en", label: "modeArEn" },
  { value: "ar", label: "modeAr" },
  { value: "fr", label: "modeFr" },
  { value: "en", label: "modeEn" },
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
  // The translation shown follows the page language (French or English URL).
  const modes = MODES.filter((m) => !m.value.includes(pageLang === "fr" ? "en" : "fr"));

  /** French and English switch to the other version of the page; Arabic only changes the interface. */
  const chooseUi = (lang: Lang) => {
    if (lang === "ar" || lang === pageLang) {
      update({ ui: lang });
      return;
    }
    update({ ui: lang, mode: settings.mode === "ar" ? "ar" : lang === "en" ? "ar-en" : "ar-fr" });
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
        <svg className="icon-sliders" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4 7h10.2a3 3 0 0 0 5.6 0H20V5h-.2a3 3 0 0 0-5.6 0H4v2Zm13-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM4 13h.2a3 3 0 0 0 5.6 0H20v-2H9.8a3 3 0 0 0-5.6 0H4v2Zm3-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm-3 8h10.2a3 3 0 0 0 5.6 0H20v-2h-.2a3 3 0 0 0-5.6 0H4v2Zm13-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
          />
        </svg>
        <span className="icon-btn-label">
          <T k="settings" />
        </span>
      </button>

      {open && (
        <div id="settings-panel" className="settings-panel" role="dialog" aria-label="Settings">
          <fieldset>
            <legend>
              <T k="displayedText" />
            </legend>
            <div className="choice-list">
              {modes.map((m) => (
                <label key={m.value} className="choice">
                  <input
                    type="radio"
                    name="mode"
                    checked={settings.mode === m.value}
                    onChange={() => update({ mode: m.value })}
                  />
                  <span>
                    <T k={m.label} />
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <T k="interfaceLang" />
            </legend>
            <div className="segmented">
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
              <T k="fontSize" />
            </legend>
            <div className="segmented">
              <button
                type="button"
                aria-label="A−"
                disabled={settings.font <= 0}
                onClick={() => update({ font: settings.font - 1 })}
              >
                A−
              </button>
              <span className="font-indicator" aria-live="polite">
                {settings.font + 1} / {FONT_STEPS}
              </span>
              <button
                type="button"
                aria-label="A+"
                disabled={settings.font >= FONT_STEPS - 1}
                onClick={() => update({ font: settings.font + 1 })}
              >
                A+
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
