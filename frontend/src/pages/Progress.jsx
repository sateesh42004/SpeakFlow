import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';

function Progress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/progress");
        if (response.ok) {
          const data = await response.json();
          setProgress(data);
        }
      } catch (error) {
        console.error("Error fetching progress", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      <header className="p-4 border-b border-slate-800 flex items-center">
        <Link to="/" className="mr-4 text-slate-400 hover:text-white">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-semibold">Your Progress</h1>
      </header>
      
      <main className="p-6 max-w-4xl mx-auto w-full">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="animate-spin text-blue-500" size={48} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
              <h3 className="text-slate-400 mb-2 font-medium">Fluency Score</h3>
              <p className="text-4xl font-bold text-blue-400">
                {progress ? progress.fluency_score.toFixed(1) : "0.0"}%
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
              <h3 className="text-slate-400 mb-2 font-medium">Grammar Score</h3>
              <p className="text-4xl font-bold text-emerald-400">
                {progress ? progress.grammar_score.toFixed(1) : "0.0"}%
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
              <h3 className="text-slate-400 mb-2 font-medium">Speaking Streak</h3>
              <p className="text-4xl font-bold text-orange-400">
                {progress ? progress.streak : "0"} Days
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Progress;
