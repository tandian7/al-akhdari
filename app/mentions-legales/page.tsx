import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mentions légales — Legal notice" };

const REPO = "https://github.com/lansanacisse/al-akhdari";

export default function LegalNotice() {
  return (
    <article className="prose">
      <div className="t t-fr" lang="fr">
        <h1>Mentions légales</h1>
        <h2>Éditeur</h2>
        <p>
          Ce site est édité à titre personnel et non commercial par lansanacisse. Contact : via le
          dépôt du projet, <a href={`${REPO}/issues`}>github.com/lansanacisse/al-akhdari</a>.
        </p>
        <h2>Hébergement</h2>
        <p>
          GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107,
          États-Unis.
        </p>
        <h2>Contenu</h2>
        <p>
          Le texte arabe du Matn al-Akhdari appartient au domaine public. Les traductions et le code
          du site sont publiés dans le dépôt du projet.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h1>Legal notice</h1>
        <h2>Publisher</h2>
        <p>
          This site is published privately and non-commercially by lansanacisse. Contact: through the
          project repository, <a href={`${REPO}/issues`}>github.com/lansanacisse/al-akhdari</a>.
        </p>
        <h2>Hosting</h2>
        <p>GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.</p>
        <h2>Content</h2>
        <p>
          The Arabic text of the Matn al-Akhdari is in the public domain. The translations and the
          site's code are published in the project repository.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h1>الإشعارات القانونية</h1>
        <h2>الناشر</h2>
        <p>
          يُنشر هذا الموقع بصفة شخصية وغير تجارية من قِبل lansanacisse. للتواصل: عبر مستودع المشروع{" "}
          <a href={`${REPO}/issues`}>github.com/lansanacisse/al-akhdari</a>.
        </p>
        <h2>الاستضافة</h2>
        <p>
          GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107،
          الولايات المتحدة.
        </p>
        <h2>المحتوى</h2>
        <p>نص متن الأخضري من الملك العام، والترجمات وشيفرة الموقع منشورة في مستودع المشروع.</p>
      </div>
    </article>
  );
}
