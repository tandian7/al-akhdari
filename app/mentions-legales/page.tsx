import type { Metadata } from "next";
import { L } from "@/components/T";
import { pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...pageSeo.legal, path: "/mentions-legales/" });

export default function LegalNotice() {
  return (
    <article className="prose">
      <h1>
        <L text={{ fr: "Mentions légales", en: "Legal notice", ar: "الإشعارات القانونية" }} />
      </h1>

      <div className="t t-fr" lang="fr">
        <h2>Éditeur</h2>
        <p>
          Ce site est un projet non commercial, édité au service de la communauté par une personne
          physique non professionnelle. Conformément à l'article 6, III, 2 de la loi pour la confiance
          dans l'économie numérique, l'éditeur a choisi de rester anonyme ; ses coordonnées ont été
          communiquées à l'hébergeur.
        </p>
        <h2>Hébergement</h2>
        <p>
          Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.
        </p>
        <h2>Contenu</h2>
        <p>
          Le texte arabe du Matn al-Akhdari appartient au domaine public.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h2>Publisher</h2>
        <p>
          This site is a non-commercial project, published for the benefit of the community by a
          private individual. Under French law (LCEN, article 6, III, 2), the publisher has chosen to
          remain anonymous; their details have been provided to the host.
        </p>
        <h2>Hosting</h2>
        <p>Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA.</p>
        <h2>Content</h2>
        <p>
          The Arabic text of the Matn al-Akhdari is in the public domain.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h2>الناشر</h2>
        <p>
          هذا الموقع مشروع غير تجاري، ينشره شخص غير محترف خدمةً للمجتمع. ووفقًا للقانون الفرنسي، اختار
          الناشر عدم الكشف عن هويته، وقد أُبلغت جهة الاستضافة ببياناته.
        </p>
        <h2>الاستضافة</h2>
        <p>
          Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107، الولايات المتحدة.
        </p>
        <h2>المحتوى</h2>
        <p>نص متن الأخضري من الملك العام.</p>
      </div>
    </article>
  );
}
