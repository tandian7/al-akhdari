# Matn Al-Akhdari — Android Only

## Description

### Français

Application Flutter Android pour la lecture du **متن الأخضري في العبادات على مذهب الإمام مالك**, traité de fiqh malékite de `Abū Zayd ʿAbd al-Raḥmān al-Akhḍarī` (d. 983 h.).

### العربية

تطبيق Flutter للأندرويد لقراءة **متن الأخضري في العبادات على مذهب الإمام مالك**، معالجة فقه مالكي لـ `أبو زيد عبد الرحمن الأخضري` (توفي 983 هـ).

### English

Flutter Android application for reading **Matn Al-Akhdari on Worship according to the Madhhab of Imam Malik**, a Maliki fiqh treatise by `Abū Zayd ʿAbd al-Raḥmān al-Akhḍarī` (d. 983 AH).

## Plateforme

Ce dépôt est maintenu pour **Android uniquement**.

## UI/UX

- Design Midnight & Gold avec mode sombre par défaut.
- Rendu de texte avancé avec surlignage automatique et marqueurs manuels.
- Navigation hybride des sous-sections avec scrollspy.
- Localisation FR / AR / EN.

## Structure

```
matn_al_akhdari/
├── pubspec.yaml
├── assets/data/book.json
└── lib/
    ├── main.dart
    ├── l10n/app_strings.dart
    ├── models/
    │   ├── chapter.dart
    │   └── bookmark.dart
    ├── services/
    │   ├── arabic_text.dart
    │   ├── book_service.dart
    │   ├── storage_service.dart
    │   ├── bookmarks_provider.dart
    │   ├── highlights_provider.dart
    │   └── settings_provider.dart
    ├── theme/app_theme.dart
    ├── widgets/
    │   ├── glass_bottom_nav.dart
    │   └── highlighted_arabic_text.dart
    └── screens/
        ├── home_screen.dart
        ├── chapters_screen.dart
        ├── reader_screen.dart
        ├── bookmarks_screen.dart
        └── settings_screen.dart
```

## Installation

```bash
tar -xzf matn_al_akhdari_v2.tar.gz
cd matn_al_akhdari
flutter create . --org com.example --project-name matn_al_akhdari
flutter pub get
flutter run
```

## Dépendances

| Paquet | Rôle |
|---|---|
| `provider` | State management |
| `shared_preferences` | Persistance locale |
| `google_fonts` | Polices Amiri et Inter |
| `intl` + `flutter_localizations` | Localisation |

## Options de configuration

- Mode sombre, taille de police, diacritiques, surlignage automatique, rester éveillé, langue.
