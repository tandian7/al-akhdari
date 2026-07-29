import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'screens/home_screen.dart';
import 'services/bookmarks_provider.dart';
import 'services/highlights_provider.dart';
import 'services/settings_provider.dart';
import 'theme/app_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Future.wait([
    initializeDateFormatting('fr_FR', null),
    initializeDateFormatting('ar', null),
    initializeDateFormatting('en_US', null),
  ]);

  final settings = SettingsProvider();
  final bookmarks = BookmarksProvider();
  final highlights = HighlightsProvider();
  await Future.wait([
    settings.load(),
    bookmarks.load(),
    highlights.load(),
  ]);

  runApp(MatnApp(
    settings: settings,
    bookmarks: bookmarks,
    highlights: highlights,
  ));
}

class MatnApp extends StatelessWidget {
  final SettingsProvider settings;
  final BookmarksProvider bookmarks;
  final HighlightsProvider highlights;

  const MatnApp({
    super.key,
    required this.settings,
    required this.bookmarks,
    required this.highlights,
  });

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider.value(value: settings),
        ChangeNotifierProvider.value(value: bookmarks),
        ChangeNotifierProvider.value(value: highlights),
      ],
      child: Consumer<SettingsProvider>(
        builder: (context, s, _) {
          return MaterialApp(
            title: 'Al-Akhday - الأخضري',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.light(),
            darkTheme: AppTheme.dark(),
            themeMode: s.themeMode,
            locale: s.language.locale,
            supportedLocales: const [
              Locale('fr'),
              Locale('ar'),
              Locale('en'),
            ],
            localizationsDelegates: const [
              GlobalMaterialLocalizations.delegate,
              GlobalWidgetsLocalizations.delegate,
              GlobalCupertinoLocalizations.delegate,
            ],
            builder: (context, child) {
              // Force la direction du texte en fonction de la langue
              // (les icônes Material sont déjà auto-flip via textDirection)
              return Directionality(
                textDirection: s.language.direction,
                child: child!,
              );
            },
            home: const HomeScreen(),
          );
        },
      ),
    );
  }
}
