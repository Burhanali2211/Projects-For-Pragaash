import os
import urllib.request

def download_model_if_needed(model_url: str, model_path: str):
    """Downloads the model from the given URL if it doesn't already exist."""
    if not os.path.exists(model_path):
        print(f"[downloader] Model not found locally. Downloading from {model_url}...")
        try:
            urllib.request.urlretrieve(model_url, model_path)
            print("[downloader] Download complete.")
        except Exception as e:
            print(f"[downloader] Failed to download model: {e}")
            raise e
    else:
        print("[downloader] Model already exists locally.")
