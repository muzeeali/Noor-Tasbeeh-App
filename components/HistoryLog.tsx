import React from 'react';
import { DhikrSession } from '../types';
import { Clock, Trash2, Calendar } from 'lucide-react';

interface HistoryLogProps {
  history: DhikrSession[];
  onClearHistory: () => void;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history, onClearHistory }) => {
  // Sort by newest first
  const sortedHistory = [...history].sort((a, b) => b.timestamp - a.timestamp);

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="pb-24 px-4 pt-4 max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Clock className="text-emerald-500" /> History
        </h2>
        {history.length > 0 && (
          <button 
            onClick={() => {
              if (window.confirm("Are you sure you want to clear all history?")) {
                onClearHistory();
              }
            }}
            className="text-red-500 text-sm hover:text-red-600 flex items-center gap-1 px-3 py-1 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <Trash2 size={14} /> Clear
          </button>
        )}
      </div>

      <div className="space-y-3">
        {sortedHistory.length === 0 ? (
          <div className="text-center py-16">
            <Calendar size={48} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
            <p className="text-slate-500 dark:text-slate-400">No sessions recorded yet.</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Start counting to build your streak!</p>
          </div>
        ) : (
          sortedHistory.map((session) => (
            <div key={session.id} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-4 rounded-xl flex justify-between items-center shadow-sm">
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">{session.dhikrName}</h3>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                   <span>{formatDate(session.date)}</span>
                   <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                   <span>{formatTime(session.date)}</span>
                </p>
              </div>
              <div className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-mono font-bold px-3 py-1 rounded-lg">
                {session.count}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryLog;