import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../l10n/app_strings.dart';
import '../models/chapter.dart';
import '../services/arabic_text.dart';
import '../services/book_service.dart';
import '../theme/app_theme.dart';
import 'reader_screen.dart';

class ChaptersScreen extends StatefulWidget {
  const ChaptersScreen({super.key});

  @override
  State<ChaptersScreen> createState() => _ChaptersScreenState();
}

class _ChaptersScreenState extends State<ChaptersScreen> {
  Future<Book>? _future;
  String _query = '';
  bool _searchOpen = false;

  @override
  void initState() {
    super.initState();
    _future = BookService.loadBook();
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppStrings.fromContext(context);

    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: Column(
          children: [
            _TopBar(
              strings: strings,
              searchOpen: _searchOpen,
              onToggleSearch: () {
                setState(() {
                  _searchOpen = !_searchOpen;
                  if (!_searchOpen) _query = '';
                });
              },
              onQueryChanged: (v) => setState(() => _query = v),
            ),
            Expanded(
              child: FutureBuilder<Book>(
                future: _future,
                builder: (context, snap) {
                  if (snap.connectionState != ConnectionState.done) {
                    return const Center(child: CircularProgressIndicator());
                  }
                  if (snap.hasError) {
                    return Center(child: Text('Erreur : ${snap.error}'));
                  }
                  final book = snap.data!;
                  final chapters = _query.isEmpty
                      ? book.chapters
                      : book.chapters
                          .where((c) =>
                              c.title.contains(_query) ||
                              c.content.contains(_query) ||
                              (ChapterTranslations.frTitle(c.title)
                                      ?.toLowerCase()
                                      .contains(_query.toLowerCase()) ??
                                  false))
                          .toList();

                  return ListView.separated(
                    padding: const EdgeInsets.fromLTRB(14, 8, 14, 100),
                    itemCount: chapters.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (context, i) => _ChapterCard(
                      chapter: chapters[i],
                      allChapters: book.chapters,
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _TopBar extends StatelessWidget {
  final AppStrings strings;
  final bool searchOpen;
  final VoidCallback onToggleSearch;
  final ValueChanged<String> onQueryChanged;

  const _TopBar({
    required this.strings,
    required this.searchOpen,
    required this.onToggleSearch,
    required this.onQueryChanged,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(18, 10, 14, 10),
      child: Row(
        children: [
          Expanded(
            child: searchOpen
                ? TextField(
                    autofocus: true,
                    onChanged: onQueryChanged,
                    style: TextStyle(
                      color: Theme.of(context).textTheme.bodyLarge?.color,
                      fontSize: 15,
                    ),
                    decoration: InputDecoration(
                      hintText: strings.searchHint,
                      hintStyle: TextStyle(color: context.textDim),
                      border: InputBorder.none,
                    ),
                  )
                : Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'متن الأخضري',
                        textDirection: TextDirection.rtl,
                        style: GoogleFonts.amiri(
                          fontSize: 20,
                          fontWeight: FontWeight.w700,
                          color: Theme.of(context).textTheme.bodyLarge?.color,
                        ),
                      ),
                    ],
                  ),
          ),
          _RoundIconButton(
            icon: searchOpen ? Icons.close : Icons.search,
            onTap: onToggleSearch,
          ),
        ],
      ),
    );
  }
}

class _RoundIconButton extends StatelessWidget {
  final IconData icon;
  final VoidCallback onTap;

  const _RoundIconButton({required this.icon, required this.onTap});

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
          child: Icon(icon, size: 19, color: context.goldAccent),
        ),
      ),
    );
  }
}

class _ChapterCard extends StatelessWidget {
  final Chapter chapter;
  final List<Chapter> allChapters;

  const _ChapterCard({
    required this.chapter,
    required this.allChapters,
  });

  @override
  Widget build(BuildContext context) {
    return Material(
      color: context.cardBg,
      borderRadius: BorderRadius.circular(AppRadius.lg),
      child: InkWell(
        borderRadius: BorderRadius.circular(AppRadius.lg),
        onTap: () {
          final idx = allChapters.indexOf(chapter);
          Navigator.of(context).push(
            MaterialPageRoute(
              builder: (_) => ReaderScreen(
                chapters: allChapters,
                initialChapterIndex: idx,
              ),
            ),
          );
        },
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Row(
            textDirection: TextDirection.ltr,
            children: [
              _ChapterBadge(number: chapter.index, context: context),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(
                      chapter.title,
                      textDirection: TextDirection.rtl,
                      style: GoogleFonts.amiri(
                        fontSize: 17,
                        fontWeight: FontWeight.w600,
                        height: 1.4,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Icon(
                Directionality.of(context) == TextDirection.rtl
                    ? Icons.chevron_left
                    : Icons.chevron_right,
                color: context.goldAccent,
                size: 22,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ChapterBadge extends StatelessWidget {
  final int number;
  final BuildContext context;
  const _ChapterBadge({required this.number, required this.context});

  @override
  Widget build(BuildContext _) {
    final isDark = context.isDark;
    return Container(
      width: 46,
      height: 46,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(14),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: isDark
              ? const [AppColors.goldDark, AppColors.goldSoft]
              : const [Color(0xFFFBBF24), AppColors.goldLight],
        ),
      ),
      alignment: Alignment.center,
      child: Text(
        number.toString().padLeft(2, '0'),
        style: GoogleFonts.inter(
          fontWeight: FontWeight.w700,
          fontSize: 15,
          color: isDark ? AppColors.goldOnDark : AppColors.goldOnLight,
        ),
      ),
    );
  }
}
