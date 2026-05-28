import os
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from ai.ollama_client import generate_response, analyze_grammar
from speech.whisper_stt import transcribe_audio
from speech.piper_tts import generate_speech

router = APIRouter()

class TextRequest(BaseModel):
    text: str

@router.get("/")
def read_root():
    return {"message": "Welcome to the SpeakFlow API"}

@router.get("/health")
def health_check():
    return {"status": "healthy"}

@router.post("/api/chat/text")
def chat_text(req: TextRequest):
    """Fallback text chat if microphone fails."""
    ai_reply = generate_response(req.text)
    grammar = analyze_grammar(req.text)
    # Generate TTS for AI reply
    generate_speech(ai_reply, "assets/latest_reply.wav")
    
    return {
        "user_text": req.text,
        "ai_reply": ai_reply,
        "grammar_feedback": grammar
    }

@router.post("/api/chat/audio")
async def chat_audio(file: UploadFile = File(...)):
    """Receives audio from frontend, transcribes, gets AI reply and TTS."""
    temp_audio_path = f"temp_{file.filename}"
    
    # 1. Save uploaded file
    with open(temp_audio_path, "wb") as buffer:
        buffer.write(await file.read())
        
    # 2. Speech to Text
    user_text = transcribe_audio(temp_audio_path)
    
    if os.path.exists(temp_audio_path):
        os.remove(temp_audio_path)
        
    if "Error" in user_text or "not found" in user_text:
        raise HTTPException(status_code=500, detail=user_text)

    # 3. AI Reply & Grammar Analysis
    ai_reply = generate_response(user_text)
    grammar = analyze_grammar(user_text)
    
    # 4. Text to Speech
    tts_result = generate_speech(ai_reply, "assets/latest_reply.wav")
    
    return {
        "user_text": user_text,
        "ai_reply": ai_reply,
        "grammar_feedback": grammar,
        "audio_url": "/assets/latest_reply.wav" if not "Error" in tts_result else None
    }
