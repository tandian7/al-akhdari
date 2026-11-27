import type { Metadata } from "next";
import Link from "next/link";
import { bookInfo, chapters } from "@/lib/book";
import { homeJsonLd, pageMetadata, pageSeo } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { L, T } from "@/components/T";
import { AdSlot } from "@/components/AdSlot";
import { HomeIntro } from "@/components/HomeIntro";
import { AD_SLOTS } from "@/lib/ads";

export const metadata: Metadata = pageMetadata({
  ...pageSeo.home,
  path: "/",
  type: "book",
  absoluteTitle: true,
});

const toArabicDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

export default function Home() {
  return (
    <div className="home">
      <JsonLd data={homeJsonLd()} />
      <section className="hero">
        <p className="hero-basmala" lang="ar" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <h1 className="hero-title">
          <span className="hero-title-ar" lang="ar" dir="rtl">
            {bookInfo.title.ar}
          </span>
          <span className="hero-title-tr">
            <L text={bookInfo.title} />
          </span>
        </h1>
        <p className="hero-author">
          <L text={bookInfo.author} />
        </p>
        <p className="hero-tagline">
          <T k="tagline" />
        </p>
        <Link href={`/chapitres/${chapters[0].id}/`} className="btn-primary">
          <T k="startReading" />
        </Link>
      </section>

      <section id="sommaire" className="toc" aria-labelledby="toc-title">
        <h2 id="toc-title">
          <T k="contents" />
        </h2>
        <ol className="toc-list">
          {chapters.map((c) => {
            const count = c.sections.reduce((a, s) => a + s.paragraphs.length, 0);
            return (
              <li key={c.id}>
                <Link href={`/chapitres/${c.id}/`} className="toc-card">
                  <span className="toc-num" aria-hidden="true">
                    {toArabicDigits(c.number)}
                  </span>
                  <span className="toc-text">
                    <span className="toc-ar" lang="ar" dir="rtl">
                      {c.title.ar}
                    </span>
                    <span className="toc-tr">
                      <L text={c.title} />
                    </span>
                  </span>
                  <span className="toc-meta">
                    {count} <T k="paragraphsCount" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <HomeIntro />

      <AdSlot slot={AD_SLOTS.home} />
    </div>
  );
}
