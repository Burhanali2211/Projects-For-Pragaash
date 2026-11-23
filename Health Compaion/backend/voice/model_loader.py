import os
from .downloader import download_model_if_needed

_MODEL = None
_MODEL_PATH = os.path.join(os.path.dirname(__file__), "indicconformer_stt_ks_hybrid_rnnt_large.nemo")
_MODEL_URL = "https://objectstore.e2enetworks.net/indicconformer/models/indicconformer_stt_ks_hybrid_rnnt_large.nemo"

def get_asr_model():
    """Loads and caches the AI4Bharat IndicConformer Kashmiri model."""
    global _MODEL
    if _MODEL is None:
        try:
            import nemo.collections.asr as nemo_asr
        except ImportError:
            print("[model_loader] Fatal error: NeMo is not installed.")
            print("[model_loader] Please install it using: git clone https://github.com/AI4Bharat/NeMo.git && cd NeMo && git checkout nemo-v2 && bash reinstall.sh")
            return None

        print("[model_loader] Preparing AI4Bharat IndicConformer Kashmiri model...")
        
        try:
            download_model_if_needed(_MODEL_URL, _MODEL_PATH)
        except Exception:
            return None
        
        print("[model_loader] Loading model into memory. This might take a few moments...")
        try:
            _MODEL = nemo_asr.models.ASRModel.restore_from(_MODEL_PATH)
            _MODEL.eval()
            print("[model_loader] Model loaded successfully.")
        except Exception as e:
            print(f"[model_loader] Fatal error loading IndicConformer model: {e}")
            _MODEL = None
            
    return _MODEL
