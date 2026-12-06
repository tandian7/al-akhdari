import { L } from "@/components/T";

export function PrivacyContent() {
  return (
    <article className="prose">
      <h1>
        <L text={{ fr: "Confidentialité", en: "Privacy", ar: "الخصوصية" }} />
      </h1>

      <div className="t t-fr" lang="fr">
        <h2>Mesure d'audience</h2>
        <p>
          Le site ne dépose aucun cookie. Sa fréquentation est mesurée avec Cloudflare Web
          Analytics, qui ne compte que des statistiques globales (pages vues, pays, type
          d'appareil) sans cookie ni identifiant personnel.
        </p>
        <h2>Ce que le site lui-même ne fait pas</h2>
        <p>
          En dehors de la mesure d'audience, le site n'utilise ni compte ni
          formulaire. Les polices sont hébergées sur le site lui-même.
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
          .
        </p>
        <h2>Application Android</h2>
        <p>
          L'application « Matn al-Akhdari » (Google Play, identifiant org.alakhdari.app) affiche ce
          site dans le navigateur Chrome du téléphone. Cette politique s'applique donc aussi à
          l'application : même mesure d'audience sans cookie,
          mêmes réglages enregistrés sur l'appareil.
          Pour la lecture hors connexion, le texte du livre est enregistré dans la mémoire du
          navigateur de votre téléphone ; rien n'est envoyé ailleurs. L'application ne demande aucune
          autorisation en dehors de l'accès à Internet et ne crée aucun compte.
        </p>
        <h2>Contact</h2>
        <p>
          Pour toute question sur vos données : <a href="mailto:contactreply.dev@gmail.com">contactreply.dev@gmail.com</a>.
        </p>
      </div>

      <div className="t t-en" lang="en">
        <h2>Audience measurement</h2>
        <p>
          The site sets no cookies. Its audience is measured with Cloudflare Web Analytics, which
          only counts aggregate statistics (page views, country, device type) without cookies or
          personal identifiers.
        </p>
        <h2>What the site itself does not do</h2>
        <p>
          Apart from audience measurement, the site has no accounts and no forms. Fonts are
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
          .
        </p>
        <h2>Android app</h2>
        <p>
          The “Matn al-Akhdari” app (Google Play, ID org.alakhdari.app) shows this site in the phone's
          Chrome browser. This policy therefore also applies to the app: the same cookie-free audience measurement
          and the same settings stored on the device. For offline reading, the text of the book is
          saved in your phone's browser storage; nothing is sent elsewhere. The app asks for no
          permission other than Internet access and creates no account.
        </p>
        <h2>Contact</h2>
        <p>
          For any question about your data: <a href="mailto:contactreply.dev@gmail.com">contactreply.dev@gmail.com</a>.
        </p>
      </div>

      <div className="t t-ar" lang="ar" dir="rtl">
        <h2>قياس الزيارات</h2>
        <p>
          لا يضع الموقع أي ملفات تعريف ارتباط. ويُقاس عدد زيارته بخدمة Cloudflare Web Analytics التي
          لا تحسب إلا إحصاءات إجمالية (الصفحات المعروضة، البلد، نوع الجهاز) دون ملفات تعريف ارتباط
          ولا معرّفات شخصية.
        </p>
        <h2>ما لا يفعله الموقع نفسه</h2>
        <p>
          فيما عدا قياس الزيارات، لا يحتوي الموقع على حسابات ولا نماذج. والخطوط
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
          .
        </p>
        <h2>تطبيق أندرويد</h2>
        <p>
          يعرض تطبيق «متن الأخضري» (على Google Play، المعرّف org.alakhdari.app) هذا الموقع داخل متصفح
          Chrome في الهاتف، فتنطبق عليه سياسة الخصوصية هذه أيضًا: قياس الزيارات نفسه والإعدادات نفسها
          المحفوظة على الجهاز. وللقراءة دون اتصال يُحفظ نص الكتاب في ذاكرة المتصفح على هاتفك ولا يُرسل
          إلى أي مكان آخر. ولا يطلب التطبيق أي إذن غير الاتصال بالإنترنت ولا ينشئ أي حساب.
        </p>
        <h2>التواصل</h2>
        <p>
          لأي سؤال عن بياناتك: <a href="mailto:contactreply.dev@gmail.com">contactreply.dev@gmail.com</a>.
        </p>
      </div>
    </article>
  );
}
