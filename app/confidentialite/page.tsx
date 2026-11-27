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
        <h2>Publicité</h2>
        <p>
          Le site est financé par la publicité, diffusée par Google AdSense. Google et ses partenaires
          utilisent des cookies et des identifiants similaires pour afficher les annonces, en mesurer
          les performances et lutter contre la fraude. Avec votre accord, ils les utilisent aussi pour
          vous montrer des annonces personnalisées selon vos visites sur ce site et sur d'autres.
        </p>
        <p>
          Lors de votre première visite, un message de consentement vous permet d'accepter ou de
          refuser ces cookies. Vous pouvez modifier votre choix à tout moment avec le lien « Paramètres
          de confidentialité » affiché en bas de page. Si vous refusez, des annonces non personnalisées
          peuvent tout de même s'afficher. Pour en savoir plus :{" "}
          <a href="https://policies.google.com/technologies/partner-sites?hl=fr">
            comment Google utilise les données des sites partenaires
          </a>{" "}
          et{" "}
          <a href="https://adssettings.google.com/">paramètres des annonces Google</a>.
        </p>
        <h2>Ce que le site lui-même ne fait pas</h2>
        <p>
          En dehors de la publicité, le site n'utilise ni compte, ni formulaire, ni outil de mesure
          d'audience. Les polices sont hébergées sur le site lui-même.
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
          . Le bouton Ko-fi mène au site externe Ko-fi, qui a sa propre
          politique de confidentialité.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h2>Advertising</h2>
        <p>
          The site is funded by advertising served by Google AdSense. Google and its partners use
          cookies and similar identifiers to serve ads, measure their performance and prevent fraud.
          With your consent, they also use them to show you personalised ads based on your visits to
          this and other sites.
        </p>
        <p>
          On your first visit, a consent message lets you accept or refuse these cookies. You can
          change your choice at any time with the “Privacy settings” link shown at the bottom of the
          page. If you refuse, non-personalised ads may still be shown. Learn more:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            how Google uses data from partner sites
          </a>{" "}
          and <a href="https://adssettings.google.com/">Google ad settings</a>.
        </p>
        <h2>What the site itself does not do</h2>
        <p>
          Apart from advertising, the site has no accounts, no forms and no analytics. Fonts are
          hosted on the site itself.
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
          . The Ko-fi button leads to the external Ko-fi site, which has its own
          privacy policy.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h2>الإعلانات</h2>
        <p>
          يُموَّل الموقع بالإعلانات التي تعرضها خدمة Google AdSense. وتستخدم Google وشركاؤها ملفات
          تعريف الارتباط ومعرّفات مشابهة لعرض الإعلانات وقياس أدائها ومكافحة الاحتيال، كما تستخدمها
          بعد موافقتك لعرض إعلانات مخصّصة بحسب زياراتك لهذا الموقع ولغيره.
        </p>
        <p>
          عند زيارتك الأولى تظهر رسالة تتيح لك قبول ملفات تعريف الارتباط هذه أو رفضها، ويمكنك تغيير
          اختيارك في أي وقت عبر رابط «إعدادات الخصوصية» أسفل الصفحة. وإذا رفضت فقد تظهر إعلانات غير
          مخصّصة. لمزيد من المعلومات:{" "}
          <a href="https://policies.google.com/technologies/partner-sites?hl=ar">
            كيف تستخدم Google بيانات المواقع الشريكة
          </a>{" "}
          و<a href="https://adssettings.google.com/">إعدادات إعلانات Google</a>.
        </p>
        <h2>ما لا يفعله الموقع نفسه</h2>
        <p>
          فيما عدا الإعلانات، لا يحتوي الموقع على حسابات ولا نماذج ولا أدوات لقياس الزيارات. والخطوط
          مستضافة على الموقع نفسه.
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
          . ويؤدي زر Ko-fi إلى موقع خارجي له سياسة خصوصية خاصة به.
        </p>
      </div>
    </article>
  );
}
