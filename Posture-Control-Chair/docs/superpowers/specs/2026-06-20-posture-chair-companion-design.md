# Posture Control Chair Companion — Design Spec

**Date:** 2026-06-20  
**Status:** Approved  
**Platform:** Android only  

---

## Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Platform | Android only | Simplest BLE path with flutter_blue_plus |
| BLE Protocol | Placeholder UUIDs + JSON packet | Swap when ESP32 firmware ready |
| Posture Classification | App-side rules | Configurable thresholds, no firmware dependency |

---

## Architecture

Feature-first folder structure. Strict layer separation: UI → Providers → Services/DB → Models.

```
lib/
├── core/
│   ├── constants/         # app_colors, app_strings, ble_constants, posture_thresholds
│   └── utils/             # posture_classifier.dart
├── services/
│   └── bluetooth/         # bluetooth_service.dart, ble_packet.dart
├── database/
│   ├── tables/            # sessions_table.dart, sensor_readings_table.dart
│   ├── daos/              # sessions_dao.dart, sensor_readings_dao.dart
│   └── app_database.dart
├── models/                # session.dart, sensor_reading.dart (pure Dart, no DB deps)
├── theme/                 # app_theme.dart
├── widgets/               # app_card.dart, status_badge.dart, section_header.dart
├── router/                # app_router.dart
├── features/
│   ├── splash/
│   ├── home/              # providers/, widgets/
│   ├── history/           # providers/, widgets/
│   ├── analytics/         # providers/, widgets/
│   └── settings/          # providers/, widgets/
└── main.dart
```

---

## Data Flow

```
ESP32 (BLE notify)
  → BluetoothService (parse JSON → SensorPacket)
  → SensorProvider (StreamProvider<SensorPacket>)
  → UI (reactive)
  → SessionProvider (batch write every 2s)
  → AppDatabase / Drift (SQLite)
```

---

## BLE Layer

**Placeholder UUIDs** (swap when hardware ready):
```dart
kServiceUUID        = '4fafc201-1fb5-459e-8fcc-c5c9c331914b'
kCharacteristicUUID = 'beb5483e-36e1-4688-b7f5-ea07361b26a8'
```

**Packet format** (JSON string over BLE notify):
```json
{"l": 312, "r": 298, "b": 521}
```

**Reconnect strategy:** exponential backoff, max 3 attempts, then surface error to UI.

---

## Posture Classification

```dart
// Sensor range: 0–1023 (analog)
PostureLabel classify(int left, int right, int back) {
  if (back > kBackThreshold && (left - right).abs() < kImbalanceThreshold)
    return PostureLabel.good;
  return PostureLabel.bad;
}

// Constants (core/constants/posture_thresholds.dart)
const kBackThreshold      = 400;
const kImbalanceThreshold = 150;
```

---

## Database Schema

### sessions
| Column | Type | Notes |
|---|---|---|
| id | INTEGER PK | auto-increment |
| start_time | INTEGER | epoch ms |
| end_time | INTEGER? | null while active |
| duration_seconds | INTEGER | computed on stop |

### sensor_readings
| Column | Type | Notes |
|---|---|---|
| id | INTEGER PK | auto-increment |
| session_id | INTEGER FK | → sessions.id |
| timestamp | INTEGER | epoch ms |
| left_pressure | INTEGER | 0–1023 |
| right_pressure | INTEGER | 0–1023 |
| back_pressure | INTEGER | 0–1023 |
| posture_label | TEXT | "good" / "bad" |

Writes batched every 2 seconds during active session.

---

## Providers

| Provider | Type | Responsibility |
|---|---|---|
| bluetoothProvider | StateNotifierProvider | scan/connect/disconnect state |
| sensorProvider | StreamProvider | live SensorPacket from BLE |
| sessionProvider | StateNotifierProvider | start/stop/timer/DB writes |
| analyticsProvider | FutureProvider | aggregated DB stats |
| themeProvider | StateProvider | light/dark mode |

---

## Screens & Navigation

Bottom nav: Home / History / Analytics. Splash and Settings are separate routes.

| Screen | Route | Primary Action |
|---|---|---|
| Splash | /splash | Auto-navigate → /home after 1.5s |
| Home | /home | Start / Stop session |
| History | /history | Session list → detail bottom sheet |
| Analytics | /analytics | Charts + posture summary |
| Settings | /settings | Export CSV / theme toggle |

---

## Theme

| Token | Value |
|---|---|
| Background | #F7F8FA |
| Primary | #5E81F4 |
| Secondary | #8FA8FF |
| Surface | #FFFFFF |
| Text | #1E1E1E |
| Border Radius | 20px |

Typography: SemiBold headings, Regular body. Soft shadows. No sharp edges.

---

## Phased Implementation

| Phase | Scope |
|---|---|
| 0 | Flutter scaffold + pubspec + AndroidManifest |
| 1 | Theme + Router + Core constants |
| 2 | Drift DB + models + DAOs |
| 3 | Bluetooth service + providers |
| 4 | Home screen (all cards + session logic) |
| 5 | History screen |
| 6 | Analytics screen (fl_chart) |
| 7 | Settings screen (export + theme) |
| 8 | Splash + polish + empty states |

---

## Constraints

- No authentication
- No cloud sync
- No AI features
- No push notifications
- Android only
- MVP scope only (PRD/TRD are source of truth)
