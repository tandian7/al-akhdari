import 'dart:convert';
import 'package:flutter/services.dart';
import '../models/chapter.dart';
import 'arabic_text.dart';

class BookService {
  static Book? _cached;

  static Future<Book> loadBook() async {
    if (_cached != null) return _cached!;
    final raw = await rootBundle.loadString('assets/data/book.json');
    final json = jsonDecode(raw) as Map<String, dynamic>;
    final book = Book.fromJson(json);
    _cached = Book(
      metadata: book.metadata,
      chapters: book.chapters.map((chapter) {
        if (chapter.index != 1) return chapter;
        final cleanedSubsections = chapter.subsections.asMap().entries.map((entry) {
          final subsection = entry.value;
          return Subsection(
            index: subsection.index,
            marker: subsection.marker,
            startOffset: subsection.startOffset,
            endOffset: subsection.endOffset,
            content: entry.key == 0
                ? ArabicText.trimIntroductionCover(subsection.content)
                : subsection.content,
          );
        }).toList();

        return Chapter(
          index: chapter.index,
          title: chapter.title,
          marker: chapter.marker,
          startOffset: chapter.startOffset,
          endOffset: chapter.endOffset,
          length: chapter.length,
          content: ArabicText.trimIntroductionCover(chapter.content),
          subsections: cleanedSubsections,
        );
      }).toList(),
    );
    return _cached!;
  }
}
