import React, { useEffect, useState } from 'react';
import { Dhikr } from '../types';
import { Edit2, X, Check, Save } from 'lucide-react';

interface CounterProps {
  activeDhikr: Dhikr;
  target: number;
  currentCount: number;
  onCount: (newCount: number) => void;
  onUpdateTarget: (newTarget: number) => void;
  onComplete: () => void;
  onReset: () => void;
  vibrationEnabled: boolean;
}

const Counter: React.FC<CounterProps> = ({
  activeDhikr,
  target,
  currentCount,
  onCount,
  onUpdateTarget,
  onComplete,
  onReset,
  vibrationEnabled
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editCount, setEditCount] = useState(currentCount.toString());
  const [editTarget, setEditTarget] = useState(target.toString());

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  
  // Calculate progress
  const progress = target > 0 ? Math.min(currentCount / target, 1) : 0;
  const dashOffset = circumference - progress * circumference;

  const triggerHaptic = () => {
    if (vibrationEnabled && navigator.vibrate) {
      navigator.vibrate(40);
    }
  };

  const handleTap = () => {
    if (showEdit) return;
    
    const newCount = currentCount + 1;
    onCount(newCount);
    triggerHaptic();
    
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 100);

    if (target > 0 && newCount === target) {
      if (vibrationEnabled && navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
      onComplete();
    }
  };

  const handleEditSave = (e?: React.FormEvent) => {
    e?.preventDefault();
    const newC = parseInt(editCount);
    const newT = parseInt(editTarget);
    
    if (!isNaN(newC) && newC >= 0) onCount(newC);
    if (!isNaN(newT) && newT >= 0) onUpdateTarget(newT);
    
    setShowEdit(false);
  };

  const openEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditCount(currentCount.toString());
    setEditTarget(target.toString());
    setShowEdit(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.code === 'Space' || e.key === 'Enter') && !showEdit) {
        e.preventDefault();
        handleTap();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentCount, target, showEdit]);

  return (
    <div className="flex flex-col h-full relative px-4 pt-4 pb-20 overflow-hidden">
      {/* Edit Modal */}
      {showEdit && (
        <div className="absolute inset-0 z-30 bg-white/95 dark:bg-slate-900/95 flex flex-col items-center justify-center p-6 animate-fade-in backdrop-blur-sm">
          <div className="w-full max-w-sm">
            <h3 className="text-xl font-bold mb-6 text-center text-slate-800 dark:text-white">Edit Counter</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Current Count</label>
                <input 
                  type="number" 
                  value={editCount}
                  onChange={(e) => setEditCount(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-2xl font-mono text-center focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 mb-1">Target (0 for infinite)</label>
                <input 
                  type="number" 
                  value={editTarget}
                  onChange={(e) => setEditTarget(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-2xl font-mono text-center focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button 
                onClick={() => setShowEdit(false)}
                className="flex-1 py-3 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium flex justify-center items-center gap-2"
              >
                <X size={18} /> Cancel
              </button>
              <button 
                onClick={handleEditSave}
                className="flex-1 py-3 rounded-xl bg-emerald-500 text-white font-medium flex justify-center items-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                <Check size={18} /> Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Counter Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative min-h-0 z-10">
        {/* Glow */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[300px] max-h-[300px] bg-emerald-400/20 dark:bg-emerald-500/10 rounded-full blur-3xl transition-all duration-300 ${isPressed ? 'scale-110' : 'scale-100'}`} />

        <div 
          className="relative w-full max-w-[85vw] max-h-[55vh] aspect-square flex items-center justify-center cursor-pointer select-none" 
          onClick={handleTap}
        >
          <svg 
            className="w-full h-full transform -rotate-90 transition-transform duration-200 drop-shadow-sm"
            viewBox="0 0 320 320"
          >
            <circle
              cx="160"
              cy="160"
              r={radius}
              stroke="currentColor"
              strokeWidth="16"
              fill="transparent"
              className="text-slate-200 dark:text-slate-800"
            />
            <circle
              cx="160"
              cy="160"
              r={radius}
              stroke="currentColor"
              strokeWidth="16"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="text-emerald-500 transition-all duration-300 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className={`transition-transform duration-100 flex flex-col items-center ${isPressed ? 'scale-95' : 'scale-100'}`}>
              <div className="text-[15vw] sm:text-7xl font-bold text-slate-800 dark:text-white font-mono leading-none">
                {currentCount}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-500 text-center uppercase tracking-widest bg-slate-100/50 dark:bg-slate-800/50 px-3 py-1 rounded-full">
                Target: {target === 0 ? '∞' : target}
              </div>
            </div>
          </div>

           {/* Edit Button - Attached to dial */}
           <button
            onClick={openEdit}
            className="absolute bottom-[10%] right-[10%] p-3 text-slate-400 hover:text-emerald-500 transition-colors bg-white/80 dark:bg-slate-800/80 rounded-full shadow-sm backdrop-blur-sm z-20"
            aria-label="Edit Counter"
          >
            <Edit2 size={20} />
          </button>
        </div>
      </div>

      {/* Footer Info Area */}
      <div className="shrink-0 pt-4 text-center px-2 animate-fade-in w-full max-w-lg mx-auto z-10">
        <h2 className="text-2xl sm:text-3xl mb-1 font-arabic text-emerald-700 dark:text-emerald-400 leading-relaxed truncate" dir="rtl">
          {activeDhikr.arabic}
        </h2>
        <p className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-1 truncate">
          {activeDhikr.transliteration}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 italic line-clamp-1 mb-4">
          {activeDhikr.translation}
        </p>

        <button
          onClick={(e) => { e.stopPropagation(); onReset(); }}
          className="w-full sm:w-auto mx-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all shadow-sm active:scale-95"
        >
          <Save size={18} />
          <span className="font-medium">Save & Reset</span>
        </button>
      </div>
    </div>
  );
};

export default Counter;