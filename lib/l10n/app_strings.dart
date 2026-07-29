import 'package:flutter/widgets.dart';

class AppStrings {
  final String tocTitle;
  final String favoritesTitle;
  final String settingsTitle;
  final String searchHint;
  final String noFavorites;
  final String noFavoritesHint;
  final String deleteAll;
  final String deleteAllConfirm;
  final String deleteAllMessage;
  final String cancel;
  final String delete;
  final String sectionsCountFmt; // "{n} sections"
  final String sectionSingular;
  final String chapterNumber; // "Chapitre {n}"
  final String sectionOf; // "section {i} / {n}"
  final String previousLabel;
  final String nextLabel;

  // Nav
  final String navSommaire;
  final String navFavoris;
  final String navReglages;

  // Settings labels
  final String sectionLanguage;
  final String sectionAppearance;
  final String sectionReading;
  final String sectionAbout;
  final String labelInterface;
  final String labelDarkMode;
  final String labelFontSize;
  final String labelDiacritics;
  final String labelAutoHighlight;
  final String labelKeepAwake;
  final String labelTitle;
  final String labelAuthor;
  final String labelSource;
  final String labelVersion;

  // Markers menu
  final String markerYellow;
  final String markerGreen;
  final String markerBlue;
  final String markerPink;
  final String removeHighlight;

  const AppStrings({
    required this.tocTitle,
    required this.favoritesTitle,
    required this.settingsTitle,
    required this.searchHint,
    required this.noFavorites,
    required this.noFavoritesHint,
    required this.deleteAll,
    required this.deleteAllConfirm,
    required this.deleteAllMessage,
    required this.cancel,
    required this.delete,
    required this.sectionsCountFmt,
    required this.sectionSingular,
    required this.chapterNumber,
    required this.sectionOf,
    required this.previousLabel,
    required this.nextLabel,
    required this.navSommaire,
    required this.navFavoris,
    required this.navReglages,
    required this.sectionLanguage,
    required this.sectionAppearance,
    required this.sectionReading,
    required this.sectionAbout,
    required this.labelInterface,
    required this.labelDarkMode,
    required this.labelFontSize,
    required this.labelDiacritics,
    required this.labelAutoHighlight,
    required this.labelKeepAwake,
    required this.labelTitle,
    required this.labelAuthor,
    required this.labelSource,
    required this.labelVersion,
    required this.markerYellow,
    required this.markerGreen,
    required this.markerBlue,
    required this.markerPink,
    required this.removeHighlight,
  });

  static const AppStrings fr = AppStrings(
    tocTitle: 'Sommaire',
    favoritesTitle: 'Favoris',
    settingsTitle: 'Réglages',
    searchHint: 'Rechercher un chapitre...',
    noFavorites: 'Aucun favori pour le moment',
    noFavoritesHint: 'Appuyez sur l\'icône favori en lisant un chapitre',
    deleteAll: 'Tout supprimer',
    deleteAllConfirm: 'Supprimer tous les favoris ?',
    deleteAllMessage: 'Cette action est définitive.',
    cancel: 'Annuler',
    delete: 'Supprimer',
    sectionsCountFmt: '{n} sections',
    sectionSingular: '1 section',
    chapterNumber: 'Chapitre {n}',
    sectionOf: 'section {i} / {n}',
    previousLabel: 'Précédent',
    nextLabel: 'Suivant',
    navSommaire: 'Sommaire',
    navFavoris: 'Favoris',
    navReglages: 'Réglages',
    sectionLanguage: 'Langue',
    sectionAppearance: 'Apparence',
    sectionReading: 'Lecture',
    sectionAbout: 'À propos',
    labelInterface: 'Interface',
    labelDarkMode: 'Thème sombre',
    labelFontSize: 'Taille du texte',
    labelDiacritics: 'Voyelles (Tashkīl)',
    labelAutoHighlight: 'Surlignage automatique',
    labelKeepAwake: 'Garder l\'écran allumé',
    labelTitle: 'Titre',
    labelAuthor: 'Auteur',
    labelSource: 'Source',
    labelVersion: 'Version',
    markerYellow: 'Jaune',
    markerGreen: 'Vert',
    markerBlue: 'Bleu',
    markerPink: 'Rose',
    removeHighlight: 'Retirer',
  );

