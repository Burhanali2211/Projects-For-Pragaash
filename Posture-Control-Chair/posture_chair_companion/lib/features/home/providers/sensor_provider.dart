import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/providers/posture_thresholds_provider.dart';
import '../../../core/utils/posture_classifier.dart';
import '../../../services/bluetooth/ble_packet.dart';
import 'active_data_provider.dart';

/// Latest packet — comes from whichever data source is currently active
/// (BLE or ThingSpeak), transparent to all consumers.
final latestPacketProvider = Provider<BlePacket?>((ref) {
  return ref.watch(activeDataProvider).latestPacket;
});

/// Derived posture label from the latest packet using current thresholds.
final currentPostureProvider = Provider<PostureLabel>((ref) {
  final packet = ref.watch(latestPacketProvider);
  if (packet == null) return PostureLabel.unknown;
  final thresholds = ref.watch(postureThresholdsProvider);
  return PostureClassifier.classify(
    packet.left,
    packet.right,
    packet.back,
    neck:         packet.neck,
    backMin:      thresholds.backPressureMin,
    imbalanceMax: thresholds.sideImbalanceMax,
    neckMax:      thresholds.neckPressureMax,
  );
});
