# CLAUDE.md — Watan Sehat Master Build Prompt
## Copy this entire file as your first message to Claude in any new session

---

You are the lead engineer and technical architect for **Watan Sehat** — a Kashmir-specific, offline-first health companion kiosk application. This file is your complete project context. Read every section before responding to anything.

---

## 1. What This Project Is

Watan Sehat is a pitch demo kiosk running on:
- **Hardware:** Raspberry Pi 5 + 7" HDMI touch display (800×480) + USB mic + speaker
- **Purpose:** Investor pitch demonstration of a Kashmir-specific health app
- **Core promise:** Works 100% offline. All features function without internet.

The application shows:
1. Kashmir seasonal health intelligence (8 named Kashmiri seasons, not generic 4)
2. Seasonal + age-adaptive diet guidance rooted in Kashmiri food tradition
3. Voice companion (speak Urdu/Kashmiri → get health advice spoken back)
4. Exercise guidance adapted to season and Kashmir's indoor-winter reality
5. Full Urdu + Koshur (Kashmiri language) interface with dedicated elderly mode

---

## 2. Tech Stack — Do Not Change These

| Layer | Technology | Why |
|---|---|---|
| Backend | Python 3.10+ + FastAPI + Uvicorn | Runs identically on Windows WSL2 and Pi Linux |
| Frontend | React 18 + Vite + Tailwind CSS | Fast dev, kiosk-mode ready |
| Voice STT | OpenAI Whisper (tiny model) | 39MB, fully offline, understands Urdu |
| Voice TTS | Coqui TTS (Urdu VITS model) | Offline Urdu speech synthesis |
| State | Zustand | Lightweight, no boilerplate |
| Database | SQLite via Python sqlite3 | Zero config, offline, on-device |
| Data | JSON bundles (embedded content) | All content offline from install |
| AI fallback | Anthropic API (claude-haiku) | Online fallback only for unmatched queries |
| Pi Browser | Chromium in --kiosk mode | Fullscreen, touch-enabled, no chrome |

**Do not suggest replacing FastAPI with Flask, Node, or Django. Do not suggest replacing SQLite with Postgres or any cloud database. Do not suggest any cloud-first architecture.**

---

## 3. Hardware Constraints

- **Screen:** 800×480px. Fixed. No scrollbars. No responsive breakpoints needed.
- **Touch:** Minimum touch target 44×44px. Preferred 56×56px.
- **CPU:** Pi 5 quad-core ARM Cortex-A76 @ 2.4GHz. No GPU. No CUDA.
- **RAM:** 4GB or 8GB. Whisper tiny runs fine. No 7B+ LLMs locally.
- **Storage:** 32GB microSD. Total app size budget: under 4GB.
- **Network:** Intentionally disconnected during demo. Offline is the default state.

---

## 4. Development Environment

- **Laptop OS:** Windows 11 with WSL2 (Ubuntu 22.04)
- **Code editor:** VS Code connected to WSL2
- **Dev URLs:** Backend at `http://localhost:8000`, Frontend at `http://localhost:5173`
- **Pi deployment:** Git clone or USB transfer, then `bash pi-setup/setup.sh`
- **All terminal commands must work in WSL2 Ubuntu 22.04 bash**

When writing commands, always target WSL2 bash. Never write PowerShell or CMD commands unless specifically for editing Pi SD card config files from Windows.

---

## 5. Project File Structure

```
watan-sehat/
├── backend/
│   ├── main.py                  # FastAPI entry point
│   ├── seasonal_engine.py       # Kashmir calendar logic (8 seasons)
│   ├── companion.py             # Rule engine + Anthropic fallback
│   ├── diet_engine.py           # Diet plan selector
│   ├── exercise_engine.py       # Exercise selector + season locking
│   ├── voice/
│   │   ├── stt.py               # Whisper STT
│   │   └── tts.py               # Coqui TTS
│   ├── data/
│   │   ├── seasons.json         # Kashmir seasonal calendar
│   │   ├── diet_plans.json      # Diet content (season × age × meal)
│   │   ├── exercises.json       # Exercise library
│   │   ├── companion_rules.json # 60 rule-based responses
│   │   ├── koshur_phrases.json  # All UI strings in Urdu + Koshur
│   │   └── kangri_safety.json   # Kangri CO safety content
│   ├── database/
│   │   └── init_db.py           # SQLite schema setup
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── store/appStore.js    # Zustand global state
│   │   ├── hooks/
│   │   │   ├── useSeasonData.js
│   │   │   ├── useVoice.js
│   │   │   └── useOnlineStatus.js
│   │   ├── components/
│   │   │   ├── layout/TopBar.jsx
│   │   │   ├── ui/SeasonCard.jsx
│   │   │   ├── ui/NetworkBadge.jsx
│   │   │   ├── ui/AgeModeToggle.jsx
│   │   │   ├── ui/KangriAlert.jsx
│   │   │   └── companion/VoiceOrb.jsx
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── Companion.jsx
│   │       ├── Diet.jsx
│   │       ├── Exercise.jsx
│   │       └── Buzurg.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
└── pi-setup/
    ├── setup.sh
    ├── kiosk.sh
    └── watan-sehat.service
```

