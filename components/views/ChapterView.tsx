import Link from "next/link";
import { notFound } from "next/navigation";
import { getChapter, getNeighbours, paragraphOffset } from "@/lib/book";
import { chapterJsonLd } from "@/lib/seo";
import { paths, type PageLang } from "@/lib/routes";
import { JsonLd } from "@/components/JsonLd";
import { Reader } from "@/components/Reader";
import { L, T } from "@/components/T";
import { chapterLeads } from "@/lib/chapterLeads";

export function ChapterView({ id, lang }: { id: string; lang: PageLang }) {
  const chapter = getChapter(id);
  if (!chapter) notFound();
  const { prev, next } = getNeighbours(id);
  const lead = chapterLeads[chapter.id]?.[lang];

  return (
    <div className="chapter">
      <JsonLd data={chapterJsonLd(chapter, lang)} />
      <header className="chapter-head">
        {chapter.number > 0 && (
          <p className="chapter-kicker">
            <T k="chapter" lang={lang} /> {chapter.number}
          </p>
        )}
        <h1>
          <span className="chapter-title-ar" lang="ar" dir="rtl">
            {chapter.title.ar}
          </span>
          <span className="chapter-title-tr">
            <span className={`tr-${lang}`} lang={lang}>
              {chapter.title[lang]}
            </span>
          </span>
        </h1>
        {lead && (
          <p className="chapter-lead" lang={lang}>
            {lead}
          </p>
        )}
      </header>

      <Reader chapter={chapter} offset={paragraphOffset(id)} lang={lang} />


      <nav className="chapter-nav" aria-label={lang === "en" ? "Chapters" : "Chapitres"}>
        {prev ? (
          <Link href={paths.chapter(lang, prev.id)} className="chapter-nav-link prev">
            <span className="chapter-nav-dir">
              <T k="previous" lang={lang} />
            </span>
            <span className="chapter-nav-title">
              <L text={prev.title} lang={lang} />
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={paths.chapter(lang, next.id)} className="chapter-nav-link next">
            <span className="chapter-nav-dir">
              <T k="next" lang={lang} />
            </span>
            <span className="chapter-nav-title">
              <L text={next.title} lang={lang} />
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
