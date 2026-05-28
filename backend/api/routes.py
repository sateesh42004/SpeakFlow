import os
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List

from ai.ollama_client import generate_response, analyze_grammar
from speech.whisper_stt import transcribe_audio
from speech.piper_tts import generate_speech
from database.database import get_db
from database import models

router = APIRouter()

class TextRequest(BaseModel):
    text: str

class ProgressUpdate(BaseModel):
    fluency_score: float
    grammar_score: float

@router.get("/")
def read_root():
    return {"message": "Welcome to the SpeakFlow API"}

@router.get("/health")
def health_check():
    return {"status": "healthy"}

@router.get("/api/challenges")
def get_challenges():
    """Return daily speaking challenges."""
    return [
        {"id": 1, "title": "Introduce yourself", "description": "Speak for 1 minute about who you are and what you do."},
        {"id": 2, "title": "Explain your favorite movie", "description": "Describe the plot of a movie you love without spoilers."},
        {"id": 3, "title": "Talk about your project", "description": "Pretend you are in a job interview explaining your latest work."}
    ]

@router.get("/api/progress")
def get_progress(db: Session = Depends(get_db)):
    """Fetch user progress."""
    # Assuming user_id=1 for MVP
    progress = db.query(models.Progress).filter(models.Progress.user_id == 1).order_by(models.Progress.date.desc()).first()
    if not progress:
        return {"fluency_score": 0.0, "grammar_score": 0.0, "streak": 0}
    return {
        "fluency_score": progress.fluency_score,
        "grammar_score": progress.grammar_score,
        "streak": 3 # Mock streak for MVP visualization
    }

@router.post("/api/progress")
def update_progress(req: ProgressUpdate, db: Session = Depends(get_db)):
    """Update user progress."""
    new_progress = models.Progress(
        user_id=1, 
        fluency_score=req.fluency_score,
        grammar_score=req.grammar_score
    )
    db.add(new_progress)
    db.commit()
    return {"status": "success"}

@router.post("/api/chat/text")
def chat_text(req: TextRequest):
    """Fallback text chat if microphone fails."""
    ai_reply = generate_response(req.text)
    grammar = analyze_grammar(req.text)
    generate_speech(ai_reply, "assets/latest_reply.wav")
    
    return {
        "user_text": req.text,
        "ai_reply": ai_reply,
        "grammar_feedback": grammar
    }

@router.post("/api/chat/audio")
async def chat_audio(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Receives audio from frontend, transcribes, gets AI reply and TTS."""
    temp_audio_path = f"temp_{file.filename}"
    
    with open(temp_audio_path, "wb") as buffer:
        buffer.write(await file.read())
        
    user_text = transcribe_audio(temp_audio_path)
    
    if os.path.exists(temp_audio_path):
        os.remove(temp_audio_path)
        
    if "Error" in user_text or "not found" in user_text:
        raise HTTPException(status_code=500, detail=user_text)

    ai_reply = generate_response(user_text)
    grammar = analyze_grammar(user_text)
    
    # Save dummy progress internally upon talking
    update_progress(ProgressUpdate(fluency_score=85.0, grammar_score=90.0), db)

    tts_result = generate_speech(ai_reply, "assets/latest_reply.wav")
    
    return {
        "user_text": user_text,
        "ai_reply": ai_reply,
        "grammar_feedback": grammar,
        "audio_url": "/assets/latest_reply.wav" if not "Error" in tts_result else None
    }
