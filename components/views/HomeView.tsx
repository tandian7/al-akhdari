import Link from "next/link";
import { bookInfo, chapters } from "@/lib/book";
import { homeJsonLd } from "@/lib/seo";
import { paths, type PageLang } from "@/lib/routes";
import { JsonLd } from "@/components/JsonLd";
import { L, T } from "@/components/T";
import { AdSlot } from "@/components/AdSlot";
import { HomeIntro } from "@/components/HomeIntro";
import { AD_SLOTS } from "@/lib/ads";

const toArabicDigits = (n: number) =>
  String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

export function HomeView({ lang }: { lang: PageLang }) {
  return (
    <div className="home">
      <JsonLd data={homeJsonLd(lang)} />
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
        <div className="hero-actions">
          <Link href={paths.chapter(lang, chapters[0].id)} className="btn-primary">
            <T k="startReading" />
          </Link>
          {/* PDF in the page's language: Arabic + French on /, Arabic + English on /en/. */}
          <a
            href={`/pdf/matn-al-akhdari-ar-${lang}.pdf`}
            download
            type="application/pdf"
            hrefLang={lang}
            className="btn-secondary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            <T k="downloadPdf" />
          </a>
        </div>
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
                <Link href={paths.chapter(lang, c.id)} className="toc-card">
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
