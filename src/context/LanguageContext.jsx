import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

const STORAGE_KEY = 'vera_luxury_lang';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'ku-sorani';
  });

  const activeLangMeta = useMemo(
    () => LANGUAGES.find((item) => item.id === lang) || LANGUAGES[0],
    [lang]
  );

  const dir = activeLangMeta.dir;
  const strings = TRANSLATIONS[lang] || TRANSLATIONS['ku-sorani'];

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = activeLangMeta.htmlLang;
    document.documentElement.dataset.lang = lang;
    document.title = strings.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, dir, activeLangMeta.htmlLang, strings.metaTitle]);

  const t = (path) => {
    const parts = path.split('.');
    let cursor = strings;
    for (const part of parts) {
      if (cursor && typeof cursor === 'object' && part in cursor) {
        cursor = cursor[part];
      } else {
        return path;
      }
    }
    return cursor;
  };

  const localize = (value) => {
    if (!value || typeof value !== 'object') return value ?? '';
    return value[lang] ?? value['ku-sorani'] ?? value.en ?? '';
  };

  const formatPrice = (amount) => {
    const num = Number(amount) || 0;
    const formatted = new Intl.NumberFormat('en-US').format(num);
    return `${formatted} ${strings.currency}`;
  };

  const value = {
    lang,
    setLang,
    dir,
    languages: LANGUAGES,
    strings,
    t,
    localize,
    formatPrice,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