  static const AppStrings en = AppStrings(
    tocTitle: 'Contents',
    favoritesTitle: 'Favorites',
    settingsTitle: 'Settings',
    searchHint: 'Search a chapter...',
    noFavorites: 'No favorites yet',
    noFavoritesHint: 'Tap the bookmark icon while reading a chapter',
    deleteAll: 'Delete all',
    deleteAllConfirm: 'Delete all favorites?',
    deleteAllMessage: 'This action cannot be undone.',
    cancel: 'Cancel',
    delete: 'Delete',
    sectionsCountFmt: '{n} sections',
    sectionSingular: '1 section',
    chapterNumber: 'Chapter {n}',
    sectionOf: 'section {i} / {n}',
    previousLabel: 'Previous',
    nextLabel: 'Next',
    navSommaire: 'Contents',
    navFavoris: 'Favorites',
    navReglages: 'Settings',
    sectionLanguage: 'Language',
    sectionAppearance: 'Appearance',
    sectionReading: 'Reading',
    sectionAbout: 'About',
    labelInterface: 'Interface',
    labelDarkMode: 'Dark theme',
    labelFontSize: 'Text size',
    labelDiacritics: 'Vowel marks (Tashkīl)',
    labelAutoHighlight: 'Auto highlight',
    labelKeepAwake: 'Keep screen on',
    labelTitle: 'Title',
    labelAuthor: 'Author',
    labelSource: 'Source',
    labelVersion: 'Version',
    markerYellow: 'Yellow',
    markerGreen: 'Green',
    markerBlue: 'Blue',
    markerPink: 'Pink',
    removeHighlight: 'Remove',
  );

  static const AppStrings ar = AppStrings(
    tocTitle: 'الفهرس',
    favoritesTitle: 'المفضلة',
    settingsTitle: 'الإعدادات',
    searchHint: 'ابحث عن فصل...',
    noFavorites: 'لا توجد مفضلة بعد',
    noFavoritesHint: 'اضغط على أيقونة الإشارة أثناء القراءة',
    deleteAll: 'حذف الكل',
    deleteAllConfirm: 'حذف جميع المفضلة؟',
    deleteAllMessage: 'لا يمكن التراجع عن هذا الإجراء.',
    cancel: 'إلغاء',
    delete: 'حذف',
    sectionsCountFmt: '{n} أقسام',
    sectionSingular: 'قسم واحد',
    chapterNumber: 'الفصل {n}',
    sectionOf: 'قسم {i} / {n}',
    previousLabel: 'السابق',
    nextLabel: 'التالي',
    navSommaire: 'الفهرس',
    navFavoris: 'المفضلة',
    navReglages: 'الإعدادات',
    sectionLanguage: 'اللغة',
    sectionAppearance: 'المظهر',
    sectionReading: 'القراءة',
    sectionAbout: 'حول التطبيق',
    labelInterface: 'الواجهة',
    labelDarkMode: 'الوضع الداكن',
    labelFontSize: 'حجم النص',
    labelDiacritics: 'التشكيل',
    labelAutoHighlight: 'التمييز التلقائي',
    labelKeepAwake: 'إبقاء الشاشة مضاءة',
    labelTitle: 'العنوان',
    labelAuthor: 'المؤلف',
    labelSource: 'المصدر',
    labelVersion: 'الإصدار',
    markerYellow: 'أصفر',
    markerGreen: 'أخضر',
    markerBlue: 'أزرق',
    markerPink: 'وردي',
    removeHighlight: 'إزالة',
  );

  static AppStrings of(String languageCode) {
    switch (languageCode) {
      case 'ar':
        return ar;
      case 'en':
        return en;
      case 'fr':
      default:
        return fr;
    }
  }

  static AppStrings fromContext(BuildContext context) {
    final locale = Localizations.localeOf(context);
    return of(locale.languageCode);
  }

  String sectionsCount(int n) {
    if (n == 1) return sectionSingular;
    return sectionsCountFmt.replaceAll('{n}', '$n');
  }

  String chapterN(int n) => chapterNumber.replaceAll('{n}', '$n');

  String sectionIOfN(int i, int n) =>
      sectionOf.replaceAll('{i}', '$i').replaceAll('{n}', '$n');
}
