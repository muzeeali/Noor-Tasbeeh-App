import React, { useState, useEffect } from 'react';
import { Dhikr, DhikrSession, AppSettings } from './types';
import { PRESET_DHIKRS } from './constants';
import Counter from './components/Counter';
import Library from './components/Library';
import HistoryLog from './components/HistoryLog';
import Settings from './components/Settings';
import Navigation from './components/Navigation';

// Modal for Goal Completion
const GoalModal = ({ onClose, onSave, onContinue }: { onClose: () => void, onSave: () => void, onContinue: () => void }) => (
  <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl transform transition-all scale-100">
      <h2 className="text-2xl font-bold text-center mb-2 text-slate-800 dark:text-white">Alhamdulillah!</h2>
      <p className="text-center text-slate-600 dark:text-slate-300 mb-6">You have reached your goal.</p>
      
      <div className="space-y-3">
        <button 
          onClick={onSave}
          className="w-full py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 transition-all"
        >
          Save & Finish
        </button>
        <button 
          onClick={onContinue}
          className="w-full py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
        >
          Continue Reciting
        </button>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  // --- STATE ---
  const [currentView, setCurrentView] = useState('counter');
  
  // Data State - Initialize lazily to prevent overwriting localStorage on first render
  const [customDhikrs, setCustomDhikrs] = useState<Dhikr[]>(() => {
    try {
      const saved = localStorage.getItem('noor_custom_dhikrs');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [history, setHistory] = useState<DhikrSession[]>(() => {
    try {
      const saved = localStorage.getItem('noor_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });
  
  // Settings State
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('noor_settings');
      return saved ? JSON.parse(saved) : { darkMode: false, vibration: true, sound: false };
    } catch (e) { return { darkMode: false, vibration: true, sound: false }; }
  });

  // Session State
  const [activeDhikr, setActiveDhikr] = useState<Dhikr>(PRESET_DHIKRS[0]);
  const [currentCount, setCurrentCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [showGoalModal, setShowGoalModal] = useState(false);

  // --- INITIALIZATION & PERSISTENCE ---
  
  useEffect(() => {
    // Load session separately as it depends on derived data (activeDhikr lookup)
    const savedSession = localStorage.getItem('noor_current_session');
    
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession);
        const allDhikrs = [...PRESET_DHIKRS, ...customDhikrs];
        const foundDhikr = allDhikrs.find(d => d.id === session.dhikrId);
        if (foundDhikr) {
          setActiveDhikr(foundDhikr);
          setCurrentCount(session.count);
          setTarget(session.target);
        }
      } catch (e) { console.error("Error loading session", e); }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Effects to save data
  useEffect(() => localStorage.setItem('noor_custom_dhikrs', JSON.stringify(customDhikrs)), [customDhikrs]);
  useEffect(() => localStorage.setItem('noor_history', JSON.stringify(history)), [history]);
  useEffect(() => {
    localStorage.setItem('noor_settings', JSON.stringify(settings));
    // Apply Dark Mode
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);
  
  // Save current session progress
  useEffect(() => {
    const sessionData = {
      dhikrId: activeDhikr.id,
      count: currentCount,
      target: target
    };
    localStorage.setItem('noor_current_session', JSON.stringify(sessionData));
  }, [activeDhikr, currentCount, target]);

  // --- HANDLERS ---

  const handleSelectDhikr = (dhikr: Dhikr) => {
    setActiveDhikr(dhikr);
    setCurrentCount(0);
    setTarget(dhikr.defaultTarget);
    setCurrentView('counter');
  };

  const handleAddCustomDhikr = (dhikr: Dhikr) => {
    setCustomDhikrs([...customDhikrs, dhikr]);
  };

  const handleDeleteCustomDhikr = (id: string) => {
    setCustomDhikrs(customDhikrs.filter(d => d.id !== id));
    if (activeDhikr.id === id) {
      setActiveDhikr(PRESET_DHIKRS[0]);
      setCurrentCount(0);
      setTarget(33);
    }
  };

  const saveSession = () => {
    if (currentCount === 0) return;
    const newSession: DhikrSession = {
      id: Date.now().toString(),
      dhikrName: activeDhikr.transliteration,
      count: currentCount,
      date: new Date().toISOString(),
      timestamp: Date.now()
    };
    // Use callback to ensure we have latest state if called rapidly
    setHistory(prev => [newSession, ...prev]);
    setCurrentCount(0);
  };

  const handleGoalComplete = () => {
    setShowGoalModal(true);
  };

  const handleGoalSave = () => {
    saveSession();
    setShowGoalModal(false);
  };

  const handleGoalContinue = () => {
    setShowGoalModal(false);
  };

  const handleReset = () => {
    if (currentCount > 0) {
      // Automatically save session before resetting, as per request
      saveSession();
    }
  };

  // --- RENDER ---
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-hidden flex flex-col">
      
      {/* View Container */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
        {currentView === 'counter' && (
          <Counter 
            activeDhikr={activeDhikr}
            target={target}
            currentCount={currentCount}
            onCount={setCurrentCount}
            onUpdateTarget={setTarget}
            onComplete={handleGoalComplete}
            onReset={handleReset}
            vibrationEnabled={settings.vibration}
          />
        )}
        
        {currentView === 'library' && (
          <Library 
            customDhikrs={customDhikrs}
            onSelect={handleSelectDhikr}
            onAddCustom={handleAddCustomDhikr}
            onDeleteCustom={handleDeleteCustomDhikr}
            activeDhikrId={activeDhikr.id}
          />
        )}

        {currentView === 'history' && (
          <HistoryLog 
            history={history} 
            onClearHistory={() => setHistory([])}
          />
        )}

        {currentView === 'settings' && (
          <Settings 
            settings={settings}
            onUpdateSettings={setSettings}
            target={target}
            onUpdateTarget={setTarget}
          />
        )}
      </main>

      <Navigation currentView={currentView} onChangeView={setCurrentView} />

      {/* Modals */}
      {showGoalModal && (
        <GoalModal 
          onClose={() => setShowGoalModal(false)}
          onSave={handleGoalSave}
          onContinue={handleGoalContinue}
        />
      )}
    </div>
  );
};

export default App;