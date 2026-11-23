# Use the official Python 3.10 slim image
FROM python:3.10-slim

# Set environment variables
ENV DEBIAN_FRONTEND=noninteractive
ENV PYTHONUNBUFFERED=1
ENV NUMBA_CACHE_DIR=/tmp

# Set the working directory
WORKDIR /app

# Install system dependencies required for NeMo, audio processing, and building packages
RUN apt-get update && apt-get install -y \
    ffmpeg \
    libsndfile1 \
    git \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Upgrade pip and install PyTorch (CPU-only to save space, change if GPU is needed)
RUN pip install --no-cache-dir --upgrade pip setuptools==69.5.1 wheel && \
    pip install --no-cache-dir torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu

# Clone NeMo (AI4Bharat nemo-v2 branch) and install it
# We run `pip install .[all]` instead of `reinstall.sh` to ensure it uses the container's pip
RUN git clone https://github.com/AI4Bharat/NeMo.git /tmp/NeMo && \
    cd /tmp/NeMo && \
    git checkout nemo-v2 && \
    pip install --no-cache-dir ".[all]" && \
    rm -rf /tmp/NeMo

# Install specific versions of dependencies to prevent _ARRAY_API and PyExtensionType errors in NeMo
RUN pip install --no-cache-dir \
    "numpy<2.0.0" \
    "pyarrow==13.0.0" \
    "datasets==2.14.4" \
    "huggingface-hub==0.23.2" \
    "pydub" \
    "scipy"

# Copy the requirements file and install the REST API dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the entire backend application code
COPY . .

# Pre-download the Kashmiri IndicConformer model during the Docker build process
# so the container starts instantly when run
RUN python -c "from voice.model_loader import get_asr_model; get_asr_model()"

# Expose the API port
EXPOSE 8000

# Start the FastAPI server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
