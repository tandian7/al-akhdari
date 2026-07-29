import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../l10n/app_strings.dart';
import '../models/bookmark.dart';
import '../models/chapter.dart';
import '../services/arabic_text.dart';
import '../services/bookmarks_provider.dart';
import '../services/highlights_provider.dart';
import '../services/settings_provider.dart';
import '../theme/app_theme.dart';
import '../widgets/highlighted_arabic_text.dart';

class ReaderScreen extends StatefulWidget {
  final List<Chapter> chapters;
  final int initialChapterIndex;

  const ReaderScreen({
    super.key,
    required this.chapters,
    required this.initialChapterIndex,
  });

  @override
  State<ReaderScreen> createState() => _ReaderScreenState();
}

class _ReaderScreenState extends State<ReaderScreen> {
  late int _chapterIdx;
  final ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    super.initState();
    _chapterIdx = widget.initialChapterIndex;
  }

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  Chapter get _chapter => widget.chapters[_chapterIdx];

  void _changeChapter(int delta) {
    final next = _chapterIdx + delta;
    if (next < 0 || next >= widget.chapters.length) return;
    setState(() {
      _chapterIdx = next;
    });
    // Reset scroll
    if (_scrollController.hasClients) {
      _scrollController.jumpTo(0);
    }
  }

  @override
  Widget build(BuildContext context) {
    final settings = context.watch<SettingsProvider>();
    final bookmarks = context.watch<BookmarksProvider>();
    final highlights = context.watch<HighlightsProvider>();
    final strings = AppStrings.fromContext(context);

    final chapter = _chapter;
    final isBookmarked = bookmarks.isBookmarked(chapter.index);

    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: Column(
          children: [
            _ReaderTopBar(
              chapter: chapter,
              strings: strings,
              isBookmarked: isBookmarked,
              onBack: () => Navigator.of(context).pop(),
              onToggleBookmark: () {
                bookmarks.toggle(
                  chapterIndex: chapter.index,
                  chapterTitle: chapter.title,
                  snippet: ArabicText.snippet(chapter.content),
                );
              },
            ),
            Expanded(
              child: ListView.separated(
                controller: _scrollController,
                padding: const EdgeInsets.fromLTRB(14, 12, 14, 120),
                itemCount: chapter.subsections.length,
                separatorBuilder: (_, __) => const SizedBox(height: 14),
                itemBuilder: (ctx, i) {
                  final sub = chapter.subsections[i];

                  final subHighlights = highlights.forSubsection(
                    chapterIndex: chapter.index,
                    subsectionIndex: sub.index,
                  );

                  var content = sub.content;
                  if (!settings.showDiacritics) {
                    content = ArabicText.stripDiacritics(content);
                  }

                  return _SubsectionCard(
                    content: content,
                    fontSize: settings.fontSize,
                    autoHighlight: settings.autoHighlight,
                    manualHighlights: subHighlights,
                    onRequestHighlight: (start, end, color) {
                      highlights.add(HighlightMark(
                        chapterIndex: chapter.index,
                        subsectionIndex: sub.index,
                        start: start,
                        end: end,
                        color: color,
                        createdAt: DateTime.now(),
                      ));
                    },
                    onRemoveHighlight: (mark) {
                      highlights.remove(mark);
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
      bottomNavigationBar: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 8, 14, 12),
          child: _ChapterNav(
            canPrev: _chapterIdx > 0,
            canNext: _chapterIdx < widget.chapters.length - 1,
            onPrev: () => _changeChapter(-1),
            onNext: () => _changeChapter(1),
            strings: strings,
          ),
        ),
      ),
    );
  }
}

class _ReaderTopBar extends StatelessWidget {
  final Chapter chapter;
  final AppStrings strings;
  final bool isBookmarked;
  final VoidCallback onBack;
  final VoidCallback onToggleBookmark;

  const _ReaderTopBar({
    required this.chapter,
    required this.strings,
    required this.isBookmarked,
    required this.onBack,
    required this.onToggleBookmark,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(14, 8, 14, 8),
      child: Row(
        children: [
          _CircleBtn(icon: Icons.chevron_left, onTap: onBack),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              children: [
                Text(
                  strings.chapterN(chapter.index),
                  style: GoogleFonts.inter(
                    fontSize: 10,
                    letterSpacing: 1.2,
                    color: context.textDim,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  chapter.title,
                  textDirection: TextDirection.rtl,
                  textAlign: TextAlign.center,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.amiri(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          _CircleBtn(
            icon: isBookmarked ? Icons.bookmark : Icons.bookmark_border,
            onTap: onToggleBookmark,
          ),
        ],
      ),
    );
  }
}

class _CircleBtn extends StatelessWidget {
  final IconData icon;
  final VoidCallback onTap;
  const _CircleBtn({required this.icon, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Material(
      color: context.cardBg,
      shape: const CircleBorder(),
      child: InkWell(
        customBorder: const CircleBorder(),
        onTap: onTap,
        child: SizedBox(
          width: 40,
          height: 40,
          child: Icon(icon, size: 20, color: context.goldAccent),
        ),
      ),
    );
  }
}

class _SubsectionCard extends StatelessWidget {
  final String content;
  final double fontSize;
  final bool autoHighlight;
  final List<HighlightMark> manualHighlights;
  final void Function(int, int, HighlightColor)? onRequestHighlight;
  final void Function(HighlightMark)? onRemoveHighlight;

  const _SubsectionCard({
    required this.content,
    required this.fontSize,
    required this.autoHighlight,
    required this.manualHighlights,
    required this.onRequestHighlight,
    required this.onRemoveHighlight,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.fromLTRB(18, 18, 18, 20),
      decoration: BoxDecoration(
        color: context.cardBg,
        borderRadius: BorderRadius.circular(AppRadius.lg),
      ),
      child: HighlightedArabicText(
        text: content,
        fontSize: fontSize,
        autoHighlight: autoHighlight,
        manualHighlights: manualHighlights,
        onRequestHighlight: onRequestHighlight,
        onRemoveHighlight: onRemoveHighlight,
      ),
    );
  }
}

class _ChapterNav extends StatelessWidget {
  final bool canPrev;
  final bool canNext;
  final VoidCallback onPrev;
  final VoidCallback onNext;
  final AppStrings strings;

  const _ChapterNav({
    required this.canPrev,
    required this.canNext,
    required this.onPrev,
    required this.onNext,
    required this.strings,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 10),
      child: Row(
        children: [
          Expanded(
            child: _NavButton(
              icon: Icons.chevron_left,
              label: strings.previousLabel,
              enabled: canPrev,
              onTap: onPrev,
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: _NavButton(
              icon: Icons.chevron_right,
              label: strings.nextLabel,
              enabled: canNext,
              onTap: onNext,
            ),
          ),
        ],
      ),
    );
  }
}

class _NavButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool enabled;
  final VoidCallback onTap;

  const _NavButton({
    required this.icon,
    required this.label,
    required this.enabled,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Opacity(
      opacity: enabled ? 1.0 : 0.35,
      child: Material(
        color: context.cardBg,
        borderRadius: BorderRadius.circular(AppRadius.md),
        child: InkWell(
          borderRadius: BorderRadius.circular(AppRadius.md),
          onTap: enabled ? onTap : null,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(icon, color: context.goldAccent, size: 20),
                const SizedBox(width: 8),
                Text(
                  label,
                  style: GoogleFonts.inter(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                    color: context.goldAccent,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