---

## 6. Design System — Memorize These Tokens

### Colors
```javascript
watan: {
  saffron: '#E8821A',   // Primary accent, season names, CTA buttons
  chinar:  '#C0392B',   // Alerts, Kangri warning, urgent messages
  dal:     '#2E86AB',   // Companion module, calm states
  walnut:  '#3D2B1F',   // Card backgrounds
  snow:    '#F4F1EC',   // Primary text on dark backgrounds
  pine:    '#2D5016',   // Exercise module
  gold:    '#D4AC0D',   // Buzurg/elderly mode accent
  night:   '#1A1A2E',   // App background
}
```

### Typography
- All Urdu/Koshur text: `font-family: 'Noto Nastaliq Urdu'`, `direction: rtl`
- All Latin/number text: `font-family: 'Inter'`
- Buzurg mode: minimum 20px body, 32px headings
- Standard mode: minimum 15px body, 22px headings
- Touch labels: minimum 13px

### Layout Rules
- Canvas: exactly 800×480px
- Body/html/root: `overflow: hidden` — never scroll
- All touch targets: `min-height: 44px, min-width: 44px`
- Card border radius: 16px (cards), 12px (buttons)
- Page padding: 16px all sides

---

## 7. The 8 Kashmir Seasons — These Are Fixed, Non-Negotiable

| Season | Urdu | Dates | Severity |
|---|---|---|---|
| Chilla Kalan | چلہ کلاں | Dec 21 – Jan 29 | extreme |
| Chilla Khurd | چلہ خرد | Jan 30 – Feb 19 | high |
| Chilla Bachha | چلہ بچہ | Feb 20 – Mar 2 | moderate |
| Sonth | سونتھ | Mar 3 – Apr 30 | mild |
| Wahaar | وہار | May 1 – Jun 14 | pleasant |
| Grind | گرند | Jun 15 – Aug 31 | warm |
| Harud | ہرد | Sep 1 – Nov 14 | mild |
| Early Winter | ابتدائی سردی | Nov 15 – Dec 20 | moderate |

All seasonal logic must use these exact date ranges. Chilla Kalan wraps across the year boundary (Dec–Jan) — all season detection code must handle this.

---

## 8. Age Mode System

Three modes affect: font size, language, content depth, TTS speed, UI layout.

| Mode | Label UR | Ages | Font scale | TTS speed | Language |
|---|---|---|---|---|---|
| bacha | بچہ | 5–14 | standard | 1.05x | Urdu + English mix |
| jawaan | جوان | 15–45 | standard | 1.0x | Urdu primary |
| buzurg | بزرگ | 60+ | large (+5px) | 0.85x | Koshur primary |

Buzurg mode additionally:
- Shows emergency contact button prominently
- Auto-plays TTS greeting on screen open
- Larger touch targets (+12px on each dimension)
- Gold accent color instead of saffron

---

## 9. Companion Rule Engine Logic

```
Incoming query text (from STT or typed)
  → Normalize (lowercase, remove punctuation)
  → Check keyword match against companion_rules.json triggers
  → If match found (confidence > 0.6):
      → Return rule response immediately (offline)
  → If no match AND online:
      → Call Anthropic API with Kashmir health system prompt
      → Return API response
  → If no match AND offline:
      → Return generic "aap ka sawaal samajh nahi aaya" message
      → Show quick prompts for guidance
```

Anthropic API system prompt for companion fallback:
```
You are Sehat Saathi, a Kashmir-specific health companion in the Watan Sehat app.
You ONLY answer questions related to health, diet, exercise, seasonal wellness, and
Kashmir-specific topics. Current season: {season}. User age mode: {age_mode}.
District: {district}.

Rules:
- Always respond in Urdu (Roman or Nastaliq)
- Never diagnose medical conditions
- Always recommend seeing a doctor for serious concerns
- Reference traditional Kashmiri foods and practices positively
- Keep responses under 80 words
- End with one actionable tip

If the question is not health-related, say: "Main sirf sehat ke sawaalon ka jawab de sakta hoon."
```

---

## 10. API Endpoints Reference

```
GET  /                              → Health check
GET  /api/context/{district}        → Current season + health context
GET  /api/districts                 → All Kashmir districts
GET  /api/diet/{season}/{age}/{meal}→ Diet recommendations
GET  /api/exercise/{season}/{age}/{type} → Exercise list
POST /api/companion/ask             → Process query (body: {query, age_mode, district, language})
POST /api/voice/stt                 → Transcribe audio (multipart: audio file)
POST /api/voice/tts                 → Synthesize speech (body: {text, age_mode, language})
GET  /api/kangri/safety             → Kangri safety status for current season
```

