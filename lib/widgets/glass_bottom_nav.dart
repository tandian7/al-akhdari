import 'dart:ui';
import 'package:flutter/material.dart';
import '../l10n/app_strings.dart';
import '../theme/app_theme.dart';

class GlassBottomNav extends StatelessWidget {
  final int index;
  final ValueChanged<int> onChanged;

  const GlassBottomNav({
    super.key,
    required this.index,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings.fromContext(context);
    final isDark = context.isDark;

    return SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(14, 0, 14, 12),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(28),
          child: BackdropFilter(
            filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
            child: Container(
              decoration: BoxDecoration(
                color: isDark
                    ? const Color(0xCC0F172A)
                    : const Color(0xCCFFFFFF),
                borderRadius: BorderRadius.circular(28),
                border: Border.all(
                  color: context.goldAccent.withValues(alpha: 0.15),
                  width: 1,
                ),
              ),
              padding: const EdgeInsets.all(8),
              child: Row(
                children: [
                  _NavPill(
                    label: strings.navSommaire,
                    icon: Icons.menu_book_outlined,
                    selectedIcon: Icons.menu_book,
                    active: index == 0,
                    onTap: () => onChanged(0),
                  ),
                  _NavPill(
                    label: strings.navFavoris,
                    icon: Icons.bookmark_border,
                    selectedIcon: Icons.bookmark,
                    active: index == 1,
                    onTap: () => onChanged(1),
                  ),
                  _NavPill(
                    label: strings.navReglages,
                    icon: Icons.settings_outlined,
                    selectedIcon: Icons.settings,
                    active: index == 2,
                    onTap: () => onChanged(2),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _NavPill extends StatelessWidget {
  final String label;
  final IconData icon;
  final IconData selectedIcon;
  final bool active;
  final VoidCallback onTap;

  const _NavPill({
    required this.label,
    required this.icon,
    required this.selectedIcon,
    required this.active,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final goldBg = context.goldAccent;
    final goldFg = context.onGoldAccent;
    final inactiveColor = context.textMuted;

    return Expanded(
      child: GestureDetector(
        onTap: onTap,
        behavior: HitTestBehavior.opaque,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          padding: const EdgeInsets.symmetric(vertical: 10),
          decoration: BoxDecoration(
            color: active ? goldBg : Colors.transparent,
            borderRadius: BorderRadius.circular(20),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                active ? selectedIcon : icon,
                size: 20,
                color: active ? goldFg : inactiveColor,
              ),
              const SizedBox(height: 2),
              Text(
                label,
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: active ? FontWeight.w600 : FontWeight.w400,
                  color: active ? goldFg : inactiveColor,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
