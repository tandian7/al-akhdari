import 'package:flutter/foundation.dart';
import '../models/bookmark.dart';
import 'storage_service.dart';

class HighlightsProvider extends ChangeNotifier {
  List<HighlightMark> _highlights = [];
  bool _loaded = false;

  bool get isLoaded => _loaded;

  Future<void> load() async {
    _highlights = await StorageService.loadHighlights();
    _loaded = true;
    notifyListeners();
  }

  /// Récupère les marqueurs d'une sous-section donnée, triés par offset de début.
  List<HighlightMark> forSubsection({
    required int chapterIndex,
    required int subsectionIndex,
  }) {
    final list = _highlights
        .where((h) =>
            h.chapterIndex == chapterIndex &&
            h.subsectionIndex == subsectionIndex)
        .toList();
    list.sort((a, b) => a.start.compareTo(b.start));
    return list;
  }

  Future<void> add(HighlightMark mark) async {
    _highlights.add(mark);
    await StorageService.saveHighlights(_highlights);
    notifyListeners();
  }

  Future<void> remove(HighlightMark mark) async {
    _highlights.removeWhere((h) => h.uniqueKey == mark.uniqueKey);
    await StorageService.saveHighlights(_highlights);
    notifyListeners();
  }

  Future<void> removeAt({
    required int chapterIndex,
    required int subsectionIndex,
    required int start,
    required int end,
  }) async {
    _highlights.removeWhere((h) =>
        h.chapterIndex == chapterIndex &&
        h.subsectionIndex == subsectionIndex &&
        h.start == start &&
        h.end == end);
    await StorageService.saveHighlights(_highlights);
    notifyListeners();
  }

  Future<void> clearAll() async {
    _highlights.clear();
    await StorageService.saveHighlights(_highlights);
    notifyListeners();
  }
}
