import 'dart:async';
import 'dart:convert';

import 'package:http/http.dart' as http;

import '../../services/bluetooth/ble_packet.dart';

/// A single field snapshot from ThingSpeak.
class ThingSpeakEntry {
  final DateTime createdAt;
  final int      entryId;
  final Map<String, String?> fields; // field1 … field8

  const ThingSpeakEntry({
    required this.createdAt,
    required this.entryId,
    required this.fields,
  });

  factory ThingSpeakEntry.fromJson(Map<String, dynamic> json) {
    final fields = <String, String?>{};
    for (var i = 1; i <= 8; i++) {
      final key = 'field$i';
      if (json.containsKey(key)) fields[key] = json[key] as String?;
    }
    return ThingSpeakEntry(
      createdAt: DateTime.parse(json['created_at'] as String),
      entryId:   json['entry_id'] as int,
      fields:    fields,
    );
  }

  /// Convenience helpers for posture chair fields.
  double? get leftPressure  => double.tryParse(fields['field1'] ?? '');
  double? get rightPressure => double.tryParse(fields['field2'] ?? '');
  double? get backPressure  => double.tryParse(fields['field3'] ?? '');
  double? get neckPressure  => double.tryParse(fields['field4'] ?? '');

  /// Converts this entry into a [BlePacket] so the rest of the app
  /// (sensor_provider, session_provider, posture classifier, etc.) can consume
  /// ThingSpeak data through the same pipeline as BLE data.
  BlePacket toBlePacket() => BlePacket(
    left:       leftPressure?.round()  ?? 0,
    right:      rightPressure?.round() ?? 0,
    back:       backPressure?.round()  ?? 0,
    neck:       neckPressure?.round()  ?? 0,
    receivedAt: createdAt,
  );
}

/// Polls the ThingSpeak REST API on a fixed interval and emits the latest
/// entry as a broadcast stream.
class ThingSpeakService {
  final String channelId;
  final String readApiKey;
  final Duration pollInterval;

  ThingSpeakService({
    required this.channelId,
    required this.readApiKey,
    this.pollInterval = const Duration(seconds: 15),
  });

  final _controller = StreamController<ThingSpeakEntry>.broadcast();
  Timer?  _timer;
  bool    _running = false;

  Stream<ThingSpeakEntry> get stream => _controller.stream;

  static const _baseUrl = 'https://api.thingspeak.com';

  void start() {
    if (_running) return;
    _running = true;
    _fetch(); // fetch immediately on start
    _timer = Timer.periodic(pollInterval, (_) => _fetch());
  }

  void stop() {
    _running = false;
    _timer?.cancel();
    _timer = null;
  }

  Future<void> _fetch() async {
    try {
      final uri = Uri.parse(
        '$_baseUrl/channels/$channelId/feeds/last.json'
        '?api_key=$readApiKey',
      );
      final response = await http.get(uri).timeout(const Duration(seconds: 10));
      if (response.statusCode == 200) {
        final json = jsonDecode(response.body) as Map<String, dynamic>;
        if (!_controller.isClosed) {
          _controller.add(ThingSpeakEntry.fromJson(json));
        }
      }
    } catch (_) {
      // Silently ignore network errors — UI shows last known value.
    }
  }

  void dispose() {
    stop();
    _controller.close();
  }
}
