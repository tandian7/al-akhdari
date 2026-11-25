import type { Metadata } from "next";

export const metadata: Metadata = { title: "À propos — About" };

export default function About() {
  return (
    <article className="prose">
      <div className="t t-fr" lang="fr">
        <h1>À propos</h1>
        <h2>Le livre</h2>
        <p>
          Le <em>Matn al-Akhdari</em> est un court traité de fiqh malikite consacré aux actes
          d'adoration : la purification, la prière et l'oubli dans la prière. Il a été écrit par
          Abū Zayd ʿAbd al-Raḥmān al-Akhḍarī, savant algérien mort en 983 de l'hégire. C'est l'un des
          premiers textes étudiés dans l'enseignement traditionnel malikite.
        </p>
        <h2>Le texte arabe</h2>
        <p>
          Le texte suit l'édition de la librairie Muḥammad ʿAlī Ṣubayḥ (Le Caire), dans sa version
          numérique d'al-Maktaba al-Shāmila / Turath (livre n° 9548). Il a été relu et corrigé à
          partir de l'édition de la Mahdara. Les principales corrections sont :
        </p>
        <ul>
          <li>
            la phrase sur le passage de l'eau entre les doigts, incomplète dans la version numérique :
            « وَيَجِبُ تَخْلِيلُ أَصَابِعِ الْيَدَيْنِ، وَيُسْتَحَبُّ فِي أَصَابِعِ الرِّجْلَيْنِ » ;
          </li>
          <li>le fāʾ manquant dans « فَالْأَفْضَلُ لَكُمْ » (chapitre sur l'oubli) ;</li>
          <li>une trentaine de fautes de vocalisation (tashkīl) ;</li>
          <li>les coupures de lignes héritées des pages de l'édition imprimée.</li>
        </ul>
        <p>
          Le découpage en sections et leurs titres ont été ajoutés pour faciliter la lecture ; ils ne
          font pas partie du texte original.
        </p>
        <h2>Les traductions</h2>
        <p>
          Les traductions française et anglaise sont des traductions nouvelles, faites pour ce site.
          Elles cherchent à rester proches du texte arabe ; les ajouts nécessaires à la compréhension
          sont entre crochets. Elles n'ont pas encore été relues par un enseignant qualifié en fiqh
          malikite : en cas de doute sur une règle, référez-vous au texte arabe et à un savant.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h1>About</h1>
        <h2>The book</h2>
        <p>
          The <em>Matn al-Akhdari</em> is a short treatise of Maliki fiqh on acts of worship:
          purification, prayer and forgetfulness in prayer. It was written by Abū Zayd ʿAbd al-Raḥmān
          al-Akhḍarī, an Algerian scholar who died in 983 AH. It is one of the first texts studied in
          traditional Maliki teaching.
        </p>
        <h2>The Arabic text</h2>
        <p>
          The text follows the edition of the Muḥammad ʿAlī Ṣubayḥ bookshop (Cairo), in its digital
          version from al-Maktaba al-Shāmila / Turath (book no. 9548). It was proofread and corrected
          against the Mahdara edition. The main corrections are:
        </p>
        <ul>
          <li>
            the sentence on passing water between the fingers, incomplete in the digital version:
            “وَيَجِبُ تَخْلِيلُ أَصَابِعِ الْيَدَيْنِ، وَيُسْتَحَبُّ فِي أَصَابِعِ الرِّجْلَيْنِ”;
          </li>
          <li>the missing fāʾ in “فَالْأَفْضَلُ لَكُمْ” (chapter on forgetfulness);</li>
          <li>about thirty vowelling (tashkīl) errors;</li>
          <li>line breaks inherited from the pages of the printed edition.</li>
        </ul>
        <p>
          The division into sections and their titles were added to make reading easier; they are not
          part of the original text.
        </p>
        <h2>The translations</h2>
        <p>
          The French and English translations are new, made for this site. They try to stay close to
          the Arabic; additions needed for understanding are in square brackets. They have not yet been
          reviewed by a teacher qualified in Maliki fiqh: if in doubt about a ruling, refer to the
          Arabic text and to a scholar.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h1>عن المشروع</h1>
        <h2>الكتاب</h2>
        <p>
          متن الأخضري متن مختصر في فقه العبادات على مذهب الإمام مالك: الطهارة والصلاة والسهو. ألّفه
          أبو زيد عبد الرحمن الأخضري الجزائري المتوفى سنة ٩٨٣ هـ، وهو من أوائل المتون التي تُدرَّس
          في التعليم المالكي التقليدي.
        </p>
        <h2>النص العربي</h2>
        <p>
          يعتمد النص على طبعة مكتبة محمد علي صبيح بالقاهرة، في نسختها الإلكترونية من المكتبة
          الشاملة / تراث (الكتاب رقم ٩٥٤٨)، وقد رُوجع وصُحّح على طبعة المحضرة. ومن أهم التصحيحات:
        </p>
        <ul>
          <li>
            عبارة تخليل الأصابع الناقصة في النسخة الإلكترونية: «وَيَجِبُ تَخْلِيلُ أَصَابِعِ
            الْيَدَيْنِ، وَيُسْتَحَبُّ فِي أَصَابِعِ الرِّجْلَيْنِ»؛
          </li>
          <li>الفاء الساقطة في «فَالْأَفْضَلُ لَكُمْ» في باب السهو؛</li>
          <li>نحو ثلاثين خطأً في الضبط بالشكل؛</li>
          <li>انقطاع الأسطر الموروث من صفحات الطبعة الورقية.</li>
        </ul>
        <p>تقسيم الفصول إلى أقسام وعناوينها مضاف لتيسير القراءة، وليس من أصل المتن.</p>
        <h2>الترجمات</h2>
        <p>
          الترجمتان الفرنسية والإنجليزية ترجمتان جديدتان أُعدّتا لهذا الموقع، وقد رُوعي فيهما القرب
          من النص العربي، وما أضيف للبيان وُضع بين معقوفين. ولم تُراجَعا بعدُ من قِبل أهل الاختصاص
          في الفقه المالكي، فعند الشك في حكم يُرجَع إلى النص العربي وإلى أهل العلم.
        </p>
      </div>
    </article>
  );
}
