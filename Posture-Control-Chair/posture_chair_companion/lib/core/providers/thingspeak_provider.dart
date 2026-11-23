import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Persists only the on/off toggle for the ThingSpeak live stream.
/// Credentials are hard-coded in [ThingSpeakConstants].
class ThingSpeakNotifier extends StateNotifier<bool> {
  static const _key = 'ts_enabled';

  ThingSpeakNotifier() : super(false) {
    _init();
  }

  Future<void> _init() async {
    final prefs = await SharedPreferences.getInstance();
    if (mounted) state = prefs.getBool(_key) ?? false;
  }

  Future<void> setEnabled(bool value) async {
    state = value;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_key, value);
  }
}

final thingSpeakProvider =
    StateNotifierProvider<ThingSpeakNotifier, bool>(
      (_) => ThingSpeakNotifier(),
    );
