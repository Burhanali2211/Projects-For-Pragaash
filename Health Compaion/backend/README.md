# Kashmiri STT Server (AI4Bharat IndicConformer)

This is a standalone, offline-first FastAPI server providing Speech-to-Text (STT) capabilities for the Kashmiri language, using AI4Bharat's IndicConformer model.

## Features
- **Kashmiri Perso-Arabic Transcription:** Accurately converts spoken Kashmiri and Hinglish/mixed audio into the Kashmiri script.
- **Audio Format Support:** Powered by `pydub` and `ffmpeg`, the endpoint seamlessly handles `.webm`, `.mp3`, `.wav`, and other standard formats.
- **Offline First:** Runs entirely locally via `NeMo`. No internet required after the initial model download.

## Prerequisites
1. **WSL2 (Windows Subsystem for Linux):** Required due to NeMo/Triton ecosystem dependencies.
2. **Conda Environment:** The environment must be configured with specific legacy package versions to work with NeMo 1.x ASR models.
3. **FFmpeg:** Installed globally or in the conda environment to allow `pydub` to decode WebM/MP3 buffers.

## Setup Instructions

1. Ensure your conda environment `nemo` is active in WSL.
2. Run the server using `uvicorn`:
```bash
export PATH=/tmp/miniconda/bin:$PATH
cd backend
/tmp/miniconda/envs/nemo/bin/python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

## API Endpoints

### `POST /api/voice/stt`
Accepts a multipart form-data request containing an audio file.

**Request:**
- `file`: The audio file (e.g., `recording.webm`)

**Response:**
```json
{
  "status": "ok",
  "data": {
    "transcript": "یَس آیۍ ونٹ ٹوہ پروسیٖڈ نَو...",
    "language_detected": "ks",
    "confidence": 1.0
  }
}
```

### `GET /`
Health check endpoint.
```json
{
  "status": "ok",
  "app": "Kashmiri STT Server"
}
```
