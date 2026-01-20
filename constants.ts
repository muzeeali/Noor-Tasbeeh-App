import { Dhikr } from './types';

export const PRESET_DHIKRS: Dhikr[] = [
  // Fundamentals
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    translation: 'Glory be to Allah',
    defaultTarget: 33,
    category: 'Fundamentals'
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'All praise is due to Allah',
    defaultTarget: 33,
    category: 'Fundamentals'
  },
  {
    id: 'allahuakbar',
    arabic: 'الله أكبر',
    transliteration: 'Allahu Akbar',
    translation: 'Allah is the Greatest',
    defaultTarget: 33,
    category: 'Fundamentals'
  },
  {
    id: 'lailahaillallah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
    transliteration: 'La ilaha illallah',
    translation: 'There is no deity worthy of worship except Allah',
    defaultTarget: 100,
    category: 'Fundamentals'
  },
  // High Reward
  {
    id: 'astaghfirullah',
    arabic: 'أستغفر الله',
    transliteration: 'Astaghfirullah',
    translation: 'I seek Allah\'s forgiveness',
    defaultTarget: 100,
    category: 'High Reward'
  },
  {
    id: 'subhanallahi_wabihamdihi',
    arabic: 'سبحان الله وبحمده سبحان الله العظيم',
    transliteration: 'SubhanAllahi wa bihamdihi, SubhanAllahil Azeem',
    translation: 'Glory and praise to Allah, glory to Allah the Almighty',
    defaultTarget: 100,
    category: 'High Reward'
  },
  {
    id: 'lahawla',
    arabic: 'لا حول ولا قوة إلا بالله',
    transliteration: 'La hawla wa la quwwata illa billah',
    translation: 'There is no power or might except with Allah',
    defaultTarget: 100,
    category: 'High Reward'
  },
  {
    id: 'subhanallahi_adada',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ',
    transliteration: 'SubhanAllahi wa bihamdihi, adada khalqihi...',
    translation: 'Glory to Allah by the number of His creation...',
    defaultTarget: 3,
    category: 'High Reward'
  },
  {
    id: 'hasbunallahu',
    arabic: 'حسبنا الله ونعم الوكيل',
    transliteration: 'Hasbunallahu wa ni\'mal wakeel',
    translation: 'Allah is enough for us, and He is the best Disposer of affairs',
    defaultTarget: 100,
    category: 'High Reward'
  },
  {
    id: 'salawat',
    arabic: 'اللهم صل على محمد وعلى آل محمد',
    transliteration: 'Salawat',
    translation: 'O Allah, send blessings upon Muhammad and the family of Muhammad',
    defaultTarget: 10,
    category: 'High Reward'
  },
  // Comprehensive
  {
    id: 'kalimah_tawheed',
    arabic: 'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير',
    transliteration: 'Kalimah Tawheed (Long)',
    translation: 'None has the right to be worshipped but Allah alone...',
    defaultTarget: 10,
    category: 'Comprehensive'
  },
  {
    id: 'dua_yunus',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: 'Dua Yunus',
    translation: 'There is none worthy of worship except You, Glory to You...',
    defaultTarget: 100,
    category: 'Comprehensive'
  },
  {
    id: 'bismillah',
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: 'Bismillah',
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful',
    defaultTarget: 33,
    category: 'Comprehensive'
  },
  {
    id: 'subhanaka',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ',
    transliteration: 'Subhanaka Allahumma',
    translation: 'Glorified are You, O Allah',
    defaultTarget: 33,
    category: 'Comprehensive'
  },
  {
    id: 'audhu',
    arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration: 'A\'udhu billahi minash-shaytanir-rajeem',
    translation: 'I seek refuge in Allah from Satan, the accursed',
    defaultTarget: 1,
    category: 'Comprehensive'
  },
  {
    id: 'innalillahi',
    arabic: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    transliteration: 'Inna lillahi wa inna ilayhi raji\'un',
    translation: 'Verily we belong to Allah, and verily to Him we shall return',
    defaultTarget: 33,
    category: 'Comprehensive'
  },
  {
    id: 'radheetu',
    arabic: 'رَضِيتُ بِاللهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا',
    transliteration: 'Radheetu billahi Rabban...',
    translation: 'I am pleased with Allah as my Lord...',
    defaultTarget: 3,
    category: 'Comprehensive'
  },
  {
    id: 'yahayyu',
    arabic: 'يَا حَيُّ يَا قَيُّوْمُ بِرَحْمَتِكَ أَسْتَغِيْث',
    transliteration: 'Ya Hayyu Ya Qayyum',
    translation: 'O Living, O Self-Sustaining Sustainer! In Your Mercy I seek relief',
    defaultTarget: 33,
    category: 'Comprehensive'
  },
  {
    id: 'shahada',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ',
    transliteration: 'Shahada',
    translation: 'There is no deity but Allah, Muhammad is the Messenger of Allah',
    defaultTarget: 100,
    category: 'Comprehensive'
  },
  {
    id: 'sayyidul_istighfar',
    arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لا إِلَهَ إِلا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...',
    transliteration: 'Sayyidul Istighfar',
    translation: 'The Master of Forgiveness',
    defaultTarget: 1,
    category: 'Comprehensive'
  }
];