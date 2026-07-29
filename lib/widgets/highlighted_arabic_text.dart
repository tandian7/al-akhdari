import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/bookmark.dart';
import '../theme/app_theme.dart';

/// Segment de texte produit par le parseur.
enum _SegKind { normal, autoHl }

class _Segment {
  final int start;
  final int end;
  final _SegKind kind;
  _Segment(this.start, this.end, this.kind);
}

/// Parse le texte pour détecter :
///   - les parenthèses `(...)`
///   - les mots-clés فَصْلٌ et بَابٌ (avec ou sans tashkīl)
///
/// Retourne une liste de segments [start, end) couvrant l'intégralité du texte.
/// Complexité : O(n) sur la longueur du texte.
List<_Segment> _parseAutoHighlights(String text) {
  // Pattern :
  //   - groupe 1 : parenthèses (matched non-greedy)
  //   - groupe 2 : فَصْل ou بَاب, éventuellement suivi de : ou tashkīl final
  //     On accepte les diacritiques arabes entre chaque lettre de base.
  final pattern = RegExp(
    // Parenthèses (le contenu ne doit pas contenir de parenthèse)
    r'\([^()]*\)'
    r'|'
    // فَصْلٌ : lettres ف ص ل avec diacritiques optionnels entre/après
    r'ف[\u064B-\u065F\u0670]*ص[\u064B-\u065F\u0670]*ل[\u064B-\u065F\u0670]*'
    r'|'
    // بَابٌ : lettres ب ا ب
    r'ب[\u064B-\u065F\u0670]*ا[\u064B-\u065F\u0670]*ب[\u064B-\u065F\u0670]*',
  );

  final segments = <_Segment>[];
  int cursor = 0;

  for (final match in pattern.allMatches(text)) {
    // Vérification stricte pour éviter les faux positifs sur فَصْلٌ/بَابٌ :
    // le mot doit être au début du texte ou précédé d'un espace/ponctuation/newline.
    bool accept = true;
    final matched = match.group(0)!;
    if (!matched.startsWith('(')) {
      if (match.start > 0) {
        final prev = text[match.start - 1];
        // Accepter uniquement si précédé d'un caractère non-lettre arabe
        final isArabicLetter = RegExp(r'[\u0600-\u06FF]').hasMatch(prev);
        if (isArabicLetter && prev != ' ' && prev != '\n') {
          accept = false;
        }
      }
    }
    if (!accept) continue;

    if (match.start > cursor) {
      segments.add(_Segment(cursor, match.start, _SegKind.normal));
    }
    segments.add(_Segment(match.start, match.end, _SegKind.autoHl));
    cursor = match.end;
  }
  if (cursor < text.length) {
    segments.add(_Segment(cursor, text.length, _SegKind.normal));
  }
  return segments;
}

/// Insère un saut de ligne avant chaque parenthèse ouvrante et avant فَصْلٌ/بَابٌ
/// s'il n'y en a pas déjà un. Retourne le texte modifié ET un mapping
/// qui permet de convertir un offset du texte original vers le nouveau texte.
///
/// Mapping : `mapOrigToNew[i]` = position dans le nouveau texte correspondant
/// à la position `i` de l'original.
class _PreprocessResult {
  final String text;
  final List<int> origToNew; // longueur = original.length + 1

  _PreprocessResult(this.text, this.origToNew);
}

_PreprocessResult _preprocess(String original) {
  final buffer = StringBuffer();
  final origToNew = List<int>.filled(original.length + 1, 0);

  // Positions (dans original) où il faut insérer un \n avant.
  final insertBefore = <int>{};

  // Parenthèses ouvrantes
  for (int i = 0; i < original.length; i++) {
    if (original[i] == '(') {
      insertBefore.add(i);
    }
  }

  // فَصْل / بَاب : réutilise le même regex que l'auto-highlight
  final keywordPattern = RegExp(
    r'ف[\u064B-\u065F\u0670]*ص[\u064B-\u065F\u0670]*ل[\u064B-\u065F\u0670]*'
    r'|'
    r'ب[\u064B-\u065F\u0670]*ا[\u064B-\u065F\u0670]*ب[\u064B-\u065F\u0670]*',
  );
  for (final m in keywordPattern.allMatches(original)) {
    // Même vérif que parse : mot délimité
    if (m.start > 0) {
      final prev = original[m.start - 1];
      final isArabicLetter = RegExp(r'[\u0600-\u06FF]').hasMatch(prev);
      if (isArabicLetter && prev != ' ' && prev != '\n') continue;
    }
    insertBefore.add(m.start);
  }

  for (int i = 0; i < original.length; i++) {
    origToNew[i] = buffer.length;
    // Ne pas insérer de \n au tout début
    if (insertBefore.contains(i) && i > 0) {
      final prev = buffer.isEmpty ? '' : buffer.toString()[buffer.length - 1];
      if (prev != '\n') {
        buffer.write('\n');
      }
    }
    buffer.write(original[i]);
  }
  origToNew[original.length] = buffer.length;

  return _PreprocessResult(buffer.toString(), origToNew);
}

