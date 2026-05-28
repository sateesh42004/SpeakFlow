import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function Settings() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-slate-100">
      <header className="p-4 border-b border-slate-800 flex items-center">
        <Link to="/" className="mr-4 text-slate-400 hover:text-white">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-xl font-semibold">Settings</h1>
      </header>
      
      <main className="p-6 max-w-xl">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">AI Model</label>
            <select className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-100 focus:outline-none focus:border-blue-500">
              <option>Phi-3 Mini (Fastest)</option>
              <option>Llama 3 8B (Recommended)</option>
              <option>Gemma 2B</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Difficulty Level</label>
            <select className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-100 focus:outline-none focus:border-blue-500">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
