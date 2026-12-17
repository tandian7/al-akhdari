"use client";

import { useEffect, useState } from "react";
import type { Localized } from "@/lib/book";
import { stripTashkil } from "@/lib/settings";
import { useSettings } from "./SettingsProvider";
import { L, T } from "./T";

const arDigits = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

/** What the reader needs of a chapter: the Arabic text and the section titles (interface languages). */
export interface ReaderChapter {
  sections: { id: string; title: Localized; paragraphs: { ar: string }[] }[];
}

interface Props {
  chapter: ReaderChapter;
  offset: number; // paragraph numbering continues across the book
  /** The page's translation: its texts, one per paragraph of the chapter, and section titles. */
  tr: { lang: string; dir: "ltr" | "rtl"; paragraphs: string[]; sectionTitles: string[] };
}

export function Reader({ chapter, offset, tr }: Props) {
  const { settings } = useSettings();
  const [active, setActive] = useState(chapter.sections[0]?.id);
  const [copied, setCopied] = useState<string | null>(null);

  // Scrollspy: highlight the section currently in view.
  useEffect(() => {
    const els = chapter.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapter]);

  const copyLink = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      window.location.hash = id;
    }
  };

  const ar = (text: string) => (settings.tashkil ? text : stripTashkil(text));
  let n = offset;
  let k = 0; // index of the paragraph within the chapter

  return (
    <div className="reader">
      {chapter.sections.length > 1 && (
        <aside className="toc-side" aria-label="Sections">
          <p className="toc-side-title">
            <T k="sections" />
          </p>
          <ol>
            {chapter.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined}>
                  <L text={s.title} />
                </a>
              </li>
            ))}
          </ol>
        </aside>
      )}

      <div className="reader-body">
        {chapter.sections.length > 1 && (
          <details className="toc-mobile">
            <summary>
              <T k="sections" />
            </summary>
            <ol>
              {chapter.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
                  >
                    <L text={s.title} />
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}
        {chapter.sections.map((section, si) => (
          <section key={section.id} id={section.id} className="section">
            <h2 className="section-title">
              <span className="section-title-ar" lang="ar" dir="rtl">
                {ar(section.title.ar)}
              </span>
              {tr.sectionTitles[si] && (
                <span className="section-title-tr" lang={tr.lang} dir={tr.dir}>
                  {tr.sectionTitles[si]}
                </span>
              )}
            </h2>

            {section.paragraphs.map((p) => {
              n += 1;
              k += 1;
              const id = `p${n}`;
              return (
                <article key={id} id={id} className="para">
                  <button
                    type="button"
                    className="para-num"
                    onClick={() => copyLink(id)}
                    title={copied === id ? "✓" : undefined}
                    aria-label={`Copier le lien du paragraphe ${n}`}
                  >
                    {copied === id ? "✓" : arDigits(n)}
                  </button>
                  <p className="para-ar" lang="ar" dir="rtl">
                    {ar(p.ar)}
                  </p>
                  <p className="para-tr" lang={tr.lang} dir={tr.dir}>
                    {tr.paragraphs[k - 1]}
                  </p>
                </article>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}
