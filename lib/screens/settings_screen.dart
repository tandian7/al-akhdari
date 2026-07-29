import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../l10n/app_strings.dart';
import '../services/settings_provider.dart';
import '../theme/app_theme.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings.fromContext(context);
    final settings = context.watch<SettingsProvider>();

    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: Column(
          children: [
            const _TopBar(),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(14, 8, 14, 100),
                children: [
                  _SectionLabel(strings.sectionLanguage),
                  _Group(children: [
                    _LanguageRow(
                      label: strings.labelInterface,
                      selected: settings.language,
                      onChanged: settings.setLanguage,
                    ),
                  ]),

                  _SectionLabel(strings.sectionAppearance),
                  _Group(children: [
                    _SwitchRow(
                      label: strings.labelDarkMode,
                      value: settings.darkMode,
                      onChanged: settings.setDarkMode,
                    ),
                    _Divider(),
                    _FontSizeRow(
                      label: strings.labelFontSize,
                      value: settings.fontSize,
                      onChanged: settings.setFontSize,
                    ),
                  ]),

                  _SectionLabel(strings.sectionReading),
                  _Group(children: [
                    _SwitchRow(
                      label: strings.labelDiacritics,
                      value: settings.showDiacritics,
                      onChanged: settings.setShowDiacritics,
                    ),
                    _Divider(),
                    _SwitchRow(
                      label: strings.labelAutoHighlight,
                      value: settings.autoHighlight,
                      onChanged: settings.setAutoHighlight,
                    ),
                    _Divider(),
                    _SwitchRow(
                      label: strings.labelKeepAwake,
                      value: settings.keepAwake,
                      onChanged: settings.setKeepAwake,
                    ),
                  ]),

                  _SectionLabel(strings.sectionAbout),
                  _Group(children: [
                    _InfoRow(
                      label: strings.labelTitle,
                      value: 'Al-Akhday - الأخضري',
                      rtl: true,
                    ),
                    _Divider(),
                    _InfoRow(
                      label: strings.labelAuthor,
                      value: 'الأخضري',
                      rtl: true,
                    ),
                    _Divider(),
                    _InfoRow(
                      label: strings.labelVersion,
                      value: '1.0.0',
                    ),
                  ]),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _TopBar extends StatelessWidget {
  const _TopBar();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(18, 10, 18, 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'الإعدادات',
            textDirection: TextDirection.rtl,
            style: GoogleFonts.amiri(
              fontSize: 19,
              fontWeight: FontWeight.w700,
            ),
          ),
        ],
      ),
    );
  }
}

class _SectionLabel extends StatelessWidget {
  final String label;
  const _SectionLabel(this.label);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(10, 18, 10, 8),
      child: Text(
        label.toUpperCase(),
        style: GoogleFonts.inter(
          fontSize: 11,
          letterSpacing: 1.0,
          color: context.goldAccent,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }
}

class _Group extends StatelessWidget {
  final List<Widget> children;
  const _Group({required this.children});

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(AppRadius.lg),
      child: Container(
        color: context.cardBg,
        child: Column(children: children),
      ),
    );
  }
}

class _Divider extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      height: 0.5,
      color: context.isDark ? AppColors.darkDivider : AppColors.lightDivider,
    );
  }
}

class _SwitchRow extends StatelessWidget {
  final String label;
  final bool value;
  final ValueChanged<bool> onChanged;

  const _SwitchRow({
    required this.label,
    required this.value,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
      child: Row(
        children: [
          Expanded(
            child: Text(
              label,
              style: GoogleFonts.inter(fontSize: 14),
            ),
          ),
          Switch(value: value, onChanged: onChanged),
        ],
      ),
    );
  }
}

class _FontSizeRow extends StatelessWidget {
  final String label;
  final double value;
  final ValueChanged<double> onChanged;

  const _FontSizeRow({
    required this.label,
    required this.value,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
      child: Row(
        children: [
          Expanded(
            flex: 3,
            child: Text(label, style: GoogleFonts.inter(fontSize: 14)),
          ),
          Expanded(
            flex: 5,
            child: Slider(
              min: 14,
              max: 32,
              divisions: 18,
              value: value,
              onChanged: onChanged,
            ),
          ),
          SizedBox(
            width: 30,
            child: Text(
              '${value.round()}',
              textAlign: TextAlign.end,
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: context.goldAccent,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _LanguageRow extends StatelessWidget {
  final String label;
  final AppLanguage selected;
  final ValueChanged<AppLanguage> onChanged;

  const _LanguageRow({
    required this.label,
    required this.selected,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      child: Row(
        children: [
          Expanded(
            child: Text(label, style: GoogleFonts.inter(fontSize: 14)),
          ),
          Row(
            children: AppLanguage.values.map((l) {
              final active = l == selected;
              return Padding(
                padding: const EdgeInsets.only(left: 4),
                child: Material(
                  color: active
                      ? context.goldAccent
                      : (context.isDark
                          ? AppColors.darkCardElevated
                          : const Color(0xFFF1F5F9)),
                  borderRadius: BorderRadius.circular(10),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(10),
                    onTap: () => onChanged(l),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 10, vertical: 6),
                      child: Text(
                        l.shortLabel,
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w600,
                          color: active ? context.onGoldAccent : context.textMuted,
                        ),
                      ),
                    ),
                  ),
                ),
              );
            }).toList(),
          ),
        ],
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  final String label;
  final String value;
  final bool rtl;

  const _InfoRow({
    required this.label,
    required this.value,
    this.rtl = false,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      child: Row(
        children: [
          Expanded(
            child: Text(label, style: GoogleFonts.inter(fontSize: 14)),
          ),
          Flexible(
            child: Text(
              value,
              textDirection: rtl ? TextDirection.rtl : null,
              textAlign: TextAlign.end,
              style: (rtl
                      ? GoogleFonts.amiri(fontSize: 14)
                      : GoogleFonts.inter(fontSize: 13))
                  .copyWith(color: context.textMuted),
            ),
          ),
        ],
      ),
    );
  }
}
