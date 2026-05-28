import os
from faster_whisper import WhisperModel

# Initialize Whisper Model globally so it loads once
# 'tiny' or 'base' are recommended for speed on CPU/Local setups
MODEL_SIZE = "tiny.en"
model = None

def transcribe_audio(audio_path: str) -> str:
    """Transcribes an audio file using Faster-Whisper."""
    global model
    if model is None:
        model = WhisperModel(MODEL_SIZE, device="cpu", compute_type="int8")
        
    if not os.path.exists(audio_path):
        return "Audio file not found."
        
    try:
        segments, info = model.transcribe(audio_path, beam_size=5)
        transcript = " ".join([segment.text for segment in segments])
        return transcript.strip()
    except Exception as e:
        return f"STT Error: {str(e)}"
