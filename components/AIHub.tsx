import React, { useState } from 'react';
import { Dhikr } from '../types';
import { getDhikrInsight, getDhikrSuggestion } from '../services/geminiService';
import { Sparkles, BrainCircuit, ArrowRight, Loader2 } from 'lucide-react';
import { PRESET_DHIKRS } from '../constants';

interface AIHubProps {
  currentDhikr: Dhikr;
  customDhikrs: Dhikr[];
  onSelectDhikr: (dhikr: Dhikr) => void;
}

const AIHub: React.FC<AIHubProps> = ({ currentDhikr, customDhikrs, onSelectDhikr }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  
  const [mood, setMood] = useState('');
  const [suggestions, setSuggestions] = useState<Dhikr[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const handleGetInsight = async () => {
    setLoadingInsight(true);
    setInsight(null);
    const text = await getDhikrInsight(currentDhikr);
    setInsight(text);
    setLoadingInsight(false);
  };

  const handleGetSuggestions = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;
    
    setLoadingSuggestions(true);
    setSuggestions([]);
    const allDhikrs = [...PRESET_DHIKRS, ...customDhikrs];
    const results = await getDhikrSuggestion(mood, allDhikrs);
    setSuggestions(results);
    setLoadingSuggestions(false);
  };

  return (
    <div className="pb-24 px-4 pt-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
        <Sparkles className="text-emerald-500" /> AI Assistant
        <span className="text-xs font-normal bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-2 py-0.5 rounded-full">Gemini</span>
      </h2>

      {/* Insight Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-slate-700 dark:text-slate-200">Current Dhikr Insight</h3>
          <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded">
            {currentDhikr.transliteration}
          </span>
        </div>
        
        {insight ? (
          <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg border border-emerald-100 dark:border-emerald-800/50">
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{insight}</p>
          </div>
        ) : (
          <div className="text-center py-4">
             {loadingInsight ? (
               <div className="flex justify-center items-center gap-2 text-emerald-500">
                 <Loader2 className="animate-spin" size={20} /> Generating insight...
               </div>
             ) : (
               <button 
                 onClick={handleGetInsight}
                 className="w-full bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 text-emerald-600 dark:text-emerald-400 py-3 rounded-lg text-sm font-medium transition-colors border border-dashed border-emerald-200 dark:border-emerald-800/50"
               >
                 Generate Spiritual Insight
               </button>
             )}
          </div>
        )}
      </div>

      {/* Mood Suggestion Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-4 flex items-center gap-2">
          <BrainCircuit size={18} /> Mood-based Suggestions
        </h3>
        
        <form onSubmit={handleGetSuggestions} className="flex gap-2 mb-6">
          <input 
            type="text" 
            placeholder="How are you feeling? (e.g., Anxious, Grateful)" 
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="flex-1 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
          />
          <button 
            type="submit" 
            disabled={loadingSuggestions || !mood.trim()}
            className="bg-emerald-500 text-white p-3 rounded-lg hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loadingSuggestions ? <Loader2 className="animate-spin" /> : <ArrowRight />}
          </button>
        </form>

        <div className="space-y-3">
          {suggestions.length > 0 && (
            <p className="text-xs text-slate-400 mb-2">Suggested for "{mood}":</p>
          )}
          {suggestions.map(s => (
            <div 
              key={s.id} 
              onClick={() => onSelectDhikr(s)}
              className="p-3 rounded-lg border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-900/10 cursor-pointer hover:bg-emerald-100 dark:hover:bg-emerald-900/20 transition-colors flex justify-between items-center"
            >
              <div>
                <p className="font-medium text-slate-800 dark:text-emerald-100">{s.transliteration}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{s.translation.substring(0, 40)}...</p>
              </div>
              <ArrowRight size={14} className="text-emerald-400" />
            </div>
          ))}
          {suggestions.length === 0 && !loadingSuggestions && mood && (
             <div className="text-center text-slate-400 text-sm py-2">Try a different mood description.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIHub;