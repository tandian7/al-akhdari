import type { Lang } from "./book";
import { trInfo, type Tr } from "./translations";

export type Theme = "dark" | "light";

/**
 * Reader preferences, kept in the browser. The translation is not one of them: it is
 * given by the URL (one page per translation). The interface language is: by default
 * the one of the page's translation, until the reader picks one (uiSet).
 */
export interface Settings {
  ui: Lang;
  uiSet: boolean;
  font: number; // 0 = smallest … 4 = largest
  theme: Theme;
  tashkil: boolean;
}

export const STORAGE_KEY = "akhdari:settings";

export const defaultSettings: Settings = {
  ui: "fr",
  uiSet: false,
  font: 2,
  theme: "light",
  tashkil: true,
};

export const FONT_STEPS = 5;

const UI_LANGS: Lang[] = ["ar", "fr", "en"];

/** Keeps only known values from stored settings; anything else falls back to the default. */
export function sanitizeSettings(raw: unknown): Settings {
  const s = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    ui: UI_LANGS.includes(s.ui as Lang) ? (s.ui as Lang) : defaultSettings.ui,
    // Before uiSet existed, only the Arabic interface was kept from page to page.
    uiSet: s.uiSet === true || (s.uiSet === undefined && s.ui === "ar"),
    font:
      Number.isInteger(s.font) && (s.font as number) >= 0 && (s.font as number) < FONT_STEPS
        ? (s.font as number)
        : defaultSettings.font,
    theme: s.theme === "dark" || s.theme === "light" ? s.theme : defaultSettings.theme,
    tashkil: typeof s.tashkil === "boolean" ? s.tashkil : defaultSettings.tashkil,
  };
}

/** Default settings on a page of this translation. */
export function defaultSettingsFor(tr: Tr): Settings {
  return { ...defaultSettings, ui: trInfo(tr).ui };
}

/** Stored settings applied to a page: the interface language is the page's one unless chosen. */
export function settingsForPage(s: Settings, tr: Tr): Settings {
  return { ...s, ui: s.uiSet ? s.ui : trInfo(tr).ui };
}

/**
 * Runs before the page is painted (inlined in <head>), so stored preferences
 * apply without a flash of the default layout. Kept dependency-free on purpose.
 * Same rules as sanitizeSettings + settingsForPage.
 */
export function bootScript(tr: Tr): string {
  return `(function(){try{
var d=${JSON.stringify(defaultSettingsFor(tr))};
var s=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||"{}");
var r=document.documentElement;
var ok=function(v,l){return l.indexOf(v)>=0};
var set=s.uiSet===true||(s.uiSet===undefined&&s.ui==="ar");
var ui=set&&ok(s.ui,["ar","fr","en"])?s.ui:d.ui;
var theme=ok(s.theme,["dark","light"])?s.theme:d.theme;
var font=ok(s.font,[0,1,2,3,4])?s.font:d.font;
r.dataset.ui=ui; r.dataset.theme=theme; r.dataset.font=String(font);
r.dataset.tashkil=s.tashkil===false?"off":"on";
r.lang=ui; r.dir=ui==="ar"?"rtl":"ltr";
}catch(e){}})();`;
}

export function applySettings(s: Settings) {
  const r = document.documentElement;
  r.dataset.ui = s.ui;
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
