import subprocess
import os

PIPER_EXECUTABLE_PATH = os.path.join(os.path.dirname(__file__), "piper", "piper.exe")
VOICE_MODEL_PATH = os.path.join(os.path.dirname(__file__), "piper", "en_US-lessac-medium.onnx")

def generate_speech(text: str, output_path: str = "output.wav") -> str:
    """Generate speech from text using Piper TTS executable."""
    if not os.path.exists(PIPER_EXECUTABLE_PATH):
        # Fallback/Mock behavior if Piper isn't downloaded yet
        return f"MOCK TTS: (Piper not installed at {PIPER_EXECUTABLE_PATH}). Would say: {text}"
        
    command = [
        PIPER_EXECUTABLE_PATH,
        "--model", VOICE_MODEL_PATH,
        "--output_file", output_path
    ]
    
    try:
        # Pass the text to piper via stdin
        process = subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        stdout, stderr = process.communicate(input=text.encode('utf-8'))
        
        if process.returncode != 0:
            return f"TTS Error: {stderr.decode()}"
            
        return output_path
    except Exception as e:
        return f"TTS Error: {str(e)}"
