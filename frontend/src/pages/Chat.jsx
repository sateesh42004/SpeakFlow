import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Mic, ArrowLeft, Loader2, Square } from 'lucide-react';

function Chat() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState([]);
  const [grammarFeedback, setGrammarFeedback] = useState("");
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = handleStopRecording;
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied or unavailable.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const handleStopRecording = async () => {
    const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    const formData = new FormData();
    formData.append("file", audioBlob, "recording.webm");

    setIsProcessing(true);
    setGrammarFeedback("");

    try {
      // In development with Vite, we would typically proxy /api to localhost:8000
      // For now, we assume the backend is running at http://127.0.0.1:8000
      const response = await fetch("http://127.0.0.1:8000/api/chat/audio", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Server Error");

      const data = await response.json();
      
      setMessages(prev => [
        ...prev, 
        { role: 'user', text: data.user_text },
        { role: 'ai', text: data.ai_reply }
      ]);

      if (data.grammar_feedback && data.grammar_feedback.toLowerCase() !== "perfect") {
        setGrammarFeedback(data.grammar_feedback);
      }

      // In a full implementation, we would play data.audio_url here
    } catch (error) {
      console.error("Processing error:", error);
      alert("Failed to process audio. Is the backend running?");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      <header className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="mr-4 text-slate-400 hover:text-white">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-xl font-semibold">Speaking Session</h1>
        </div>
      </header>
      
      <main className="flex-grow p-4 flex flex-col w-full max-w-3xl mx-auto">
        <div className="flex-grow overflow-y-auto mb-6 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-500">
              Your conversation will appear here...
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-4 rounded-xl max-w-[80%] ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-200'}`}>
                  {msg.text}
                </div>
              </div>
            ))
          )}
        </div>

        {grammarFeedback && (
          <div className="bg-orange-900/40 border border-orange-500/30 p-4 rounded-xl mb-6 text-orange-200">
            <h3 className="font-semibold mb-1 flex items-center">
              Grammar Check
            </h3>
            <p className="text-sm">{grammarFeedback}</p>
          </div>
        )}
        
        <div className="flex justify-center items-center pb-8">
          <button 
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isProcessing}
            className={`rounded-full p-6 shadow-lg transition transform hover:scale-105 flex items-center justify-center w-24 h-24 ${
              isRecording ? 'bg-red-500 hover:bg-red-400 animate-pulse' : 'bg-blue-600 hover:bg-blue-500'
            } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isProcessing ? (
              <Loader2 size={40} className="text-white animate-spin" />
            ) : isRecording ? (
              <Square size={32} className="text-white fill-current" />
            ) : (
              <Mic size={40} className="text-white" />
            )}
          </button>
        </div>
      </main>
    </div>
  );
}

export default Chat;
