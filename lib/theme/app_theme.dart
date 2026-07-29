import 'package:flutter/material.dart';

class AppColors {
  // Dark mode (Midnight)
  static const Color darkBg = Color(0xFF020617);
  static const Color darkCard = Color(0xFF0F172A);
  static const Color darkCardElevated = Color(0xFF1E293B);
  static const Color darkText = Color(0xFFF8FAFC);
  static const Color darkTextMuted = Color(0xFF94A3B8);
  static const Color darkTextDim = Color(0xFF64748B);
  static const Color darkDivider = Color(0x14FFFFFF);

  // Light mode
  static const Color lightBg = Color(0xFFF8FAFC);
  static const Color lightCard = Color(0xFFFFFFFF);
  static const Color lightText = Color(0xFF1E293B);
  static const Color lightTextMuted = Color(0xFF64748B);
  static const Color lightTextDim = Color(0xFF94A3B8);
  static const Color lightDivider = Color(0x0F000000);

  // Gold accents
  static const Color goldDark = Color(0xFFFACC15); // dark mode accent
  static const Color goldLight = Color(0xFFB45309); // light mode accent
  static const Color goldSoft = Color(0xFFEAB308);
  static const Color goldOnDark = Color(0xFF422006); // text on gold
  static const Color goldOnLight = Color(0xFFFEF3C7); // text on gold (light)

  // Auto highlight (parenthèses / فَصْلٌ / بَابٌ)
  static const Color autoHlBg = Color(0xFFFEF08A);
  static const Color autoHlFg = Color(0xFF854D0E);

  // Manual highlight colors
  static const Color hlYellow = Color(0xFFFEF08A);
  static const Color hlGreen = Color(0xFFBBF7D0);
  static const Color hlBlue = Color(0xFFBFDBFE);
  static const Color hlPink = Color(0xFFFBCFE8);

  // Text on each manual highlight
  static const Color hlYellowFg = Color(0xFF854D0E);
  static const Color hlGreenFg = Color(0xFF14532D);
  static const Color hlBlueFg = Color(0xFF1E3A8A);
  static const Color hlPinkFg = Color(0xFF831843);
}

class AppRadius {
  static const double md = 16;
  static const double lg = 24;
  static const double xl = 32;
}

class AppTheme {
  static ThemeData dark() {
    final base = ThemeData.dark(useMaterial3: true);
    return base.copyWith(
      scaffoldBackgroundColor: AppColors.darkBg,
      colorScheme: base.colorScheme.copyWith(
        primary: AppColors.goldDark,
        secondary: AppColors.goldDark,
        surface: AppColors.darkCard,
        onSurface: AppColors.darkText,
        onPrimary: AppColors.goldOnDark,
        brightness: Brightness.dark,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        foregroundColor: AppColors.darkText,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        elevation: 0,
        color: AppColors.darkCard,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
        ),
      ),
      dividerTheme: const DividerThemeData(
        color: AppColors.darkDivider,
        thickness: 0.5,
        space: 0.5,
      ),
      textTheme: base.textTheme.apply(
        bodyColor: AppColors.darkText,
        displayColor: AppColors.darkText,
      ),
      iconTheme: const IconThemeData(color: AppColors.goldDark),
      sliderTheme: SliderThemeData(
        activeTrackColor: AppColors.goldDark,
        inactiveTrackColor: AppColors.darkCardElevated,
        thumbColor: AppColors.goldDark,
        overlayColor: AppColors.goldDark.withValues(alpha: 0.15),
      ),
      switchTheme: SwitchThemeData(
        thumbColor:
            WidgetStateProperty.resolveWith((s) => s.contains(WidgetState.selected)
                ? AppColors.darkBg
                : Colors.white),
        trackColor: WidgetStateProperty.resolveWith(
            (s) => s.contains(WidgetState.selected)
                ? AppColors.goldDark
                : AppColors.darkCardElevated),
      ),
    );
  }

  static ThemeData light() {
    final base = ThemeData.light(useMaterial3: true);
    return base.copyWith(
      scaffoldBackgroundColor: AppColors.lightBg,
      colorScheme: base.colorScheme.copyWith(
        primary: AppColors.goldLight,
        secondary: AppColors.goldLight,
        surface: AppColors.lightCard,
        onSurface: AppColors.lightText,
        onPrimary: AppColors.goldOnLight,
        brightness: Brightness.light,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        foregroundColor: AppColors.lightText,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        elevation: 0,
        color: AppColors.lightCard,
        shadowColor: Colors.black.withValues(alpha: 0.06),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
        ),
      ),
      dividerTheme: const DividerThemeData(
        color: AppColors.lightDivider,
        thickness: 0.5,
        space: 0.5,
      ),
      textTheme: base.textTheme.apply(
        bodyColor: AppColors.lightText,
        displayColor: AppColors.lightText,
      ),
      iconTheme: const IconThemeData(color: AppColors.goldLight),
      sliderTheme: SliderThemeData(
        activeTrackColor: AppColors.goldLight,
        inactiveTrackColor: Colors.grey.shade300,
        thumbColor: AppColors.goldLight,
        overlayColor: AppColors.goldLight.withValues(alpha: 0.15),
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((s) =>
            s.contains(WidgetState.selected) ? Colors.white : Colors.white),
        trackColor: WidgetStateProperty.resolveWith((s) =>
            s.contains(WidgetState.selected)
                ? AppColors.goldLight
                : Colors.grey.shade400),
      ),
    );
  }
}

/// Helpers pour récupérer la bonne teinte d'accent en fonction du mode.
extension BuildContextThemeX on BuildContext {
  bool get isDark => Theme.of(this).brightness == Brightness.dark;
  Color get goldAccent => isDark ? AppColors.goldDark : AppColors.goldLight;
  Color get onGoldAccent => isDark ? AppColors.goldOnDark : AppColors.goldOnLight;
  Color get cardBg =>
      isDark ? AppColors.darkCard : AppColors.lightCard;
  Color get textMuted => isDark ? AppColors.darkTextMuted : AppColors.lightTextMuted;
  Color get textDim => isDark ? AppColors.darkTextDim : AppColors.lightTextDim;
}
