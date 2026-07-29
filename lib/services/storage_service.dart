import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/bookmark.dart';

class StorageService {
  static const String _kBookmarks = 'bookmarks';
  static const String _kHighlights = 'highlights';

  // ----- Bookmarks -----

  static Future<List<Bookmark>> loadBookmarks() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getStringList(_kBookmarks) ?? [];
    return raw
        .map((s) => Bookmark.fromJson(jsonDecode(s) as Map<String, dynamic>))
        .toList();
  }

  static Future<void> saveBookmarks(List<Bookmark> bookmarks) async {
    final prefs = await SharedPreferences.getInstance();
    final raw = bookmarks.map((b) => jsonEncode(b.toJson())).toList();
    await prefs.setStringList(_kBookmarks, raw);
  }

  // ----- Highlights -----

  static Future<List<HighlightMark>> loadHighlights() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getStringList(_kHighlights) ?? [];
    return raw
        .map((s) =>
            HighlightMark.fromJson(jsonDecode(s) as Map<String, dynamic>))
        .toList();
  }

  static Future<void> saveHighlights(List<HighlightMark> highlights) async {
    final prefs = await SharedPreferences.getInstance();
    final raw = highlights.map((h) => jsonEncode(h.toJson())).toList();
    await prefs.setStringList(_kHighlights, raw);
  }
}
