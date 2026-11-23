import os
import sys

# Add the parent directory to sys.path to allow running this script directly
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from voice.stt import transcribe

def main():
    if len(sys.argv) < 2:
        print("Usage: python test_stt.py <path_to_audio_file>")
        print("Using a dummy 1-second silence just to test model loading if no file provided...")
        import numpy as np
        import io
        import scipy.io.wavfile as wavfile
        
        # Create a dummy 1-second 16kHz silent WAV
        sr = 16000
        audio_data = np.zeros(sr, dtype=np.int16)
        buf = io.BytesIO()
        wavfile.write(buf, sr, audio_data)
        audio_bytes = buf.getvalue()
    else:
        audio_file_path = sys.argv[1]
        if not os.path.exists(audio_file_path):
            print(f"Error: Audio file not found at {audio_file_path}")
            return
            
        print(f"Reading {audio_file_path}...")
        with open(audio_file_path, "rb") as f:
            audio_bytes = f.read()

    print("Transcribing...")
    result = transcribe(audio_bytes)
    print("\n--- Transcription Result ---")
    print(f"Text: {result.get('text', '')}")
    print(f"Language: {result.get('language', '')}")
    print(f"Error: {result.get('error', '')}")

if __name__ == "__main__":
    main()
