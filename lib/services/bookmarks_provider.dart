import 'package:flutter/foundation.dart';
import '../models/bookmark.dart';
import 'storage_service.dart';

class BookmarksProvider extends ChangeNotifier {
  List<Bookmark> _bookmarks = [];
  bool _loaded = false;

  List<Bookmark> get bookmarks => List.unmodifiable(_bookmarks);
  bool get isLoaded => _loaded;

  Future<void> load() async {
    _bookmarks = await StorageService.loadBookmarks();
    _bookmarks.sort((a, b) => b.createdAt.compareTo(a.createdAt));
    _loaded = true;
    notifyListeners();
  }

  bool isBookmarked(int chapterIndex) {
    return _bookmarks.any((b) => b.chapterIndex == chapterIndex);
  }

  Future<void> toggle({
    required int chapterIndex,
    required String chapterTitle,
    required String snippet,
  }) async {
    final existing =
        _bookmarks.indexWhere((b) => b.chapterIndex == chapterIndex);
    if (existing >= 0) {
      _bookmarks.removeAt(existing);
    } else {
      _bookmarks.insert(
        0,
        Bookmark(
          chapterIndex: chapterIndex,
          chapterTitle: chapterTitle,
          snippet: snippet,
          createdAt: DateTime.now(),
        ),
      );
    }
    await StorageService.saveBookmarks(_bookmarks);
    notifyListeners();
  }

  Future<void> remove(int chapterIndex) async {
    _bookmarks.removeWhere((b) => b.chapterIndex == chapterIndex);
    await StorageService.saveBookmarks(_bookmarks);
    notifyListeners();
  }

  Future<void> clearAll() async {
    _bookmarks.clear();
    await StorageService.saveBookmarks(_bookmarks);
    notifyListeners();
  }
}