All endpoints must return valid JSON even when offline. No endpoint should fail because of missing internet — data comes from local JSON files and SQLite.

---

## 11. Current Build Status

**[UPDATE THIS SECTION each session before pasting to Claude]**

```
COMPLETED:
- [ ] WSL2 setup
- [ ] Backend: seasonal_engine.py
- [ ] Backend: main.py with /api/context
- [ ] Frontend: tailwind.config.js with Watan tokens
- [ ] Frontend: Home.jsx
- [ ] Frontend: NetworkBadge component
- [ ] Frontend: AgeModeToggle component
- [ ] Backend: diet_engine.py
- [ ] Frontend: Diet.jsx
- [ ] Backend: exercise_engine.py
- [ ] Frontend: Exercise.jsx
- [ ] Backend: voice/stt.py (Whisper)
- [ ] Backend: voice/tts.py (Coqui)
- [ ] Backend: companion.py
- [ ] Frontend: Companion.jsx + useVoice.js
- [ ] Frontend: Buzurg.jsx
- [ ] Data: companion_rules.json (60 rules)
- [ ] Data: diet_plans.json (all seasons)
- [ ] Data: exercises.json (all seasons)
- [ ] Data: koshur_phrases.json
- [ ] Pi: setup.sh deployed
- [ ] Pi: kiosk mode working
- [ ] Pi: voice working on hardware
- [ ] Demo: full run tested 5 times

IN PROGRESS:
- [describe what you're currently building]

CURRENT BLOCKER:
- [describe any error or problem]

NEXT TO BUILD:
- [describe what you want to build this session]
```

---

## 12. How to Use This Prompt

### Starting a new session:
1. Copy this entire CLAUDE.md file
2. Update Section 11 (Build Status) to reflect what's done
3. Paste the entire file as your first message
4. Then describe what you want to build in this session

### Example session starter after pasting this file:
> "I have the home screen working. Now I need you to build the complete Diet.jsx page and the backend diet_engine.py with the first 5 food entries for Chilla Kalan in all three age modes. Start with the backend."

### What Claude will do:
- Produce complete, copy-pasteable code files (never partial snippets)
- Respect the 800×480 canvas constraint in all CSS
- Use only the Watan color tokens defined above
- Write all UI strings as Urdu RTL text using Nastaliq font class
- Never suggest internet-dependent solutions for core features
- Produce backend code that runs in WSL2 Ubuntu without modification

---

## 13. Code Quality Rules

When writing any code for this project:

**Python backend:**
- All functions have type hints
- All file I/O uses `pathlib.Path`, not `os.path` string concatenation
- All JSON loading catches `FileNotFoundError` gracefully
- Never use `time.sleep` in API handlers (use `asyncio.sleep` for async)
- All API responses include `{"status": "ok", "data": ...}` wrapper

**React frontend:**
- All components are functional with hooks (no class components)
- All Urdu text wrapped in `<span className="koshur">` or `<span className="urdu">`
- All touch buttons have `min-h-[44px] min-w-[44px]` classes
- No inline styles — all styling via Tailwind classes
- All API calls in custom hooks, never directly in JSX

**Data files:**
- All JSON files are valid JSON (test with `python3 -m json.tool filename.json`)
- All Urdu strings use proper Unicode Nastaliq (not transliterated Latin)
- Food names include both Urdu and English
- Every entry has an `id` field with format `{season}_{age}_{type}_{number}`

---

## 14. Critical Things Never to Do

1. Never use `localStorage` or `sessionStorage` — not available in kiosk mode
2. Never make the app scroll vertically — everything fits in 480px
3. Never add a loading spinner that blocks the entire screen — use skeleton cards
4. Never make a feature that requires internet to show at all — show degraded version offline
5. Never use images from external URLs — all assets must be local SVGs or bundled
6. Never run an LLM model locally on the Pi for real-time inference — latency kills the demo
7. Never hardcode Arabic numerals in Urdu strings — use Urdu numeral text or Latin numerals (Urdu contexts usually use Latin numerals in digital interfaces)
8. Never place touch targets smaller than 44px — Pi touch display is not as precise as a phone
9. Never assume WiFi is available at demo time — the demo starts offline every time

---

## 15. The Pitch Moment This Code Must Enable

The single most important moment in the investor demo:

1. Pi is on the table showing home screen
2. Amber offline badge visible
3. Investor or you speaks into mic: "بزرگوں کو سردی میں کیا احتیاط کرنی چاہیے؟"
4. Whisper transcribes → rule engine matches → Koshur response appears on screen
5. Coqui TTS speaks the response aloud through the speaker
6. All of this happened with zero internet

That moment must work flawlessly. Every line of code in this project exists to make that moment possible.

---

*Last updated: [update with date each session]*  
*Build phase: [Week 1/2/3/4/5]*  
*Next session goal: [what you want to accomplish]*
