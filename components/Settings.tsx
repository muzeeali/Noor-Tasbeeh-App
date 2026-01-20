import React from 'react';
import { AppSettings } from '../types';
import { Moon, Sun, Smartphone, Bell, Target } from 'lucide-react';

interface SettingsProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  target: number;
  onUpdateTarget: (newTarget: number) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdateSettings, target, onUpdateTarget }) => {
  
  const toggleDarkMode = () => {
    onUpdateSettings({ ...settings, darkMode: !settings.darkMode });
  };

  const toggleVibration = () => {
    onUpdateSettings({ ...settings, vibration: !settings.vibration });
  };

  return (
    <div className="pb-24 px-4 pt-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Settings</h2>

      <div className="space-y-4">
        {/* Appearance */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Appearance</h3>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
              </div>
              <span className="font-medium text-slate-700 dark:text-slate-200">Dark Mode</span>
            </div>
            <button 
              onClick={toggleDarkMode}
              className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${settings.darkMode ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${settings.darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Feedback */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Feedback</h3>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                <Smartphone size={20} />
              </div>
              <span className="font-medium text-slate-700 dark:text-slate-200">Haptic Vibration</span>
            </div>
            <button 
              onClick={toggleVibration}
              className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${settings.vibration ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${settings.vibration ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Current Goal */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Current Session Goal</h3>
          <div className="flex items-center gap-4">
            <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
              <Target size={20} />
            </div>
            <div className="flex-1">
              <label className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Target Count</label>
              <input 
                type="number" 
                min="0"
                value={target}
                onChange={(e) => onUpdateTarget(parseInt(e.target.value) || 0)}
                className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <p className="text-xs text-slate-400 mt-1">Set to 0 for infinite counting.</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 text-xs text-slate-400">
          <p>Noor Tasbeeh v1.0.0</p>
          <p className="mt-1">Designed for focus & peace.</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;