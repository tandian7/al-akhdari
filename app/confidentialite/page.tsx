import type { Metadata } from "next";

export const metadata: Metadata = { title: "Confidentialité — Privacy" };

export default function Privacy() {
  return (
    <article className="prose">
      <div className="t t-fr" lang="fr">
        <h1>Confidentialité</h1>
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
          L'hébergeur, GitHub, peut enregistrer des données techniques de connexion, comme l'adresse
          IP, pour assurer la sécurité du service ; voir sa{" "}
          <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement">
            déclaration de confidentialité
          </a>
          . Le bouton « Buy me a coffee » mène au site externe Buy Me a Coffee, qui a sa propre
          politique de confidentialité.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h1>Privacy</h1>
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
          The host, GitHub, may record technical connection data, such as IP addresses, to keep the
          service secure; see its{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            privacy statement
          </a>
          . The “Buy me a coffee” button leads to the external Buy Me a Coffee site, which has its own
          privacy policy.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h1>الخصوصية</h1>
        <p>
          لا يجمع هذا الموقع أي بيانات شخصية، ولا يستخدم ملفات تعريف الارتباط ولا أدوات قياس
          الزيارات ولا الإعلانات. والخطوط مستضافة على الموقع نفسه.
        </p>
        <p>
          تُحفظ إعداداتك (اللغة، طريقة العرض، حجم الخط، المظهر) في متصفحك فقط، ولا تُرسل إلى أي خادم،
          ويمكنك حذفها بمسح بيانات الموقع من متصفحك.
        </p>
        <p>
          قد تسجّل جهة الاستضافة GitHub بيانات تقنية مثل عنوان IP لضمان أمان الخدمة؛ انظر{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            بيان الخصوصية
          </a>
          . ويؤدي زر «Buy me a coffee» إلى موقع خارجي له سياسة خصوصية خاصة به.
        </p>
      </div>
    </article>
  );
}
