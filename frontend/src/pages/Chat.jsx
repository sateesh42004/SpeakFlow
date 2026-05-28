import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, ArrowLeft } from 'lucide-react';

function Chat() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      <header className="p-4 border-b border-slate-800 flex items-center">
        <Link to="/" className="mr-4 text-slate-400 hover:text-white">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-semibold">Speaking Session</h1>
      </header>
      
      <main className="flex-grow p-4 flex flex-col items-center justify-center">
        <div className="text-center mb-12">
          <p className="text-slate-400 mb-2">AI is ready. Press the microphone to speak.</p>
        </div>
        
        <button className="bg-blue-600 hover:bg-blue-500 rounded-full p-8 shadow-lg shadow-blue-500/20 transition transform hover:scale-105">
          <Mic size={48} className="text-white" />
        </button>
      </main>
    </div>
  );
}

export default Chat;
