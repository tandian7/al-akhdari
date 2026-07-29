class Bookmark {
  final int chapterIndex;
  final String chapterTitle;
  final String snippet;
  final DateTime createdAt;

  const Bookmark({
    required this.chapterIndex,
    required this.chapterTitle,
    required this.snippet,
    required this.createdAt,
  });

  Map<String, dynamic> toJson() => {
        'chapter_index': chapterIndex,
        'chapter_title': chapterTitle,
        'snippet': snippet,
        'created_at': createdAt.toIso8601String(),
      };

  factory Bookmark.fromJson(Map<String, dynamic> json) {
    return Bookmark(
      chapterIndex: json['chapter_index'] as int,
      chapterTitle: json['chapter_title'] as String,
      snippet: json['snippet'] as String,
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }
}

enum HighlightColor { yellow, green, blue, pink }

extension HighlightColorExt on HighlightColor {
  String get id => name;

  static HighlightColor fromId(String id) {
    return HighlightColor.values.firstWhere(
      (c) => c.name == id,
      orElse: () => HighlightColor.yellow,
    );
  }
}

class HighlightMark {
  final int chapterIndex;
  final int subsectionIndex;
  final int start; // offset relatif au content de la sous-section
  final int end;
  final HighlightColor color;
  final DateTime createdAt;

  const HighlightMark({
    required this.chapterIndex,
    required this.subsectionIndex,
    required this.start,
    required this.end,
    required this.color,
    required this.createdAt,
  });

  Map<String, dynamic> toJson() => {
        'chapter_index': chapterIndex,
        'subsection_index': subsectionIndex,
        'start': start,
        'end': end,
        'color': color.id,
        'created_at': createdAt.toIso8601String(),
      };

  factory HighlightMark.fromJson(Map<String, dynamic> json) {
    return HighlightMark(
      chapterIndex: json['chapter_index'] as int,
      subsectionIndex: json['subsection_index'] as int,
      start: json['start'] as int,
      end: json['end'] as int,
      color: HighlightColorExt.fromId(json['color'] as String),
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }

  String get uniqueKey =>
      '$chapterIndex-$subsectionIndex-$start-$end-${color.id}';
}
