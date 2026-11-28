import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../i18n/translations';
import { ACCENTS } from '../data/site';

const PrefContext = createContext(null);

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible : on ignore */
  }
};

const initialLang = () => {
  const saved = read('ha-lang', null);
  if (saved === 'fr' || saved === 'en') return saved;
  const nav = typeof navigator !== 'undefined' ? navigator.language : 'fr';
  return nav?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
};

export function PreferencesProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const [accent, setAccent] = useState(() => read('ha-accent', ACCENTS[0].id));

  useEffect(() => {
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    write('ha-lang', lang);
  }, [lang]);

  useEffect(() => {
    const found = ACCENTS.find((a) => a.id === accent) ?? ACCENTS[0];
    document.documentElement.style.setProperty('--accent', found.hex);
    write('ha-accent', found.id);
  }, [accent]);

  const value = useMemo(
    () => ({ lang, setLang, t: translations[lang], accent, setAccent }),
    [lang, accent]
  );
  return <PrefContext.Provider value={value}>{children}</PrefContext.Provider>;
}

export const usePrefs = () => useContext(PrefContext);
