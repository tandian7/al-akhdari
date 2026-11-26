"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/book";
import { STORAGE_KEY, type Mode } from "@/lib/settings";
import { useSettings } from "./SettingsProvider";

const CHOICES: { lang: Lang; label: string; hint: string; mode: Mode }[] = [
  { lang: "ar", label: "العربية", hint: "النص العربي", mode: "ar" },
  { lang: "fr", label: "Français", hint: "Arabe + traduction française", mode: "ar-fr" },
  { lang: "en", label: "English", hint: "Arabic + English translation", mode: "ar-en" },
];

/** On the first visit only (nothing stored yet), asks which language to browse in. */
export function LanguageGate() {
  const { update } = useSettings();
  const [open, setOpen] = useState(false);
  const [suggested, setSuggested] = useState<Lang>("fr");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      return; // no storage: don't ask on every page
    }
    if (stored) return;
    const nav = (navigator.language || "").slice(0, 2);
    setSuggested(nav === "ar" ? "ar" : nav === "en" ? "en" : "fr");
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open || !dialog.current) return;
    dialog.current.showModal();
    dialog.current.querySelector<HTMLButtonElement>(".is-suggested")?.focus();
  }, [open]);

  function choose(c: (typeof CHOICES)[number]) {
    update({ ui: c.lang, mode: c.mode });
    dialog.current?.close();
    setOpen(false);
  }

  if (!open) return null;

  return (
    <dialog
      ref={dialog}
      className="lang-gate"
      aria-labelledby="lang-gate-title"
      onCancel={(e) => {
        e.preventDefault();
        choose(CHOICES.find((c) => c.lang === suggested)!);
      }}
    >
      <p className="lang-gate-title-ar" lang="ar" dir="rtl">
        متن الأخضري
      </p>
      <h2 id="lang-gate-title" className="lang-gate-title">
        <span lang="ar" dir="rtl">اختر اللغة</span>
        <span> · Choisissez votre langue · Choose your language</span>
      </h2>
      <div className="lang-gate-choices">
        {CHOICES.map((c) => (
          <button
            key={c.lang}
            type="button"
            className={c.lang === suggested ? "lang-choice is-suggested" : "lang-choice"}
            lang={c.lang}
            dir={c.lang === "ar" ? "rtl" : "ltr"}
            onClick={() => choose(c)}
          >
            <span className="lang-choice-label">{c.label}</span>
            <span className="lang-choice-hint">{c.hint}</span>
          </button>
        ))}
      </div>
    </dialog>
  );
}
