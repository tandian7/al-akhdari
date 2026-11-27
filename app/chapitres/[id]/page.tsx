import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { chapters, getChapter, getNeighbours, paragraphOffset } from "@/lib/book";
import { chapterJsonLd, chapterPath, chapterSeo, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Reader } from "@/components/Reader";
import { L, T } from "@/components/T";
import { AdSlot } from "@/components/AdSlot";
import { AD_SLOTS } from "@/lib/ads";

export function generateStaticParams() {
  return chapters.map((c) => ({ id: c.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const c = getChapter(id);
  if (!c) return {};
  const seo = chapterSeo[c.id] ?? { title: c.title.fr, description: c.title.fr };
  return pageMetadata({ ...seo, path: chapterPath(c), type: "article" });
}

export default async function ChapterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const chapter = getChapter(id);
  if (!chapter) notFound();
  const { prev, next } = getNeighbours(id);

  return (
    <div className="chapter">
      <JsonLd data={chapterJsonLd(chapter)} />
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
          <span className="chapter-title-tr">
            <span className="tr-fr" lang="fr">
              {chapter.title.fr}
            </span>
            <span className="tr-en" lang="en">
              {chapter.title.en}
            </span>
          </span>
        </h1>
      </header>

      <Reader chapter={chapter} offset={paragraphOffset(id)} />

      <AdSlot key={chapter.id} slot={AD_SLOTS.chapter} />

      <nav className="chapter-nav" aria-label="Chapitres">
        {prev ? (
          <Link href={`/chapitres/${prev.id}/`} className="chapter-nav-link prev">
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
          <Link href={`/chapitres/${next.id}/`} className="chapter-nav-link next">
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
