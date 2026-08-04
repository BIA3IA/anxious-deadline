import { useState } from 'react';

export type Language = 'en' | 'it';

const LANGUAGE_STORAGE_KEY = 'deadline-language';

export const copy = {
  en: {
    defaultTitle: 'THE EXAM',
    days: 'DAYS',
    hours: 'HOURS',
    minutes: 'MINUTES',
    seconds: 'SECONDS',
    timerLabel: (days: number, hours: number, minutes: number, seconds: number) =>
      `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`,
    dateLocale: 'en-GB',
    epitaph: 'Time keeps moving, even when you are not looking.',
    leaveMessage: 'Where do you think you are going?',
    soundOn: 'sound',
    soundOff: 'silence',
    soundLabel: 'Turn sound on or off',
    settings: 'settings',
    titleLabel: 'Title',
    dateLabel: 'Date and time',
    save: 'seal the date',
    reset: 'reset',
    savedLocally: 'Saved in this browser only.',
    catLabel: 'The oracle cat meows',
    finalArrival: 'It has arrived.',
    finalTime: 'There is no time left.',
  },
  it: {
    defaultTitle: 'L’ESAME',
    days: 'GIORNI',
    hours: 'ORE',
    minutes: 'MINUTI',
    seconds: 'SECONDI',
    timerLabel: (days: number, hours: number, minutes: number, seconds: number) =>
      `${days} giorni, ${hours} ore, ${minutes} minuti, ${seconds} secondi`,
    dateLocale: 'it-IT',
    epitaph: 'Il tempo continua anche quando non stai guardando.',
    leaveMessage: 'Dove credi di andare?',
    soundOn: 'suono',
    soundOff: 'silenzio',
    soundLabel: 'Attiva o disattiva il suono',
    settings: 'impostazioni',
    titleLabel: 'Titolo',
    dateLabel: 'Data e ora',
    save: 'sigilla la data',
    reset: 'ripristina',
    savedLocally: 'Salvata solo in questo browser.',
    catLabel: 'Il gatto oracolo miagola',
    finalArrival: 'È arrivata.',
    finalTime: 'Non c’è più tempo.',
  },
} as const;

export function getSavedLanguage(): Language {
  try {
    return sessionStorage.getItem(LANGUAGE_STORAGE_KEY) === 'it' ? 'it' : 'en';
  } catch {
    return 'en';
  }
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(getSavedLanguage);
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      sessionStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // The interface still works if storage is unavailable.
    }
  };
  return [language, setLanguage] as const;
}
