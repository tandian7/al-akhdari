class Subsection {
  final int index;
  final String? marker;
  final int startOffset;
  final int endOffset;
  final String content;

  const Subsection({
    required this.index,
    required this.marker,
    required this.startOffset,
    required this.endOffset,
    required this.content,
  });

  factory Subsection.fromJson(Map<String, dynamic> json) {
    return Subsection(
      index: json['index'] as int,
      marker: json['marker'] as String?,
      startOffset: json['start_offset'] as int,
      endOffset: json['end_offset'] as int,
      content: (json['content'] as String),
    );
  }

  /// Label court à afficher dans un chip. Utilise le marker s'il existe,
  /// sinon le numéro de section.
  String chipLabel() {
    final m = marker?.trim();
    if (m == null || m.isEmpty) return '$index';
    // Retirer ponctuation finale décorative
    return m.replaceAll(RegExp(r'[:\s]+$'), '');
  }
}

class Chapter {
  final int index;
  final String title;
  final String? marker;
  final int startOffset;
  final int endOffset;
  final int length;
  final String content;
  final List<Subsection> subsections;

  const Chapter({
    required this.index,
    required this.title,
    required this.marker,
    required this.startOffset,
    required this.endOffset,
    required this.length,
    required this.content,
    required this.subsections,
  });

  factory Chapter.fromJson(Map<String, dynamic> json) {
    return Chapter(
      index: json['index'] as int,
      title: json['title'] as String,
      marker: json['marker'] as String?,
      startOffset: json['start_offset'] as int,
      endOffset: json['end_offset'] as int,
      length: json['length'] as int,
      content: json['content'] as String,
      subsections: (json['subsections'] as List)
          .map((s) => Subsection.fromJson(s as Map<String, dynamic>))
          .toList(),
    );
  }
}

class BookMetadata {
  final String title;
  final String author;
  final String authorDeath;
  final String category;
  final String source;
  final String sourceUrl;
  final int totalPages;
  final int chapterCount;

  const BookMetadata({
    required this.title,
    required this.author,
    required this.authorDeath,
    required this.category,
    required this.source,
    required this.sourceUrl,
    required this.totalPages,
    required this.chapterCount,
  });

  factory BookMetadata.fromJson(Map<String, dynamic> json) {
    return BookMetadata(
      title: json['title'] as String,
      author: json['author'] as String,
      authorDeath: json['author_death'] as String,
      category: json['category'] as String,
      source: json['source'] as String,
      sourceUrl: json['source_url'] as String,
      totalPages: json['total_pages'] as int,
      chapterCount: json['chapter_count'] as int,
    );
  }
}

class Book {
  final BookMetadata metadata;
  final List<Chapter> chapters;

  const Book({required this.metadata, required this.chapters});

  factory Book.fromJson(Map<String, dynamic> json) {
    return Book(
      metadata: BookMetadata.fromJson(json['metadata']),
      chapters: (json['chapters'] as List)
          .map((c) => Chapter.fromJson(c as Map<String, dynamic>))
          .toList(),
    );
  }
}
