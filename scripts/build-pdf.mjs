// Builds the downloadable PDFs of the book from data/chapters/*.json:
//   public/pdf/matn-al-akhdari-ar-fr.pdf  (Arabic + French)
//   public/pdf/matn-al-akhdari-ar-en.pdf  (Arabic + English)
// Run with `npm run pdf` after changing the text, then commit the two PDFs.
//
// Translations under review live in data/translations/<lang>.json (one text per
// paragraph, in book order) and are not shown on the site. Each one listed in
// `review` below builds public/pdf/matn-al-akhdari-ar-<lang>.pdf, a review copy.
// PDF_LANGS=ff (comma-separated) builds only the listed languages.
//
// Needs Google Chrome or Chromium (set CHROME_PATH if it is not found) and the
// Amiri / Inter Tight fonts: by default those of node_modules/@fontsource
// (installed with `npm install`); FONT_DIR can point instead to a folder with
// Amiri-Regular.ttf, Amiri-Bold.ttf and InterTight[wght].ttf.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = new URL("..", import.meta.url).pathname;
const chapters = readdirSync(join(root, "data/chapters"))
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => JSON.parse(readFileSync(join(root, "data/chapters", f), "utf8")));

// Translations under review, keyed by language code.
const paragraphCount = chapters.reduce((n, c) => n + c.sections.reduce((m, s) => m + s.paragraphs.length, 0), 0);
const review = {};
for (const lang of ["ff"]) {
  const file = join(root, `data/translations/${lang}.json`);
  if (!existsSync(file)) continue;
  const list = JSON.parse(readFileSync(file, "utf8"));
  if (list.length !== paragraphCount) throw new Error(`${lang}.json has ${list.length} paragraphs, expected ${paragraphCount}.`);
  review[lang] = list;
}
// Chapter titles of a review translation (data/translations/<lang>-titres.json, keyed by chapter id).
const reviewTitles = {};
for (const lang of Object.keys(review)) {
  const file = join(root, `data/translations/${lang}-titres.json`);
  reviewTitles[lang] = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}
const adlamDigits = (s) => String(s).replace(/\d/g, (d) => String.fromCodePoint(0x1e950 + Number(d)));

const today = new Date();
const stamp = { fr: today.toLocaleDateString("fr-FR"), en: today.toLocaleDateString("en-GB") };

