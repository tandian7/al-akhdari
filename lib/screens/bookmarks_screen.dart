import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart' hide TextDirection;
import 'package:provider/provider.dart';
import '../l10n/app_strings.dart';
import '../models/bookmark.dart';
import '../services/book_service.dart';
import '../services/bookmarks_provider.dart';
import '../theme/app_theme.dart';
import 'reader_screen.dart';

class BookmarksScreen extends StatelessWidget {
  const BookmarksScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final bookmarks = context.watch<BookmarksProvider>();
    final strings = AppStrings.fromContext(context);

    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: Column(
          children: [
            _TopBar(
              showDelete: bookmarks.bookmarks.isNotEmpty,
              onDeleteAll: () => _confirmClear(context, bookmarks, strings),
            ),
            Expanded(
              child: bookmarks.bookmarks.isEmpty
                  ? _Empty(strings: strings)
                  : ListView.separated(
                      padding: const EdgeInsets.fromLTRB(14, 8, 14, 100),
                      itemCount: bookmarks.bookmarks.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 10),
                      itemBuilder: (_, i) {
                        final b = bookmarks.bookmarks[i];
                        return _BookmarkCard(
                          bookmark: b,
                          onOpen: () => _open(context, b),
                          onRemove: () => bookmarks.remove(b.chapterIndex),
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _open(BuildContext context, Bookmark b) async {
    final book = await BookService.loadBook();
    final idx = book.chapters.indexWhere((c) => c.index == b.chapterIndex);
    if (idx < 0 || !context.mounted) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => ReaderScreen(
          chapters: book.chapters,
          initialChapterIndex: idx,
        ),
      ),
    );
  }

  Future<void> _confirmClear(
      BuildContext context, BookmarksProvider p, AppStrings s) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: context.cardBg,
        title: Text(s.deleteAllConfirm),
        content: Text(s.deleteAllMessage),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: Text(s.cancel),
          ),
          TextButton(
            style: TextButton.styleFrom(foregroundColor: Colors.red.shade400),
            onPressed: () => Navigator.pop(ctx, true),
            child: Text(s.delete),
          ),
        ],
      ),
    );
    if (ok == true) await p.clearAll();
  }
}

class _TopBar extends StatelessWidget {
  final bool showDelete;
  final VoidCallback onDeleteAll;

  const _TopBar({
    required this.showDelete,
    required this.onDeleteAll,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(18, 10, 14, 10),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'المحفوظات',
                  textDirection: TextDirection.rtl,
                  style: GoogleFonts.amiri(
                    fontSize: 19,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ],
            ),
          ),
          if (showDelete)
            Material(
              color: context.cardBg,
              shape: const CircleBorder(),
              child: InkWell(
                customBorder: const CircleBorder(),
                onTap: onDeleteAll,
                child: SizedBox(
                  width: 40,
                  height: 40,
                  child: Icon(Icons.delete_outline,
                      size: 19, color: context.goldAccent),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _Empty extends StatelessWidget {
  final AppStrings strings;
  const _Empty({required this.strings});

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.bookmark_border, size: 56, color: context.textDim),
            const SizedBox(height: 14),
            Text(
              strings.noFavorites,
              style: GoogleFonts.inter(
                fontSize: 15,
                fontWeight: FontWeight.w500,
                color: context.textMuted,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              strings.noFavoritesHint,
              textAlign: TextAlign.center,
              style: GoogleFonts.inter(
                fontSize: 12,
                color: context.textDim,
                height: 1.5,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _BookmarkCard extends StatelessWidget {
  final Bookmark bookmark;
  final VoidCallback onOpen;
  final VoidCallback onRemove;

  const _BookmarkCard({
    required this.bookmark,
    required this.onOpen,
    required this.onRemove,
  });

  @override
  Widget build(BuildContext context) {
    final locale = Localizations.localeOf(context).languageCode;
    final date =
        DateFormat.yMMMMd(locale).format(bookmark.createdAt);

    return Dismissible(
      key: ValueKey('bm-${bookmark.chapterIndex}'),
      direction: DismissDirection.endToStart,
      background: Container(
        alignment: Alignment.centerRight,
        padding: const EdgeInsets.symmetric(horizontal: 22),
        decoration: BoxDecoration(
          color: Colors.red.shade400,
          borderRadius: BorderRadius.circular(AppRadius.lg),
        ),
        child: const Icon(Icons.delete, color: Colors.white),
      ),
      onDismissed: (_) => onRemove(),
      child: Material(
        color: context.cardBg,
        borderRadius: BorderRadius.circular(AppRadius.lg),
        child: InkWell(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          onTap: onOpen,
          child: Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(AppRadius.lg),
              border: Border(
                right: BorderSide(
                  color: context.goldAccent,
                  width: 3,
                ),
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(
                  bookmark.chapterTitle,
                  textDirection: TextDirection.rtl,
                  style: GoogleFonts.amiri(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  bookmark.snippet,
                  textDirection: TextDirection.rtl,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.amiri(
                    fontSize: 13,
                    color: context.textMuted,
                    height: 1.7,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  date,
                  style: GoogleFonts.inter(
                    fontSize: 10,
                    color: context.textDim,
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
