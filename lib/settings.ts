import type { Lang } from "./book";

export type Mode = "ar" | "fr" | "en" | "ar-fr" | "ar-en";
export type Theme = "dark" | "light";

export interface Settings {
  ui: Lang;
  mode: Mode;
  font: number; // 0 = smallest … 4 = largest
  theme: Theme;
  tashkil: boolean;
}

export const STORAGE_KEY = "akhdari:settings";

export const defaultSettings: Settings = {
  ui: "fr",
  mode: "ar-fr",
  font: 2,
  theme: "light",
  tashkil: true,
};

export const FONT_STEPS = 5;

/**
 * Runs before the page is painted (inlined in <head>), so stored preferences
 * apply without a flash of the default layout. Kept dependency-free on purpose.
 */
export const bootScript = `(function(){try{
var d=${JSON.stringify(defaultSettings)};
var s=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||"{}");
var r=document.documentElement;
var ui=s.ui||d.ui, mode=s.mode||d.mode, theme=s.theme||d.theme;
var font=typeof s.font==="number"?s.font:d.font;
r.dataset.ui=ui; r.dataset.mode=mode; r.dataset.theme=theme; r.dataset.font=String(font);
r.dataset.tashkil=s.tashkil===false?"off":"on";
r.lang=ui; r.dir=ui==="ar"?"rtl":"ltr";
}catch(e){}})();`;

export function applySettings(s: Settings) {
  const r = document.documentElement;
  r.dataset.ui = s.ui;
  r.dataset.mode = s.mode;
  r.dataset.theme = s.theme;
  r.dataset.font = String(s.font);
  r.dataset.tashkil = s.tashkil ? "on" : "off";
  r.lang = s.ui;
  r.dir = s.ui === "ar" ? "rtl" : "ltr";
}

/** Removes Arabic vowel marks (harakat, shadda, sukun, dagger alif). */
export function stripTashkil(text: string): string {
  return text.replace(/[ً-ْٰ]/g, "");
}
