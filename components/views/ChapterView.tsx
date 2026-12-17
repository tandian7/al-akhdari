import Link from "next/link";
import { notFound } from "next/navigation";
import { getChapter, getNeighbours, paragraphOffset } from "@/lib/book";
import { chapterJsonLd } from "@/lib/seo";
import { paths } from "@/lib/routes";
import { trInfo, type Tr } from "@/lib/translations";
import { bookParagraphs, chapterTitle, sectionTitle } from "@/lib/trText";
import { JsonLd } from "@/components/JsonLd";
import { Reader } from "@/components/Reader";
import { L, T } from "@/components/T";
import { chapterLeads } from "@/lib/chapterLeads";

export function ChapterView({ id, tr }: { id: string; tr: Tr }) {
  const chapter = getChapter(id);
  if (!chapter) notFound();
  const info = trInfo(tr);
  const { prev, next } = getNeighbours(id);
  const lead = tr === "fr" || tr === "en" ? chapterLeads[chapter.id]?.[tr] : undefined;
  const offset = paragraphOffset(id);
  const count = chapter.sections.reduce((n, s) => n + s.paragraphs.length, 0);
  const title = chapterTitle(tr, chapter);

  return (
    <div className="chapter">
      <JsonLd data={chapterJsonLd(chapter, tr)} />
      <header className="chapter-head">
        {chapter.number > 0 && (
          <p className="chapter-kicker">
            <T k="chapter" /> {chapter.number}
          </p>
        )}
        <h1>
          <span className="chapter-title-ar" lang="ar" dir="rtl">
            {chapter.title.ar}
          </span>
          {title && (
            <span className="chapter-title-tr" lang={info.hreflang} dir={info.dir}>
              {title}
            </span>
          )}
        </h1>
        {lead && (
          <p className="chapter-lead" lang={tr}>
            {lead}
          </p>
        )}
      </header>

      <Reader
        chapter={{
          sections: chapter.sections.map((s) => ({
            id: s.id,
            title: s.title,
            paragraphs: s.paragraphs.map((p) => ({ ar: p.ar })),
          })),
        }}
        offset={offset}
        tr={{
          lang: info.hreflang,
          dir: info.dir,
          paragraphs: bookParagraphs(tr).slice(offset, offset + count),
          sectionTitles: chapter.sections.map((s) => sectionTitle(tr, s)),
        }}
      />

      <nav className="chapter-nav" aria-label={tr === "en" ? "Chapters" : tr === "fr" ? "Chapitres" : "الفصول"}>
        {prev ? (
          <Link href={paths.chapter(tr, prev.id)} className="chapter-nav-link prev">
            <span className="chapter-nav-dir">
              <T k="previous" />
            </span>
            <span className="chapter-nav-title">
              <L text={prev.title} />
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={paths.chapter(tr, next.id)} className="chapter-nav-link next">
            <span className="chapter-nav-dir">
              <T k="next" />
            </span>
            <span className="chapter-nav-title">
              <L text={next.title} />
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
