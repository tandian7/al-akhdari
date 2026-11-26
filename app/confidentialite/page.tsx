import type { Metadata } from "next";
import { L } from "@/components/T";
import { pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...pageSeo.privacy, path: "/confidentialite/" });

export default function Privacy() {
  return (
    <article className="prose">
      <h1>
        <L text={{ fr: "Confidentialité", en: "Privacy", ar: "الخصوصية" }} />
      </h1>

      <div className="t t-fr" lang="fr">
        <p>
          Ce site ne collecte aucune donnée personnelle. Il n'utilise ni cookies, ni outil de mesure
          d'audience, ni publicité. Les polices sont hébergées sur le site lui-même.
        </p>
        <p>
          Vos réglages (langue, mode d'affichage, taille du texte, thème) sont enregistrés uniquement
          dans votre navigateur (stockage local). Ils ne sont jamais envoyés à un serveur, et vous
          pouvez les effacer en vidant les données du site dans votre navigateur.
        </p>
        <p>
          L'hébergeur, Cloudflare, peut enregistrer des données techniques de connexion, comme l'adresse
          IP, pour assurer la sécurité du service ; voir sa{" "}
          <a href="https://www.cloudflare.com/fr-fr/privacypolicy/">
            déclaration de confidentialité
          </a>
          . L'image du bouton Ko-fi est chargée depuis les serveurs de Ko-fi, et ce bouton mène au site externe Ko-fi, qui a sa propre
          politique de confidentialité.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <p>
          This site collects no personal data. It uses no cookies, no analytics and no advertising.
          Fonts are hosted on the site itself.
        </p>
        <p>
          Your settings (language, display mode, text size, theme) are stored only in your browser
          (local storage). They are never sent to a server, and you can erase them by clearing this
          site's data in your browser.
        </p>
        <p>
          The host, Cloudflare, may record technical connection data, such as IP addresses, to keep the
          service secure; see its{" "}
          <a href="https://www.cloudflare.com/privacypolicy/">
            privacy statement
          </a>
          . The Ko-fi button image is loaded from Ko-fi's servers, and the button leads to the external Ko-fi site, which has its own
          privacy policy.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <p>
          لا يجمع هذا الموقع أي بيانات شخصية، ولا يستخدم ملفات تعريف الارتباط ولا أدوات قياس
          الزيارات ولا الإعلانات. والخطوط مستضافة على الموقع نفسه.
        </p>
        <p>
          تُحفظ إعداداتك (اللغة، طريقة العرض، حجم الخط، المظهر) في متصفحك فقط، ولا تُرسل إلى أي خادم،
          ويمكنك حذفها بمسح بيانات الموقع من متصفحك.
        </p>
        <p>
          قد تسجّل جهة الاستضافة Cloudflare بيانات تقنية مثل عنوان IP لضمان أمان الخدمة؛ انظر{" "}
          <a href="https://www.cloudflare.com/privacypolicy/">
            بيان الخصوصية
          </a>
          . وتُحمَّل صورة زر Ko-fi من خوادم Ko-fi، ويؤدي هذا الزر إلى موقع خارجي له سياسة خصوصية خاصة به.
        </p>
      </div>
    </article>
  );
}
