import type { Metadata } from "next";
import { L } from "@/components/T";
import { pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...pageSeo.legal, path: "/mentions-legales/" });

const REPO = "https://github.com/lansanacisse/al-akhdari";

export default function LegalNotice() {
  return (
    <article className="prose">
      <h1>
        <L text={{ fr: "Mentions légales", en: "Legal notice", ar: "الإشعارات القانونية" }} />
      </h1>

      <div className="t t-fr" lang="fr">
        <h2>Éditeur</h2>
        <p>
          Ce site est un projet non commercial, édité par lansanacisse au service de la communauté. Contact : via le
          dépôt du projet, <a href={`${REPO}/issues`}>github.com/lansanacisse/al-akhdari</a>.
        </p>
        <h2>Hébergement</h2>
        <p>
          Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.
        </p>
        <h2>Contenu</h2>
        <p>
          Le texte arabe du Matn al-Akhdari appartient au domaine public. Les traductions et le code
          du site sont publiés dans le dépôt du projet.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h2>Publisher</h2>
        <p>
          This site is a non-commercial project, published by lansanacisse for the benefit of the community. Contact: through the
          project repository, <a href={`${REPO}/issues`}>github.com/lansanacisse/al-akhdari</a>.
        </p>
        <h2>Hosting</h2>
        <p>Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA.</p>
        <h2>Content</h2>
        <p>
          The Arabic text of the Matn al-Akhdari is in the public domain. The translations and the
          site's code are published in the project repository.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h2>الناشر</h2>
        <p>
          هذا الموقع مشروع غير تجاري، ينشره lansanacisse خدمةً للمجتمع. للتواصل: عبر مستودع المشروع{" "}
          <a href={`${REPO}/issues`}>github.com/lansanacisse/al-akhdari</a>.
        </p>
        <h2>الاستضافة</h2>
        <p>
          Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107، الولايات المتحدة.
        </p>
        <h2>المحتوى</h2>
        <p>نص متن الأخضري من الملك العام، والترجمات وشيفرة الموقع منشورة في مستودع المشروع.</p>
      </div>
    </article>
  );
}
