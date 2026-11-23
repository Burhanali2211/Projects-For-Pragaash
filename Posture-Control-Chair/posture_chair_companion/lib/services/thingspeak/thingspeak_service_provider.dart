import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/constants/thingspeak_constants.dart';
import '../../core/providers/thingspeak_provider.dart';
import 'thingspeak_service.dart';

/// Provides a running [ThingSpeakService] when the toggle is ON,
/// null when OFF. Credentials come from [ThingSpeakConstants].
final thingSpeakServiceProvider = Provider<ThingSpeakService?>((ref) {
  final enabled = ref.watch(thingSpeakProvider);
  if (!enabled) return null;

  final service = ThingSpeakService(
    channelId:    ThingSpeakConstants.channelId,
    readApiKey:   ThingSpeakConstants.readApiKey,
    pollInterval: const Duration(
      seconds: ThingSpeakConstants.pollIntervalSeconds,
    ),
  );
  service.start();

  ref.onDispose(service.dispose);
  return service;
});
