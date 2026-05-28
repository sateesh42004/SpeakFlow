import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function Progress() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      <header className="p-4 border-b border-slate-800 flex items-center">
        <Link to="/" className="mr-4 text-slate-400 hover:text-white">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-semibold">Your Progress</h1>
      </header>
      
      <main className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-slate-400 mb-2">Fluency Score</h3>
            <p className="text-3xl font-bold text-blue-400">0%</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-slate-400 mb-2">Grammar Score</h3>
            <p className="text-3xl font-bold text-emerald-400">0%</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-slate-400 mb-2">Speaking Streak</h3>
            <p className="text-3xl font-bold text-orange-400">0 Days</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Progress;
