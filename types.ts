export interface Dhikr {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  defaultTarget: number;
  category: 'Fundamentals' | 'High Reward' | 'Comprehensive' | 'Custom';
}

export interface DhikrSession {
  id: string;
  dhikrName: string;
  count: number;
  date: string; // ISO String
  timestamp: number;
}

export interface AppSettings {
  darkMode: boolean;
  vibration: boolean;
  sound: boolean; // Reserved for future
}