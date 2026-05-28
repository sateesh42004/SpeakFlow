import ollama

SYSTEM_PROMPT = """You are an English communication coach.
Rules:
- Speak clearly and simply.
- Keep responses conversational.
- Correct grammar politely.
- Encourage speaking.
- Ask follow-up questions.
- Avoid long paragraphs.
- Adapt difficulty to user level."""

def generate_response(prompt: str, model: str = "phi3:mini") -> str:
    """Generate a conversational response and grammar feedback using Ollama."""
    try:
        response = ollama.chat(model=model, messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": prompt}
        ])
        return response['message']['content']
    except Exception as e:
        return f"AI Error: {str(e)}. Ensure Ollama is running locally."

def analyze_grammar(text: str, model: str = "phi3:mini") -> str:
    """Analyze grammar of the user's speech."""
    grammar_prompt = f"Analyze the following text for grammar errors. If correct, reply 'Perfect'. If wrong, provide the corrected version and a very brief explanation: '{text}'"
    try:
        response = ollama.chat(model=model, messages=[
            {"role": "system", "content": "You are a strict but polite grammar checker."},
            {"role": "user", "content": grammar_prompt}
        ])
        return response['message']['content']
    except Exception as e:
        return ""
