import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

function Home() {
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/challenges");
        if (response.ok) {
          const data = await response.json();
          setChallenges(data);
        }
      } catch (error) {
        console.error("Error fetching challenges", error);
      }
    };
    fetchChallenges();
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen p-8 bg-slate-900 text-slate-100">
      <div className="w-full max-w-4xl pt-8">
        <h1 className="text-4xl font-bold mb-4 text-blue-400">Welcome to SpeakFlow</h1>
        <p className="text-lg text-slate-300 mb-10 max-w-2xl">
          Your personal AI English Communication Coach. Improve your spoken English with real-time conversations and feedback.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link to="/chat" className="bg-blue-600 hover:bg-blue-500 p-8 rounded-2xl flex flex-col items-start transition shadow-lg shadow-blue-500/20 group">
            <h2 className="text-2xl font-semibold mb-2 flex items-center">
              Start Session
              <Play className="ml-2 group-hover:translate-x-1 transition" size={20} fill="currentColor" />
            </h2>
            <p className="text-blue-200">Practice free speaking with the AI</p>
          </Link>
          
          <Link to="/progress" className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-8 rounded-2xl flex flex-col items-start transition shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">View Progress</h2>
            <p className="text-slate-400">Check your fluency and grammar scores</p>
          </Link>
        </div>

        <h3 className="text-2xl font-semibold mb-6 border-b border-slate-800 pb-2">Daily Challenges</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {challenges.length > 0 ? challenges.map((challenge) => (
            <div key={challenge.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-slate-500 transition cursor-pointer">
              <h4 className="font-semibold text-lg mb-2 text-indigo-400">{challenge.title}</h4>
              <p className="text-sm text-slate-400">{challenge.description}</p>
            </div>
          )) : (
            <div className="text-slate-500 col-span-3">Loading challenges...</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
