import type { Metadata } from "next";

export const metadata: Metadata = { title: "À propos — About" };

export default function About() {
  return (
    <article className="prose">
      <div className="t t-fr" lang="fr">
        <h1>À propos</h1>
        <p>
          Le <em>Matn al-Akhdari</em> est un court traité de fiqh malikite consacré aux actes
          d'adoration : la purification, la prière et l'oubli dans la prière. Il a été écrit par
          Abū Zayd ʿAbd al-Raḥmān al-Akhḍarī, savant algérien mort en 983 de l'hégire. C'est l'un des
          premiers textes étudiés dans l'enseignement traditionnel malikite.
        </p>
        <p>Le texte arabe suit l'édition de la Mahdara (al-Maḥḍara al-ʿĀlamiyya).</p>
      </div>

      <div className="t t-en" lang="en">
        <h1>About</h1>
        <p>
          The <em>Matn al-Akhdari</em> is a short treatise of Maliki fiqh on acts of worship:
          purification, prayer and forgetfulness in prayer. It was written by Abū Zayd ʿAbd al-Raḥmān
          al-Akhḍarī, an Algerian scholar who died in 983 AH. It is one of the first texts studied in
          traditional Maliki teaching.
        </p>
        <p>The Arabic text follows the Mahdara edition (al-Maḥḍara al-ʿĀlamiyya).</p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h1>عن الكتاب</h1>
        <p>
          متن الأخضري متن مختصر في فقه العبادات على مذهب الإمام مالك: الطهارة والصلاة والسهو. ألّفه
          أبو زيد عبد الرحمن الأخضري الجزائري المتوفى سنة ٩٨٣ هـ، وهو من أوائل المتون التي تُدرَّس
          في التعليم المالكي التقليدي.
        </p>
        <p>النص العربي على طبعة المحضرة العالمية.</p>
      </div>
    </article>
  );
}
