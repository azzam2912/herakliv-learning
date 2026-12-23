import { createContext, useContext, useEffect, useState } from 'react';
import en from './locales/en.js';
import id from './locales/id.js';

const translations = { en, id };
const STORAGE_KEY = 'hl_lang';

function detectDefault() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'id') return stored;
  } catch { /* storage blocked */ }
  return 'id';
}

const get = (obj, path) => path.split('.').reduce((acc, k) => acc?.[k], obj);

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectDefault);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch { /* storage blocked */ }
  };

  // UI strings: t('key', { n: 3 }) fills {n}.
  const t = (key, vars) => {
    const val = get(translations[lang], key) ?? get(translations.en, key) ?? key;
    if (typeof val !== 'string' || !vars) return val;
    return val.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
  };

  // Content: { id, en } objects from src/data. Plain strings are the same in both languages.
  const tx = (v) => (v && typeof v === 'object' ? v[lang] ?? v.en : v);

  return <I18nContext.Provider value={{ lang, setLang, t, tx }}>{children}</I18nContext.Provider>;
}

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useT must be used inside I18nProvider');
  return ctx;
}
