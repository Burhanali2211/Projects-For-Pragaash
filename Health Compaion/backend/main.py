from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import asyncio

app = FastAPI(
    title="Kashmiri STT API",
    version="1.0.0",
    description="Offline-first Kashmiri STT Server",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def health_check():
    return {"status": "ok", "app": "Kashmiri STT Server"}

@app.post("/api/voice/stt")
async def voice_stt(file: UploadFile = File(...)) -> dict:
    from voice.stt import transcribe
    try:
        audio_bytes = await file.read()
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, transcribe, audio_bytes, "auto")
        return {
            "status": "ok",
            "data": {
                "transcript": result["text"],
                "language_detected": result["language"],
                "confidence": result["confidence"],
            }
        }
    except Exception as e:
        print(f"[stt] Error: {e}")
        return {
            "status": "error",
            "message": str(e)
        }
