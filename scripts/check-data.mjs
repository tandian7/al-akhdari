// Checks the book data: every chapter/section/paragraph has the three languages,
// ids are unique, and no text field is empty. Run with `npm run check:data`.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = new URL("../data/chapters/", import.meta.url).pathname;
const LANGS = ["ar", "fr", "en"];
const errors = [];
const chapterIds = new Set();
let paragraphs = 0;

const checkLocalized = (obj, where) => {
  for (const l of LANGS) {
    if (typeof obj?.[l] !== "string" || !obj[l].trim()) errors.push(`${where}: missing "${l}"`);
  }
};

for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  const c = JSON.parse(readFileSync(join(dir, file), "utf8"));
  if (chapterIds.has(c.id)) errors.push(`${file}: duplicate chapter id "${c.id}"`);
  chapterIds.add(c.id);
  checkLocalized(c.title, `${file} title`);
  const sectionIds = new Set();
  for (const s of c.sections) {
    if (sectionIds.has(s.id)) errors.push(`${file}: duplicate section id "${s.id}"`);
    sectionIds.add(s.id);
    checkLocalized(s.title, `${file} › ${s.id} title`);
    s.paragraphs.forEach((p, i) => {
      paragraphs++;
      checkLocalized(p, `${file} › ${s.id} › ¶${i + 1}`);
      if (/[؀-ۿ]/.test(p.fr) || /[؀-ۿ]/.test(p.en)) {
        errors.push(`${file} › ${s.id} › ¶${i + 1}: Arabic script inside a translation`);
      }
    });
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK — ${chapterIds.size} chapters, ${paragraphs} paragraphs, 3 languages each.`);
