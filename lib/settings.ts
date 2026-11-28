import type { Lang } from "./book";
import type { PageLang } from "./routes";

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

const MODES: Mode[] = ["ar", "fr", "en", "ar-fr", "ar-en"];
const UI_LANGS: Lang[] = ["ar", "fr", "en"];

/** Keeps only known values from stored settings; anything else falls back to the default. */
export function sanitizeSettings(raw: unknown): Settings {
  const s = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    ui: UI_LANGS.includes(s.ui as Lang) ? (s.ui as Lang) : defaultSettings.ui,
    mode: MODES.includes(s.mode as Mode) ? (s.mode as Mode) : defaultSettings.mode,
    font:
      Number.isInteger(s.font) && (s.font as number) >= 0 && (s.font as number) < FONT_STEPS
        ? (s.font as number)
        : defaultSettings.font,
    theme: s.theme === "dark" || s.theme === "light" ? s.theme : defaultSettings.theme,
    tashkil: typeof s.tashkil === "boolean" ? s.tashkil : defaultSettings.tashkil,
  };
}

/** Default settings on a page in this language. */
export function defaultSettingsFor(lang: PageLang): Settings {
  return { ...defaultSettings, ui: lang, mode: lang === "en" ? "ar-en" : "ar-fr" };
}

/**
 * The page language (from the URL) decides the interface language, unless the
 * reader chose the Arabic interface, and the translation shown.
 */
export function settingsForPage(s: Settings, lang: PageLang): Settings {
  const other: PageLang = lang === "fr" ? "en" : "fr";
  let mode = s.mode;
  if (mode === `ar-${other}`) mode = lang === "en" ? "ar-en" : "ar-fr";
  else if (mode === other) mode = lang;
  return { ...s, ui: s.ui === "ar" ? "ar" : lang, mode };
}

/**
 * Runs before the page is painted (inlined in <head>), so stored preferences
 * apply without a flash of the default layout. Kept dependency-free on purpose.
 * Same rules as sanitizeSettings + settingsForPage.
 */
export function bootScript(lang: PageLang): string {
  return `(function(){try{
var L=${JSON.stringify(lang)},O=L==="fr"?"en":"fr";
var d=${JSON.stringify(defaultSettingsFor(lang))};
var s=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||"{}");
var r=document.documentElement;
var ok=function(v,l){return l.indexOf(v)>=0};
var ui=s.ui==="ar"?"ar":L;
var mode=ok(s.mode,["ar","fr","en","ar-fr","ar-en"])?s.mode:d.mode;
if(mode==="ar-"+O)mode="ar-"+L;else if(mode===O)mode=L;
var theme=ok(s.theme,["dark","light"])?s.theme:d.theme;
var font=ok(s.font,[0,1,2,3,4])?s.font:d.font;
r.dataset.ui=ui; r.dataset.mode=mode; r.dataset.theme=theme; r.dataset.font=String(font);
r.dataset.tashkil=s.tashkil===false?"off":"on";
r.lang=ui; r.dir=ui==="ar"?"rtl":"ltr";
}catch(e){}})();`;
}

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
