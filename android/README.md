# Application Android (Matn al-Akhdari)

Application Play Store `org.alakhdari.app` : une *Trusted Web Activity* qui ouvre
al-akhdari.org en plein écran. Le texte vient du site : une correction sur le site
est visible dans l'application sans nouvelle version. Le service worker du site
(`public/sw.js`) garde tout le livre sur le téléphone : l'application fonctionne
sans réseau après une première ouverture connectée.

- Construction : GitHub Actions (`.github/workflows/android.yml`). Sur `main`, le
  bundle non signé est publié dans la pré-release `android-unsigned`.
- Signature : avec la clé d'importation (`upload-keystore.jks`, gardée hors du dépôt) :
  `jarsigner -keystore upload-keystore.jks -sigalg SHA256withRSA -digestalg SHA-256 al-akhdari-unsigned.aab upload`
- Nouvelle version : augmenter `versionCode` et `versionName` dans `app/build.gradle.kts`.
- `public/.well-known/assetlinks.json` doit lister l'empreinte SHA-256 de la clé
  d'importation **et** celle de la clé de signature Google Play (Play Console ›
  Intégrité de l'application › Signature d'application), sinon la barre d'adresse
  s'affiche en haut de l'application.
- `store/icon-512.png` : icône de la fiche Play Store.
