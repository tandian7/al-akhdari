import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum AppLanguage { fr, ar, en }

extension AppLanguageExt on AppLanguage {
  String get code => name;

  String get display {
    switch (this) {
      case AppLanguage.fr:
        return 'Français';
      case AppLanguage.ar:
        return 'العربية';
      case AppLanguage.en:
        return 'English';
    }
  }

  String get shortLabel {
    switch (this) {
      case AppLanguage.fr:
        return 'FR';
      case AppLanguage.ar:
        return 'AR';
      case AppLanguage.en:
        return 'EN';
    }
  }

  Locale get locale => Locale(code);

  TextDirection get direction =>
      this == AppLanguage.ar ? TextDirection.rtl : TextDirection.ltr;
}

class SettingsProvider extends ChangeNotifier {
  static const _kDarkMode = 'dark_mode';
  static const _kFontSize = 'font_size';
  static const _kKeepAwake = 'keep_awake';
  static const _kShowDiacritics = 'show_diacritics';
  static const _kAutoHighlight = 'auto_highlight';
  static const _kLanguage = 'app_language';

  bool _darkMode = true; // Midnight par défaut
  double _fontSize = 18.0;
  bool _keepAwake = false;
  bool _showDiacritics = true;
  bool _autoHighlight = true;
  AppLanguage _language = AppLanguage.fr;
  bool _loaded = false;

  bool get darkMode => _darkMode;
  double get fontSize => _fontSize;
  bool get keepAwake => _keepAwake;
  bool get showDiacritics => _showDiacritics;
  bool get autoHighlight => _autoHighlight;
  AppLanguage get language => _language;
  bool get isLoaded => _loaded;

  ThemeMode get themeMode => _darkMode ? ThemeMode.dark : ThemeMode.light;

  Future<void> load() async {
    final prefs = await SharedPreferences.getInstance();
    _darkMode = prefs.getBool(_kDarkMode) ?? true;
    _fontSize = prefs.getDouble(_kFontSize) ?? 18.0;
    _keepAwake = prefs.getBool(_kKeepAwake) ?? false;
    _showDiacritics = prefs.getBool(_kShowDiacritics) ?? true;
    _autoHighlight = prefs.getBool(_kAutoHighlight) ?? true;
    final langIdx = prefs.getInt(_kLanguage) ?? 0;
    _language =
        AppLanguage.values[langIdx.clamp(0, AppLanguage.values.length - 1)];
    _loaded = true;
    notifyListeners();
  }

  Future<void> setDarkMode(bool v) async {
    _darkMode = v;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_kDarkMode, v);
  }

  Future<void> setFontSize(double v) async {
    _fontSize = v;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setDouble(_kFontSize, v);
  }

  Future<void> setKeepAwake(bool v) async {
    _keepAwake = v;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_kKeepAwake, v);
  }

  Future<void> setShowDiacritics(bool v) async {
    _showDiacritics = v;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_kShowDiacritics, v);
  }

  Future<void> setAutoHighlight(bool v) async {
    _autoHighlight = v;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_kAutoHighlight, v);
  }

  Future<void> setLanguage(AppLanguage l) async {
    _language = l;
    notifyListeners();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt(_kLanguage, l.index);
  }
}
