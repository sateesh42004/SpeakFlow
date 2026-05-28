import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-slate-900 text-slate-100">
      <h1 className="text-4xl font-bold mb-8 text-blue-400">Welcome to SpeakFlow</h1>
      <p className="text-lg text-slate-300 mb-8 max-w-lg text-center">
        Your personal AI English Communication Coach. Improve your spoken English with real-time conversations and feedback.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        <Link to="/chat" className="bg-blue-600 hover:bg-blue-500 p-6 rounded-xl flex flex-col items-center transition">
          <h2 className="text-xl font-semibold mb-2">Start Conversation</h2>
          <p className="text-sm text-blue-200">Practice speaking with AI</p>
        </Link>
        <Link to="/progress" className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-6 rounded-xl flex flex-col items-center transition">
          <h2 className="text-xl font-semibold mb-2">View Progress</h2>
          <p className="text-sm text-slate-400">Check your fluency and grammar scores</p>
        </Link>
      </div>
    </div>
  );
}

export default Home;
