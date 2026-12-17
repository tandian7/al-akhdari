import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chapters, type Chapter, type Section } from "./book";
import { trInfo, type Tr } from "./translations";

/**
 * Texts of a translation, read at build time (server only). French and English are in the
 * chapters; the other translations in data/translations/<file>.json, one text per paragraph.
 */
const cache = new Map<string, unknown>();
function readJson<T>(name: string): T | undefined {
  if (!cache.has(name)) {
    const file = join(process.cwd(), "data/translations", `${name}.json`);
    cache.set(name, existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : undefined);
  }
  return cache.get(name) as T | undefined;
}

const total = chapters.reduce((n, c) => n + c.sections.reduce((m, s) => m + s.paragraphs.length, 0), 0);

/** Every paragraph of the book in this translation, in book order. */
export function bookParagraphs(tr: Tr): string[] {
  if (tr === "fr" || tr === "en") return chapters.flatMap((c) => c.sections.flatMap((s) => s.paragraphs.map((p) => p[tr])));
  const list = readJson<string[]>(trInfo(tr).file!);
  if (!list || list.length !== total) throw new Error(`Translation ${tr}: data/translations/${trInfo(tr).file}.json must hold ${total} paragraphs.`);
  return list;
}

/** Chapter title in this translation ("" when it has none: the Arabic title stands alone). */
export function chapterTitle(tr: Tr, c: Chapter): string {
  if (tr === "fr" || tr === "en") return c.title[tr];
  return readJson<Record<string, string>>(`${trInfo(tr).file}-titres`)?.[c.id] ?? "";
}

/** Section title in this translation ("" when it has none). */
export function sectionTitle(tr: Tr, s: Section): string {
  return tr === "fr" || tr === "en" ? s.title[tr] : "";
}
