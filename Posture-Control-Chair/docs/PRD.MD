# Posture Control Chair Companion

## Product Requirements Document (PRD)

---

## Overview

Posture Control Chair Companion is a Flutter application designed to connect with a smart posture chair and collect posture-related sensor data in real time. The application serves as a monitoring and data collection platform for research and future production implementation.

---

## Objective

* Monitor posture sensor values in real time.
* Collect posture data for future analysis.
* Track sitting sessions and posture quality.
* Provide simple and intuitive insights.

---

## Target Users

* Professionals
* Students
* Long-hour computer users

---

## Core Features

### Device Connection

**Purpose**

Connect the application with the chair controller.

**Functions**

* Connect to ESP32.
* Display connection status.
* Reconnect automatically when possible.

---

### Live Monitoring

**Purpose**

Display current posture information.

**Information**

* Current posture status.
* Left pressure sensor value.
* Right pressure sensor value.
* Back pressure sensor value.
* Session timer.

---

### Session Tracking

**Purpose**

Track sitting sessions.

**Information**

* Session start time.
* Session end time.
* Total sitting duration.

---

### Data Collection

**Purpose**

Generate datasets for research and future AI implementation.

**Store**

* Timestamp.
* Sensor values.
* Posture label.
* Session ID.

---

### History

**Purpose**

Review previous sessions.

**Information**

* Session date.
* Session duration.
* Average posture quality.

---

### Analytics

**Purpose**

Show simple trends.

**Information**

* Daily sitting duration.
* Good posture duration.
* Bad posture duration.

---

## Screens

### Splash Screen

Minimal branding.

---

### Home Screen

Contains:

* Connection status.
* Current posture.
* Live sensor values.
* Session timer.
* Start Session button.
* Stop Session button.

---

### History Screen

Contains:

* Session list.
* Session details.

---

### Analytics Screen

Contains:

* Daily statistics.
* Weekly trends.

---

### Settings Screen

Contains:

* Device information.
* Export data option.
* Theme preferences.

---

## Design Principles

* Minimal interface.
* Soft and modern colors.
* Rounded cards.
* Clear typography.
* Fast and responsive.
* No unnecessary animations.
* Simple navigation.
* Professional appearance.

---

## Success Criteria

* Stable connection with hardware.
* Real-time sensor updates.
* Reliable local data storage.
* Accurate session tracking.
* Smooth and responsive user experience.
