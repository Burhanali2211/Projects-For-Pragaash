# Posture Control Chair Companion

## Technical Requirements Document (TRD)

---

## System Architecture

```
ESP32 Chair Sensors
        ↓
Bluetooth Communication
        ↓
Flutter Application
        ↓
SQLite Database
        ↓
CSV Export
```

---

## Technology Stack

### Frontend

* Flutter

### State Management

* Riverpod

### Navigation

* GoRouter

### Database

* Drift (SQLite)

### Charts

* fl_chart

### Bluetooth Communication

* flutter_blue_plus

---

## Folder Structure

```text
lib/
│
├── core/
├── services/
├── models/
├── theme/
├── widgets/
├── features/
│   ├── home/
│   ├── history/
│   ├── analytics/
│   └── settings/
│
└── main.dart
```

---

## Data Models

### Session

```dart
id
startTime
endTime
duration
```

---

### SensorReading

```dart
id
sessionId
timestamp
leftPressure
rightPressure
backPressure
postureLabel
```

---

## Bluetooth Service

### Responsibilities

* Scan nearby devices.
* Connect to ESP32.
* Receive sensor packets.
* Handle disconnections.
* Stream data to the UI.

---

## Local Database

### Tables

#### Sessions

Stores session information.

#### SensorReadings

Stores sensor values.

### Requirements

* Efficient writes.
* Offline operation.
* Fast queries.

---

## Home Screen Components

* Connection Card.
* Posture Status Card.
* Sensor Values Card.
* Session Timer.
* Control Buttons.

---

## History Screen Components

* Session List.
* Session Details.

---

## Analytics Screen Components

* Daily Duration Chart.
* Good vs Bad Posture Summary.

---

## Theme

### Design Language

* Modern.
* Minimal.
* Soft.
* Professional.

### Colors

| Element    | Color   |
| ---------- | ------- |
| Background | #F7F8FA |
| Primary    | #5E81F4 |
| Secondary  | #8FA8FF |
| Surface    | #FFFFFF |
| Text       | #1E1E1E |

### Border Radius

```text
20px
```

### Typography

* SemiBold headings.
* Regular body text.
* High readability.

### Visual Style

* Soft shadows.
* Rounded corners.
* Clean spacing.
* No sharp edges.

---

## State Management

### Providers

* BluetoothProvider
* SessionProvider
* SensorProvider
* AnalyticsProvider
* ThemeProvider

---

## Data Flow

```text
ESP32
   ↓
BluetoothService
   ↓
SensorProvider
   ↓
UI
   ↓
SQLite Database
```

---

## Error Handling

* Connection loss detection.
* Automatic reconnect.
* Safe database writes.
* Graceful empty states.
* No application crashes.

---

## Performance Requirements

* 60 FPS UI.
* Fast startup.
* Low memory usage.
* Low battery consumption.
* Offline-first architecture.

---

## Code Standards

### Architecture

Feature-first structure.

### Principles

* Single Responsibility Principle.
* Reusable widgets.
* Strong typing.
* Null safety enabled.
* Consistent naming conventions.

### Separation

* UI layer.
* Business logic.
* Services.
* Database.
* Models.

---

## Future Extension Ready

* Cloud synchronization.
* MQTT support.
* AI posture classification.
* Firmware updates.
* Multi-device support.

The architecture should support future additions without requiring major changes.
