import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/providers/thingspeak_provider.dart';
import '../../../services/bluetooth/ble_packet.dart';
import '../../../services/bluetooth/bluetooth_service_provider.dart';
import '../../../services/thingspeak/thingspeak_service_provider.dart';

/// Describes which source is currently feeding data.
enum DataSource { bluetooth, thingSpeak, none }

/// Unified snapshot: latest packet + source metadata.
class ActiveDataState {
  final BlePacket?   latestPacket;
  final DataSource   source;
  final bool         isReceiving;

  const ActiveDataState({
    this.latestPacket,
    this.source      = DataSource.none,
    this.isReceiving = false,
  });

  ActiveDataState copyWith({
    BlePacket?  latestPacket,
    DataSource? source,
    bool?       isReceiving,
  }) => ActiveDataState(
    latestPacket: latestPacket ?? this.latestPacket,
    source:       source       ?? this.source,
    isReceiving:  isReceiving  ?? this.isReceiving,
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Intermediate stream providers — one per source.
// ─────────────────────────────────────────────────────────────────────────────

/// Raw BLE packet stream (unchanged from original sensor_provider).
final _blePacketStreamProvider = StreamProvider<BlePacket>((ref) {
  final service = ref.watch(bluetoothServiceProvider);
  return service.packets;
});

/// ThingSpeak entries converted to BlePackets.
final _tsPacketStreamProvider = StreamProvider<BlePacket>((ref) {
  final service = ref.watch(thingSpeakServiceProvider);
  if (service == null) return const Stream.empty();
  return service.stream.map((e) => e.toBlePacket());
});

// ─────────────────────────────────────────────────────────────────────────────
// Unified active-data provider
// ─────────────────────────────────────────────────────────────────────────────

/// Returns the latest [ActiveDataState] from whichever source is active.
///
/// When ThingSpeak is enabled the BLE stream is ignored (and vice-versa),
/// so both [ConnectionCard] and [SensorValuesCard] update from one place.
final activeDataProvider = Provider<ActiveDataState>((ref) {
  final tsEnabled = ref.watch(thingSpeakProvider);

  if (tsEnabled) {
    final tsPacket = ref.watch(_tsPacketStreamProvider).valueOrNull;
    return ActiveDataState(
      latestPacket: tsPacket,
      source:       DataSource.thingSpeak,
      isReceiving:  tsPacket != null,
    );
  }

  final blePacket = ref.watch(_blePacketStreamProvider).valueOrNull;
  return ActiveDataState(
    latestPacket: blePacket,
    source:       DataSource.bluetooth,
    isReceiving:  blePacket != null,
  );
});
