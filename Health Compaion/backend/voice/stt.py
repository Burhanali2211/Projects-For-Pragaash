"""
Speech-to-text using AI4Bharat IndicConformer (Kashmiri model).
Replaces the previous Whisper implementation for better local language accuracy.
Refactored to separate concerns.
"""

import io
import os
import tempfile
import numpy as np
import scipy.io.wavfile as wavfile
from scipy.signal import resample_poly
from math import gcd
from .model_loader import get_asr_model

def transcribe(audio_bytes: bytes, language: str = "auto") -> dict:
    """
    Transcribe audio bytes to text robustly using IndicConformer.

    Args:
        audio_bytes: Raw audio data (WAV, MP3, etc.)
        language: Unused parameter kept for compatibility

    Returns:
        {"text": str, "language": str, "confidence": float, "error": None/str}
    """
    if not audio_bytes or len(audio_bytes) < 100:
        return {"text": "", "language": "ks", "confidence": 0.0, "error": "Empty audio"}

    try:
        model = get_asr_model()
        if model is None:
            return {"text": "", "language": "ks", "confidence": 0.0, "error": "Model failed to load"}

        try:
            from pydub import AudioSegment
            audio = AudioSegment.from_file(io.BytesIO(audio_bytes))
            sr = audio.frame_rate
            audio_data = np.array(audio.get_array_of_samples())
            if audio.channels > 1:
                audio_data = audio_data.reshape((-1, audio.channels))
        except Exception as e:
            return {"text": "", "language": "ks", "confidence": 0.0, "error": f"Invalid audio format: {e}"}

        if audio_data.ndim > 1:
            audio_data = audio_data[:, 0]  # Mono conversion
        
        audio_float32 = audio_data.astype(np.float32) / 32768.0

        if sr != 16000:
            g = gcd(sr, 16000)
            audio_float32 = resample_poly(audio_float32, 16000 // g, sr // g).astype(np.float32)

        rms = float(np.sqrt(np.mean(audio_float32 ** 2)))
        if rms < 0.015:
            print("[stt] Audio too quiet, dropping.")
            return {"text": "", "language": "ks", "confidence": 0.0, "error": None}

        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmpfile:
            wavfile.write(tmpfile.name, 16000, audio_float32)
            tmp_path = tmpfile.name
        
        try:
            result = model.transcribe(audio=[tmp_path], language_id="ks")
            
            # NeMo transcribe can return tuple depending on the model (RNNT vs CTC)
            if isinstance(result, tuple) and len(result) > 0:
                transcriptions = result[0]
            else:
                transcriptions = result
                
            text = transcriptions[0] if transcriptions else ""
            if isinstance(text, list):
                text = text[0]
        except Exception as e:
            import traceback
            traceback.print_exc()
            return {"text": "", "language": "ks", "confidence": 0.0, "error": f"Transcription failed: {e}"}
        finally:
            if os.path.exists(tmp_path):
                os.remove(tmp_path)

        text = str(text).strip()

        return {
            "text": text,
            "language": "ks",
            "confidence": 0.9,
            "error": None
        }

    except Exception as e:
        print(f"[stt] Critical Error: {e}")
        return {"text": "", "language": "ks", "confidence": 0.0, "error": str(e)}