/// Widget principal de rendu du texte arabe avec surlignage auto + manuel.
///
/// Le texte est :
///   1. Prétraité : \n avant parenthèses et avant فَصْلٌ / بَابٌ
///   2. Segmenté en runs [normal, auto-highlighted, manual-highlighted]
///   3. Rendu via un SelectableText.rich
///
/// Les highlights manuels sont passés en paramètre. Leur offsets sont relatifs
/// au texte original (pas au texte prétraité) : on convertit via origToNew.
///
/// Quand l'utilisateur sélectionne du texte et valide une couleur, on renvoie
/// via [onRequestHighlight] les offsets *dans le texte original*.
class HighlightedArabicText extends StatelessWidget {
  final String text;
  final double fontSize;
  final bool autoHighlight;
  final List<HighlightMark> manualHighlights;
  final void Function(int origStart, int origEnd, HighlightColor color)?
      onRequestHighlight;
  final void Function(HighlightMark mark)? onRemoveHighlight;

  const HighlightedArabicText({
    super.key,
    required this.text,
    required this.fontSize,
    required this.autoHighlight,
    this.manualHighlights = const [],
    this.onRequestHighlight,
    this.onRemoveHighlight,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = context.isDark;
    final baseColor = isDark ? AppColors.darkText : AppColors.lightText;

    // Étape 1 : prétraitement (\n avant ( et mots-clés)
    final prep = _preprocess(text);
    final processed = prep.text;

    // Étape 2 : segments auto-highlight sur le texte prétraité
    final autoSegs = autoHighlight
        ? _parseAutoHighlights(processed)
        : [_Segment(0, processed.length, _SegKind.normal)];

    // Étape 3 : projeter les highlights manuels (offsets originaux) vers processed
    final mappedManual = manualHighlights.map((h) {
      final newStart = prep.origToNew[h.start.clamp(0, text.length)];
      final newEnd = prep.origToNew[h.end.clamp(0, text.length)];
      return _ManualMapped(h, newStart, newEnd);
    }).toList()
      ..sort((a, b) => a.newStart.compareTo(b.newStart));

    // Étape 4 : construire une liste finale de "runs" en fusionnant segments auto + manuels.
    // Les manuels ont priorité et se superposent à l'auto : on découpe chaque auto-seg
    // par les bornes des manuels.
    final runs = <_Run>[];
    for (final seg in autoSegs) {
      // Trouver les manuels qui intersectent ce segment
      int pos = seg.start;
      final relevant = mappedManual
          .where((m) => m.newEnd > seg.start && m.newStart < seg.end)
          .toList();
      for (final m in relevant) {
        final mStart = m.newStart.clamp(seg.start, seg.end);
        final mEnd = m.newEnd.clamp(seg.start, seg.end);
        if (mStart > pos) {
          runs.add(_Run(pos, mStart, seg.kind, null));
        }
        runs.add(_Run(mStart, mEnd, seg.kind, m.mark));
        pos = mEnd;
      }
      if (pos < seg.end) {
        runs.add(_Run(pos, seg.end, seg.kind, null));
      }
    }

    // Étape 5 : construire les TextSpans
    final baseStyle = GoogleFonts.amiri(
      fontSize: fontSize,
      height: 2.0,
      color: baseColor,
    );

    final spans = <InlineSpan>[];
    for (final run in runs) {
      final content = processed.substring(run.start, run.end);
      TextStyle style = baseStyle;
      GestureRecognizer? recognizer;

      if (run.manualMark != null) {
        final mark = run.manualMark!;
        final bg = _manualBg(mark.color);
        final fg = _manualFg(mark.color);
        style = baseStyle.copyWith(
          backgroundColor: bg,
          color: fg,
          fontWeight: FontWeight.w600,
        );
        if (onRemoveHighlight != null) {
          recognizer = LongPressGestureRecognizer()
            ..onLongPress = () => onRemoveHighlight!(mark);
        }
      } else if (run.kind == _SegKind.autoHl) {
        style = baseStyle.copyWith(
          backgroundColor: AppColors.autoHlBg,
          color: AppColors.autoHlFg,
          fontWeight: FontWeight.w700,
        );
      }

      spans.add(TextSpan(
        text: content,
        style: style,
        recognizer: recognizer,
      ));
    }

    return SelectableText.rich(
      TextSpan(style: baseStyle, children: spans),
      textDirection: TextDirection.rtl,
      textAlign: TextAlign.justify,
      contextMenuBuilder: (ctx, editableTextState) {
        return _HighlightContextMenu(
          editableTextState: editableTextState,
          onPickColor: (color) {
            final sel = editableTextState.textEditingValue.selection;
            if (!sel.isValid || sel.isCollapsed) return;
            final startNew = sel.start;
            final endNew = sel.end;
            // Convertir les offsets "processed" vers les offsets originaux
            final origStart = _mapProcessedToOrig(startNew, prep.origToNew);
            final origEnd = _mapProcessedToOrig(endNew, prep.origToNew);
            onRequestHighlight?.call(origStart, origEnd, color);
            editableTextState.hideToolbar();
          },
        );
      },
    );
  }

  static Color _manualBg(HighlightColor c) {
    switch (c) {
      case HighlightColor.yellow:
        return AppColors.hlYellow;
      case HighlightColor.green:
        return AppColors.hlGreen;
      case HighlightColor.blue:
        return AppColors.hlBlue;
      case HighlightColor.pink:
        return AppColors.hlPink;
    }
  }

  static Color _manualFg(HighlightColor c) {
    switch (c) {
      case HighlightColor.yellow:
        return AppColors.hlYellowFg;
      case HighlightColor.green:
        return AppColors.hlGreenFg;
      case HighlightColor.blue:
        return AppColors.hlBlueFg;
      case HighlightColor.pink:
        return AppColors.hlPinkFg;
    }
  }

  /// Recherche binaire inverse pour retrouver un offset original à partir
  /// d'un offset "processed".
  int _mapProcessedToOrig(int processedOffset, List<int> origToNew) {
    int lo = 0;
    int hi = origToNew.length - 1;
    while (lo < hi) {
      final mid = (lo + hi) ~/ 2;
      if (origToNew[mid] < processedOffset) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    return lo;
  }
}

class _Run {
  final int start;
  final int end;
  final _SegKind kind;
  final HighlightMark? manualMark;
  _Run(this.start, this.end, this.kind, this.manualMark);
}

class _ManualMapped {
  final HighlightMark mark;
  final int newStart;
  final int newEnd;
  _ManualMapped(this.mark, this.newStart, this.newEnd);
}

/// Menu contextuel affiché quand l'utilisateur sélectionne du texte.
class _HighlightContextMenu extends StatelessWidget {
  final EditableTextState editableTextState;
  final void Function(HighlightColor) onPickColor;

  const _HighlightContextMenu({
    required this.editableTextState,
    required this.onPickColor,
  });

  @override
  Widget build(BuildContext context) {
    final anchors = editableTextState.contextMenuAnchors;
    final bg = context.isDark ? AppColors.darkCardElevated : AppColors.lightCard;

    return AdaptiveTextSelectionToolbar(
      anchors: anchors,
      children: [
        Container(
          margin: const EdgeInsets.symmetric(horizontal: 4),
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(
            color: bg,
            borderRadius: BorderRadius.circular(AppRadius.lg),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.3),
                blurRadius: 16,
                offset: const Offset(0, 4),
              ),
            ],
            border: Border.all(
              color: context.goldAccent.withValues(alpha: 0.2),
              width: 1,
            ),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              _Swatch(
                  color: AppColors.hlYellow,
                  onTap: () => onPickColor(HighlightColor.yellow)),
              _Swatch(
                  color: AppColors.hlGreen,
                  onTap: () => onPickColor(HighlightColor.green)),
              _Swatch(
                  color: AppColors.hlBlue,
                  onTap: () => onPickColor(HighlightColor.blue)),
              _Swatch(
                  color: AppColors.hlPink,
                  onTap: () => onPickColor(HighlightColor.pink)),
            ],
          ),
        ),
      ],
    );
  }
}

class _Swatch extends StatelessWidget {
  final Color color;
  final VoidCallback onTap;
  const _Swatch({required this.color, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4),
      child: Material(
        color: color,
        shape: const CircleBorder(),
        child: InkWell(
          onTap: onTap,
          customBorder: const CircleBorder(),
          child: const SizedBox(width: 36, height: 36),
        ),
      ),
    );
  }
}