const text = {
  fr: {
    title: "Le Matn d'al-Akhdari sur les actes d'adoration selon l'école de l'imam Mālik",
    author: "Abū Zayd ʿAbd al-Raḥmān ibn Muḥammad al-Ṣaghīr al-Akhḍarī (m. 983 H)",
    edition: "Texte arabe vocalisé avec traduction française",
    version: `Version du ${stamp.fr}`,
    online: "Lecture en ligne et dernière version :",
    note: "La traduction est en cours de relecture et peut encore être corrigée.",
    contents: "Sommaire",
    chapter: "Chapitre",
    header: "Matn al-Akhdari · arabe et français",
  },
  en: {
    title: "The Matn of al-Akhdari on Worship according to the School of Imam Mālik",
    author: "Abū Zayd ʿAbd al-Raḥmān ibn Muḥammad al-Ṣaghīr al-Akhḍarī (d. 983 AH)",
    edition: "Vowelled Arabic text with English translation",
    version: `Version of ${stamp.en}`,
    online: "Read online and get the latest version:",
    note: "The translation is being reviewed and may still be corrected.",
    contents: "Contents",
    chapter: "Chapter",
    header: "Matn al-Akhdari · Arabic and English",
  },
  // Pular in the Adlam script, written right to left. Nothing in French or English:
  // only Arabic and Adlam, with Adlam digits. The credits are those of the translator's title page.
  ff: {
    title: "𞤂𞤢𞤿𞤣𞤢𞤪𞥅𞤭𞤴𞤵 𞤫 𞤨𞤵𞤤𞤢𞤪",
    author: "أبو زيد عبد الرحمن بن محمد الصغير الأخضري (ت ٩٨٣ هـ)",
    credits: [
      "𞤑𞤮 𞤬𞤭𞤪𞤼𞤭 𞤲𞤣𞥅𞤫 𞤯𞤮 𞤣𞤫𞤬𞤼𞤫𞤪𞥅𞤫 𞤫 𞤯𞤫𞤲𞤺𞤢𞤤 𞤆𞤵𞤤𞤢𞤪 𞤳𞤮",
      "𞤕𞤫𞤪𞤲𞤮 𞤧𞥄𞤢𞤣𞤵 𞤦𞥄𞤢𞤪𞤭 𞤺𞤫𞤯𞤢𞤤𞤶𞤮 𞤢𞤤𞤬𞥄𞤢 𞤵𞤥𞤢𞤪𞤵",
      "𞤪𞤢𞤬𞤭𞤴𞤵 𞤫 𞤶𞤢𞤥𞤢𞤩𞥅𞤫 𞤲𞤫𞤲𞥅𞤫 𞤺𞤢𞤤𞥅𞤫 𞤳𞤮 𞤥𞤭 𞤶𞤭𞤦𞤭𞤲𞤢𞤲𞤣𞥅𞤫",
      "𞤘𞤭𞤲𞥅𞤫 𞤳𞤵𞤥𞤭 𞤥𞤢𞤥𞤵𞤲 𞤷𞤢𞤲𞤺𞤭𞤤.",
      "𞤸𞤭𞤼𞤢𞤲𞤣𞥅𞤫 𞥒𞥐𞥒𞥖 𞤘𞤢𞤦𞤮𞤲",
      "𞤳𞤮 𞤧𞤢𞤼𞤭 𞤲𞤣𞥅𞤫 𞤳𞤮 𞤕𞤫𞤪𞤲𞤮 𞤢𞤴𞤧𞤢 𞤧𞤮",
    ],
    version: `نسخة للمراجعة · ${adlamDigits(stamp.fr)}`,
    contents: "الفهرس",
    header: "متن الأخضري",
    pageDigits: "adlam",
    tag: "ff-Adlm",
    rtl: true,
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const arDigits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

function fontCss() {
  const dir = process.env.FONT_DIR;
  if (dir) {
    const url = (f) => pathToFileURL(join(dir, f)).href;
    return `<style>
@font-face{font-family:Amiri;font-weight:400;src:url("${url("Amiri-Regular.ttf")}")}
@font-face{font-family:Amiri;font-weight:700;src:url("${url("Amiri-Bold.ttf")}")}
@font-face{font-family:"Inter Tight";font-weight:100 900;src:url("${url("InterTight[wght].ttf")}")}
@font-face{font-family:"Noto Sans Adlam";font-weight:400;src:url("${url("NotoSansAdlam-Regular.ttf")}")}
</style>`;
  }
  const css = ["amiri/400.css", "amiri/700.css", "inter-tight/400.css", "inter-tight/500.css", "inter-tight/600.css",
    ...(review.ff ? ["noto-sans-adlam/400.css"] : [])]
    .map((f) => join(root, "node_modules/@fontsource", f));
  const missing = css.filter((f) => !existsSync(f));
  if (missing.length) throw new Error(`Fonts not found (${missing[0]}). Run npm install or set FONT_DIR.`);
  return css.map((f) => `<link rel="stylesheet" href="${pathToFileURL(f).href}">`).join("\n");
}

function html(lang) {
  const t = text[lang];
  // Text of paragraph n (1-based) and of titles in this language; titles are not translated yet for review languages.
  const para = (p, n) => (review[lang] ? review[lang][n - 1] : p[lang]);
  const title = (o) => (review[lang] ? "" : o[lang] ?? "");
  const chapterTitle = (c) => (review[lang] ? reviewTitles[lang][c.id] ?? "" : c.title[lang] ?? "");
  const tr = t.tag ? ` lang="${t.tag}"${t.rtl ? ' dir="rtl"' : ""}` : "";
  let n = 0;
  const body = chapters
    .map((c) => {
      const sections = c.sections
        .map((s) => {
          const rows = s.paragraphs
            .map((p) => {
              n += 1;
              return `<div class="row"><p class="tr"${tr}>${esc(para(p, n))}</p><span class="num">${arDigits(n)}</span><p class="ar" lang="ar" dir="rtl">${esc(p.ar)}</p></div>`;
            })
            .join("");
          const st = title(s.title);
          return `<section><h3>${st ? `<span${tr}>${esc(st)}</span>` : "<span></span>"}<span lang="ar" dir="rtl">${esc(s.title.ar)}</span></h3>${rows}</section>`;
        })
        .join("");
      const kicker = c.number > 0 && t.chapter ? `<p class="kicker">${t.chapter} ${c.number}</p>` : "";
      const ct = chapterTitle(c);
      return `<article class="chapter" id="ch-${c.id}">${kicker}<h2><span class="h-ar" lang="ar" dir="rtl">${esc(c.title.ar)}</span>${ct ? `<span class="h-tr"${tr}>${esc(ct)}</span>` : ""}</h2>${sections}</article>`;
    })
    .join("");
  const toc = chapters
    .map((c) => `<li><a href="#ch-${c.id}"><span${tr}>${review[lang] ? esc(chapterTitle(c)) : `${c.number > 0 ? `${c.number}. ` : ""}${esc(chapterTitle(c))}`}</span><span lang="ar" dir="rtl">${esc(c.title.ar)}</span></a></li>`)
    .join("");

  return `<!doctype html><html lang="${t.tag ?? lang}"><head><meta charset="utf-8"><title>${t.pageDigits ? "متن الأخضري" : "Matn al-Akhdari"}</title>
${fontCss()}
<style>
@counter-style adlam { system: numeric; symbols: "𞥐" "𞥑" "𞥒" "𞥓" "𞥔" "𞥕" "𞥖" "𞥗" "𞥘" "𞥙"; }
@page { size: A4; margin: 18mm 16mm 18mm;
  @top-left { content: "${t.header}"; font: ${t.pageDigits ? '9pt Amiri' : '8pt "Inter Tight"'}; color: #727070; }
  @bottom-left { content: "al-akhdari.org"; font: 600 8pt "Inter Tight"; color: #0a0a0a; }
  @bottom-center { content: "${t.version}"; font: ${t.pageDigits ? '8pt Amiri, "Noto Sans Adlam"' : '8pt "Inter Tight"'}; color: #727070; }
  @bottom-right { content: counter(page${t.pageDigits ? `, ${t.pageDigits}` : ""}); font: 8pt ${t.pageDigits ? '"Noto Sans Adlam"' : '"Inter Tight"'}; color: #727070; } }
@page :first { @top-left { content: none; } }
* { box-sizing: border-box; }
body { margin: 0; color: #0a0a0a; font: 10pt/1.5 "Inter Tight", sans-serif; letter-spacing: -0.01em; }
[lang="ar"] { font-family: Amiri, serif; letter-spacing: 0; }
[lang="ff-Adlm"] { font-family: "Noto Sans Adlam", sans-serif; letter-spacing: 0; }
.tr[lang="ff-Adlm"] { font-size: 11pt; line-height: 1.7; text-align: right; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; text-align: center; break-after: page; }
.cover .basmala { font-size: 16pt; color: #727070; margin: 0 0 10mm; }
.cover h1 { margin: 0; display: grid; gap: 6mm; font-weight: 400; }
.cover h1 .h-ar { font-size: 34pt; font-weight: 700; line-height: 1.4; }
.cover h1 .h-tr { font-size: 15pt; font-weight: 500; letter-spacing: -0.03em; }
.cover .author { color: #727070; margin: 6mm 0 2mm; }
.cover .edition { margin: 0; }
.cover .credits p { margin: 0; font-size: 11pt; line-height: 1.8; }
.cover .author[lang="ar"] { font-size: 14pt; }
.toc h2[lang="ar"] { font-family: Amiri, serif; text-align: right; letter-spacing: 0; }
.toc li a [lang="ff-Adlm"] { font-size: 10.5pt; }
.chapter h2 .h-tr[lang="ff-Adlm"] { font-size: 13pt; color: #0a0a0a; }
h3 [lang="ff-Adlm"] { font-weight: 400; }
.cover .meta { margin-top: 18mm; font-size: 9pt; color: #727070; }
.cover .meta strong { color: #0a0a0a; }
.toc { break-after: page; }
.toc h2 { font-size: 20pt; font-weight: 600; letter-spacing: -0.03em; margin: 0 0 6mm; }
.toc ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 2.5mm; }
.toc li a { color: inherit; text-decoration: none; display: flex; justify-content: space-between; align-items: baseline; background: #f5f4f2; border-radius: 3mm; padding: 2.5mm 4mm; }
.toc li a [lang="ar"] { font-size: 13pt; }
.chapter { break-before: page; }
.toc + .chapter { break-before: auto; }
.kicker { text-align: center; margin: 0 0 2mm; }
.kicker { display: table; margin: 0 auto 2mm; background: #f5f4f2; border-radius: 99px; padding: 0.5mm 4mm; font-size: 8.5pt; font-weight: 500; }
.chapter h2 { margin: 0 0 7mm; display: grid; gap: 1mm; text-align: center; font-weight: 400; }
.chapter h2 .h-ar { font-size: 24pt; font-weight: 700; line-height: 1.35; }
.chapter h2 .h-tr { font-size: 11pt; font-weight: 500; color: #727070; }
h3 { display: flex; justify-content: space-between; align-items: baseline; gap: 6mm; background: #f5f4f2; border-radius: 2mm;
  padding: 1.5mm 3.5mm; margin: 5mm 0 3mm; font-size: 9.5pt; font-weight: 600; break-after: avoid; }
h3 [lang="ar"] { font-size: 12.5pt; font-weight: 700; }
.row { display: grid; grid-template-columns: 1fr 7mm 1.08fr; gap: 0 3mm; align-items: start; margin: 0 0 3.2mm; break-inside: avoid; }
.row p { margin: 0; }
.tr { font-size: 9.5pt; line-height: 1.5; }
.num { font-family: Amiri, serif; font-size: 10pt; color: #727070; text-align: center; padding-top: 0.6mm; }
.ar { font-size: 14pt; line-height: 1.75; }
</style></head><body>
<section class="cover">
  <p class="basmala" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
  <h1><span class="h-ar" lang="ar" dir="rtl">متن الأخضري في العبادات على مذهب الإمام مالك</span><span class="h-tr"${tr}>${t.title}</span></h1>
${t.credits
  ? `<p class="author" lang="ar" dir="rtl">${t.author}</p>
  <div class="credits"${tr}>${t.credits.map((l) => `<p>${l}</p>`).join("")}</div>
  <div class="meta"><p><strong>al-akhdari.org</strong></p><p lang="ar" dir="rtl">${t.version}</p></div>`
  : `<p class="author">${t.author}</p>
  <p class="edition">${t.edition}</p>
  <div class="meta"><p>${t.online} <strong>al-akhdari.org</strong></p><p>${t.version} · ${t.note}</p></div>`}
</section>
<section class="toc"><h2${t.pageDigits ? ' lang="ar" dir="rtl"' : ""}>${t.contents}</h2><ol>${toc}</ol></section>
${body}
</body></html>`;
}

function chrome() {
  const candidates = [process.env.CHROME_PATH, "google-chrome", "chromium", "chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean);
  for (const c of candidates) {
    try {
      execFileSync(c, ["--version"], { stdio: "ignore" });
      return c;
    } catch {}
  }
  throw new Error("Chrome not found: set CHROME_PATH.");
}

const bin = chrome();
const tmp = mkdtempSync(join(tmpdir(), "akhdari-pdf-"));
const outDir = join(root, "public/pdf");
mkdirSync(outDir, { recursive: true });
try {
  const langs = (process.env.PDF_LANGS || ["fr", "en", ...Object.keys(review)].join(",")).split(",");
  for (const lang of langs) {
    if (!text[lang] || (!["fr", "en"].includes(lang) && !review[lang])) throw new Error(`Unknown or missing language: ${lang}`);
    const src = join(tmp, `${lang}.html`);
    const out = join(outDir, `matn-al-akhdari-ar-${lang}.pdf`);
    writeFileSync(src, html(lang));
    execFileSync(bin, ["--headless", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files",
      "--no-pdf-header-footer", "--generate-pdf-document-outline", "--virtual-time-budget=10000", `--print-to-pdf=${out}`, pathToFileURL(src).href],
      { stdio: "ignore" });
    console.log(`✓ ${out}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
