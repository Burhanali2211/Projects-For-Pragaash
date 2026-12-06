# 🌟 Projects For Pragaash — UT-Level Innovation Showcase

**Jammu & Kashmir Ecosystem Strengthening Initiative · Pragaash 2026**

![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![Event](https://img.shields.io/badge/Event-Pragaash%202026-blueviolet?style=for-the-badge)
![Organized By](https://img.shields.io/badge/Organized%20By-Pi%20Jam%20Foundation-orange?style=for-the-badge)

---

## 📖 Overview

**Pragaash** (meaning *Light* or *Illumination* in Kashmiri) is a UT-level Innovation Showcase organized by the **Pi Jam Foundation**. Originating from the **Chillai Kalan Hackathon**, this repository serves as a unified showcase and codebase for student-led hardware, IoT, AI/ML, mobile, and full-stack web innovations addressing real-world challenges in Jammu & Kashmir—ranging from highway landslide prediction and wildlife monitoring to offline Kashmiri healthcare, artisan commerce, and sustainable fuel marketplaces.

---

## 🚀 Projects Included

| Project | Folder | Domain | Tech Stack |
| :--- | :--- | :--- | :--- |
| **SKICC Wildlife Tracking System** | [`AnimalBeltTrackingSystem/`](./AnimalBeltTrackingSystem) | IoT & Wildlife Safety | ESP8266/ESP32 (ESP-NOW), Node.js (Vercel), Upstash Redis, Leaflet HUD |
| **CraftConnect** | [`CraftConnect/`](./CraftConnect) | Artisan E-Commerce | React 19, Vite, Framer Motion, React Router v7, PocketBase |
| **Watan Sehat (Health Companion)** | [`Health Compaion/`](./Health%20Compaion) | Offline AI Healthcare | Python, FastAPI, Uvicorn, AI4Bharat IndicConformer (Kashmiri STT) |
| **ALPROS (Landslide ML Model)** | [`Landslide ML Model/`](./Landslide%20ML%20Model) | Disaster Prediction & CV | Python, Flask, XGBoost, scikit-learn, OpenCV, scikit-image, RPi GPIO |
| **Local Weather Station** | [`Local-Weather-Station/`](./Local-Weather-Station) | IoT & Environmental Tech | Flutter (Riverpod, Freezed, fl_chart, sqflite), Python FastAPI, MQTT |
| **Posture Control Chair** | [`Posture-Control-Chair/`](./Posture-Control-Chair) | Smart Ergonomics & BLE | ESP32 Firmware, Flutter (Riverpod, Drift, flutter_blue_plus), ThingSpeak |
| **Smart Briquettes** | [`Smart Briqquetes/`](./Smart%20Briqquetes) | Clean Energy Commerce | React 19, Vite, Express 5, Prisma ORM, PostgreSQL |

---

## 📂 Repository Structure

```text
Projects-For-Pragaash/
├── AnimalBeltTrackingSystem/        # Mesh-gateway wildlife tracker (firmware + Vercel API + HUD)
│   ├── api/                         # Serverless endpoints (data.js, storage.js, update.js)
│   ├── dashboard/                   # Live Leaflet dark HUD dashboard
│   └── firmware/                    # Arduino sketches (animal_unit & gateway_node)
├── CraftConnect/                    # Kashmiri artisan digital marketplace
│   ├── backend/                     # PocketBase migrations & setup scripts
│   ├── public/                      # Static assets
│   └── src/                         # React frontend components, pages & contexts
├── Health Compaion/                 # Watan Sehat Kashmiri offline health companion
│   ├── backend/                     # FastAPI server & IndicConformer STT voice module
│   ├── CLAUDE.md                    # Architecture & hardware specification
│   └── README.md                    # Project setup & details
├── Landslide ML Model/              # ALPROS landslide prediction & rescue analysis (NH-44)
│   ├── src/                         # XGBoost training, Flask app, live CV & rescue analysis
│   ├── requirements                 # Python package requirements
│   └── run.bat / run.sh             # One-command launchers
├── Local-Weather-Station/           # IoT weather & air quality monitor
│   ├── backend/                     # FastAPI + MQTT sensor service
│   └── lib/                         # Flutter cross-platform application
├── Posture-Control-Chair/           # Smart posture monitoring system
│   ├── docs/                        # PRD.MD & TRD.MD specifications
│   ├── esp32_firmware/              # ESP32 BLE sensor firmware
│   └── posture_chair_companion/     # Flutter BLE & ThingSpeak companion app
├── Smart Briqquetes/                # Biomass & eco-briquette marketplace
│   ├── api/                         # Serverless entry point
│   ├── server/                      # Express API, JWT auth, Prisma schema & seed
│   └── src/                         # React storefront & seller/admin dashboards
├── .gitignore                       # Excludes build outputs, venvs, node_modules, models & secrets
└── README.md                        # Repository overview & documentation
```

---

## 🛠 Project Summaries & Quick Start

### 1. Animal Belt Tracking System ([`AnimalBeltTrackingSystem/`](./AnimalBeltTrackingSystem))
A mesh-gateway wildlife tracking solution built for SKICC using **ESP-NOW** wireless communication. Animal belt units (`firmware/animal_unit/`) broadcast telemetry to 5 zone gateway nodes (`firmware/gateway_node/`), which forward readings to a Vercel serverless API backed by Upstash Redis and visualized on a Leaflet map HUD (`dashboard/`).
```bash
cd AnimalBeltTrackingSystem
npm install
npm start
```

### 2. CraftConnect ([`CraftConnect/`](./CraftConnect))
A digital commerce platform connecting Kashmiri artisans (wood carvers, shawl makers, paper-mâché & embroidery artists) directly with buyers. Includes artisan storefronts, an education hub, and role-based dashboards powered by React 19 and PocketBase.
```bash
cd CraftConnect
npm install
npm run dev
```

### 3. Health Companion — Watan Sehat ([`Health Compaion/`](./Health%20Compaion))
An offline-first Kashmiri health companion backend designed for Raspberry Pi 5 kiosk deployments, featuring **AI4Bharat IndicConformer** Speech-to-Text for Kashmiri (`ks`) audio transcription via FastAPI.
> **Note:** Large model weights (`*.nemo`), `NeMo/`, and virtual environments are excluded by `.gitignore`. `backend/voice/downloader.py` automatically fetches the model on first run.
```bash
cd "Health Compaion/backend"
python -m venv venv
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 4. ALPROS — Landslide ML Model ([`Landslide ML Model/`](./Landslide%20ML%20Model))
The **Automatic Landscape Prediction & Rescue Optimization System** built for the Ramban–Banihal stretch (NH-44). Combines an **XGBoost** micro-zone risk classifier, **OpenCV** live camera motion detection, and **SSIM/HSV** post-disaster damage assessment in a Flask dashboard.
```bash
cd "Landslide ML Model"
# Windows:
.\run.bat
# macOS / Linux:
bash run.sh
```

### 5. Local Weather Station ([`Local-Weather-Station/`](./Local-Weather-Station))
A Flutter IoT dashboard paired with a FastAPI + MQTT backend (`backend/`) that discovers local ESP32/Raspberry Pi environmental sensors (temperature, humidity, pressure, CO2, PM2.5) and compares indoor readings against live outdoor weather data.
```bash
# Backend
cd Local-Weather-Station/backend
pip install -r requirements.txt
uvicorn app:app --reload

# Flutter App
cd Local-Weather-Station
flutter pub get
flutter run
```

### 6. Posture Control Chair ([`Posture-Control-Chair/`](./Posture-Control-Chair))
An ergonomic smart-chair monitoring suite consisting of ESP32 BLE firmware (`esp32_firmware/esp32_firmware.ino`) and a Flutter companion app (`posture_chair_companion/`) supporting real-time BLE packet streaming, Drift/SQLite session logging, CSV export, and ThingSpeak sync.
```bash
cd Posture-Control-Chair/posture_chair_companion
flutter pub get
flutter run
```

### 7. Smart Briquettes ([`Smart Briqquetes/`](./Smart%20Briqquetes))
An e-commerce marketplace and producer platform for wood, charcoal, sawdust, and biomass briquettes. Built with React 19 + Vite on the frontend and an Express 5 + Prisma (PostgreSQL) REST API in `server/`.
```bash
cd "Smart Briqquetes"
npm install
cd server && npm install
# Configure DATABASE_URL in server/.env, then from Smart Briqquetes/:
npm run dev:full
```

---

## 📦 Excluded Files & Clean Git Policy

To keep this repository lightweight and GitHub-friendly, `.gitignore` excludes heavy build artifacts, dependency caches, and sensitive files:
- **Mobile & Flutter builds:** `build/`, `.dart_tool/`, `.gradle/`, `*.apk`, `*.ipa`
- **Python environments & weights:** `venv/`, `wsl_venv/`, `__pycache__/`, `miniconda.sh`, `*.nemo`, `NeMo/`
- **Node & hosting caches:** `node_modules/`, `dist/`, `.vercel/`
- **Binaries, databases & secrets:** `*.exe`, `*.dll`, `pb_data/`, `*.sqlite`, `.env` (use `.env.example` templates where provided)

---

## 🤝 Acknowledgements

- **Pi Jam Foundation** — Program & ecosystem support for **Pragaash 2026**
- **Chillai Kalan Hackathon** student innovators and mentors across Jammu & Kashmir
