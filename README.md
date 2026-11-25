# Matn al-Akhdari — متن الأخضري

Application web de lecture du **متن الأخضري في العبادات على مذهب الإمام مالك**, traité de fiqh malikite d'Abū Zayd ʿAbd al-Raḥmān al-Akhḍarī (m. 983 H), en **arabe** avec traductions **française** et **anglaise**.

Web app for reading the *Matn al-Akhdari* (Maliki fiqh of worship) in Arabic with French and English translations.

## Fonctionnalités

- Texte arabe vocalisé, corrigé (voir plus bas), découpé en 9 chapitres et 50 sections.
- Traductions française et anglaise alignées paragraphe par paragraphe (163 paragraphes numérotés).
- Cinq modes d'affichage : arabe + français, arabe + anglais, arabe seul, français seul, anglais seul. Sur grand écran, les deux langues sont côte à côte.
- Interface en français, anglais ou arabe (mise en page de droite à gauche).
- Réglages enregistrés dans le navigateur : taille du texte, voyelles (tashkīl) affichées ou masquées, thème sombre ou clair.
- Sommaire des sections avec suivi de lecture, lien direct vers chaque paragraphe (cliquer sur son numéro).
- Site entièrement statique : aucun serveur nécessaire.

## Outils

- [Next.js](https://nextjs.org/) 16 (App Router) en export statique, React 19, TypeScript.
- Polices Amiri et Inter auto-hébergées via Fontsource.
- Déploiement automatique sur GitHub Pages (`.github/workflows/deploy.yml`).

## Développement

```bash
npm install
npm run dev          # http://localhost:3000
npm run check:data   # vérifie que chaque paragraphe a ses 3 langues
npm run build        # génère le site statique dans out/
```

## Structure

```
data/chapters/       texte : un fichier JSON par chapitre (ar, fr, en)
lib/                 chargement du livre, chaînes de l'interface, réglages
components/          en-tête, panneau de réglages, lecteur
app/                 pages : accueil, chapitres, à propos
scripts/             vérification des données
```

Chaque chapitre a la forme suivante :

```json
{
  "id": "purification",
  "number": 2,
  "title": { "ar": "…", "fr": "…", "en": "…" },
  "sections": [
    {
      "id": "eau",
      "title": { "ar": "…", "fr": "…", "en": "…" },
      "paragraphs": [{ "ar": "…", "fr": "…", "en": "…" }]
    }
  ]
}
```

Pour ajouter une langue plus tard, il suffit d'ajouter sa clé à chaque objet et de l'enregistrer dans `lib/book.ts`, `lib/i18n.ts` et le panneau de réglages.

## Mise en ligne (GitHub Pages)

1. Dans le dépôt : **Settings → Pages → Source : GitHub Actions**.
2. Chaque push sur `main` construit et publie le site à l'adresse `https://<utilisateur>.github.io/akhdari/`.

## Texte et traductions

- **Texte arabe** : édition Muḥammad ʿAlī Ṣubayḥ (Le Caire), version numérique d'al-Maktaba al-Shāmila / Turath (livre n° 9548), relue et corrigée à partir de l'édition de la Mahdara. Corrections principales : la phrase incomplète sur le passage de l'eau entre les doigts (« وَيَجِبُ تَخْلِيلُ أَصَابِعِ الْيَدَيْنِ، وَيُسْتَحَبُّ فِي أَصَابِعِ الرِّجْلَيْنِ »), le fāʾ manquant dans « فَالْأَفْضَلُ لَكُمْ », une trentaine de fautes de vocalisation, et les coupures de lignes de l'édition imprimée. Les titres des sections ont été ajoutés pour la lecture.
- **Traductions** : nouvelles traductions faites pour ce projet. Elles doivent encore être relues par une personne qualifiée en fiqh malikite.

L'ancienne application Flutter (Android) reste disponible dans l'historique Git.
