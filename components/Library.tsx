import React, { useState } from 'react';
import { Dhikr } from '../types';
import { PRESET_DHIKRS } from '../constants';
import { Plus, Trash2, BookOpen } from 'lucide-react';

interface LibraryProps {
  customDhikrs: Dhikr[];
  onSelect: (dhikr: Dhikr) => void;
  onAddCustom: (dhikr: Dhikr) => void;
  onDeleteCustom: (id: string) => void;
  activeDhikrId: string;
}

const Library: React.FC<LibraryProps> = ({ customDhikrs, onSelect, onAddCustom, onDeleteCustom, activeDhikrId }) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form State
  const [newArabic, setNewArabic] = useState('');
  const [newTrans, setNewTrans] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newTarget, setNewTarget] = useState('33');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDhikr: Dhikr = {
      id: `custom_${Date.now()}`,
      arabic: newArabic,
      transliteration: newTrans,
      translation: newMeaning,
      defaultTarget: parseInt(newTarget) || 33,
      category: 'Custom'
    };
    onAddCustom(newDhikr);
    setShowAddForm(false);
    setNewArabic('');
    setNewTrans('');
    setNewMeaning('');
    setNewTarget('33');
  };

  const DhikrCard = ({ dhikr, isCustom }: { dhikr: Dhikr; isCustom: boolean }) => (
    <div 
      onClick={() => onSelect(dhikr)}
      className={`p-4 rounded-xl border mb-3 cursor-pointer transition-all ${
        activeDhikrId === dhikr.id 
          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 shadow-md' 
          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700'
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{dhikr.transliteration}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{dhikr.translation}</p>
        </div>
        <div className="flex flex-col items-end pl-2">
          <span className="text-lg font-arabic text-emerald-600 dark:text-emerald-400" dir="rtl">{dhikr.arabic}</span>
          <div className="flex items-center gap-2 mt-2">
             <span className="text-xs font-mono bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300">
               {dhikr.defaultTarget}x
             </span>
             {isCustom && (
               <button 
                 onClick={(e) => { e.stopPropagation(); onDeleteCustom(dhikr.id); }}
                 className="text-red-400 hover:text-red-600 p-1"
               >
                 <Trash2 size={14} />
               </button>
             )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-24 px-4 pt-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
        <BookOpen className="text-emerald-500" /> Dhikr Library
      </h2>

      {/* Tabs */}
      <div className="flex p-1 bg-slate-200 dark:bg-slate-800 rounded-lg mb-6">
        <button
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'presets' ? 'bg-white dark:bg-slate-700 shadow text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}
          onClick={() => setActiveTab('presets')}
        >
          Presets
        </button>
        <button
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'custom' ? 'bg-white dark:bg-slate-700 shadow text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}
          onClick={() => setActiveTab('custom')}
        >
          My Dhikrs
        </button>
      </div>

      {activeTab === 'presets' ? (
        <div className="space-y-4">
          {['Fundamentals', 'High Reward', 'Comprehensive'].map((cat) => (
            <div key={cat}>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 mt-4 ml-1">{cat}</h3>
              {PRESET_DHIKRS.filter(d => d.category === cat).map(d => (
                <DhikrCard key={d.id} dhikr={d} isCustom={false} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div>
          {showAddForm ? (
            <form onSubmit={handleAddSubmit} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm mb-4">
              <h3 className="font-semibold mb-4 dark:text-white">New Custom Dhikr</h3>
              
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Transliteration (Name)"
                  required
                  value={newTrans}
                  onChange={(e) => setNewTrans(e.target.value)}
                  className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Arabic Text"
                  dir="rtl"
                  value={newArabic}
                  onChange={(e) => setNewArabic(e.target.value)}
                  className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none font-arabic"
                />
                <input
                  type="text"
                  placeholder="Meaning"
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <input
                  type="number"
                  placeholder="Target Count"
                  min="1"
                  required
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
                <div className="flex gap-2 mt-2">
                  <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 py-2 text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded hover:bg-slate-200">Cancel</button>
                  <button type="submit" className="flex-1 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-600 font-medium">Save</button>
                </div>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full py-3 mb-4 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2 hover:border-emerald-500 hover:text-emerald-500 transition-colors"
            >
              <Plus size={20} /> Create New Dhikr
            </button>
          )}

          {customDhikrs.length === 0 && !showAddForm ? (
            <div className="text-center py-10 text-slate-400">
              <p>No custom Dhikrs yet.</p>
            </div>
          ) : (
            customDhikrs.map(d => <DhikrCard key={d.id} dhikr={d} isCustom={true} />)
          )}
        </div>
      )}
    </div>
  );
};

export default Library;