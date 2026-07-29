class ArabicText {
  // Plages de diacritiques arabes (fatha, kasra, damma, sukun, shadda, tanwin, etc.)
  static final RegExp _diacritics = RegExp(r'[\u064B-\u065F\u0670]');
  static final RegExp _basmala = RegExp(
    r'ب[\u064B-\u065F\u0670]*س[\u064B-\u065F\u0670]*م',
    unicode: true,
  );

  static String stripDiacritics(String input) {
    return input.replaceAll(_diacritics, '');
  }

  static String trimIntroductionCover(String input) {
    final normalized = input.replaceAll('\r', '').trim();
    final match = _basmala.firstMatch(normalized);
    if (match == null) return normalized;
    return normalized.substring(match.start).trim();
  }

  static String snippet(String content, {int maxLen = 120}) {
    final clean = content.replaceAll('\n', ' ').trim();
    if (clean.length <= maxLen) return clean;
    return '${clean.substring(0, maxLen)}…';
  }
}

/// Mapping des titres de chapitres vers un sous-titre français court.
/// Utilisé pour l'affichage bilingue dans la liste des chapitres.
class ChapterTranslations {
  static const Map<String, String> _fr = {
    'مقدمة': 'Introduction',
    'أول ما يجب على المكلف': 'Obligations du croyant',
    'فصل في الطهارة': 'De la pureté',
    'فصل في التيمم': 'Du tayammum',
    'فصل في الحيض': 'Des menstrues',
    'فصل في النفاس': 'Des lochies',
    'فصل في الأوقات': 'Des horaires de prière',
    'فصل في شروط الصلاة': 'Des conditions de la prière',
    'باب في السهو': 'De l\'oubli dans la prière',
  };

  static const Map<String, String> _en = {
    'مقدمة': 'Introduction',
    'أول ما يجب على المكلف': 'Duties of the believer',
    'فصل في الطهارة': 'On purity',
    'فصل في التيمم': 'On tayammum',
    'فصل في الحيض': 'On menstruation',
    'فصل في النفاس': 'On postpartum bleeding',
    'فصل في الأوقات': 'On prayer times',
    'فصل في شروط الصلاة': 'Prayer requirements',
    'باب في السهو': 'On forgetfulness in prayer',
  };

  static String? frTitle(String arabicTitle) => _fr[arabicTitle];
  static String? enTitle(String arabicTitle) => _en[arabicTitle];

  static String? localized(String arabicTitle, String languageCode) {
    switch (languageCode) {
      case 'ar':
        return arabicTitle;
      case 'en':
        return _en[arabicTitle];
      case 'fr':
      default:
        return _fr[arabicTitle];
    }
  }
}
