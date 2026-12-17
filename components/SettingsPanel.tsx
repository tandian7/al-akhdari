"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { alternatePath, trOfPath } from "@/lib/routes";
import { TRANSLATIONS } from "@/lib/translations";
import { useSettings } from "./SettingsProvider";
import { T } from "./T";
import { FONT_STEPS } from "@/lib/settings";
import type { Lang } from "@/lib/book";

const UI_LANGS: { value: Lang; label: string }[] = [
  { value: "fr", label: "Français" },
  { value: "en", label: "English" },
  { value: "ar", label: "العربية" },
];

export function SettingsPanel() {
  const { settings, update } = useSettings();
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const pageTr = trOfPath(pathname);
  /** The interface language only changes the interface; the page and its translation stay. */
  const chooseUi = (lang: Lang) => update({ ui: lang, uiSet: true });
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
            {/* Each translation has its own pages: choosing one opens the same page in it. */}
            <div className="segmented segmented-list">
              {TRANSLATIONS.map((t) =>
                t.live ? (
                  <a
                    key={t.code}
                    href={alternatePath(pathname, t.code)}
                    hrefLang={t.hreflang}
                    aria-current={t.code === pageTr ? "page" : undefined}
                  >
                    <span>{t.label}</span>
                  </a>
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
      )}
    </div>
  );
}
