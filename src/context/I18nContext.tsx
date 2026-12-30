import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  resolveInitialLocale,
  STORAGE_KEY_LOCALE,
  type AppLocale,
} from '../utils/i18n';
import { TRANSLATIONS, type TranslationTree } from '../utils/translations';

interface I18nContextValue {
  locale: AppLocale;
  setLocale: (next: AppLocale) => void;
  t: TranslationTree;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function detectInitialLocale(): AppLocale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_LOCALE);
    const browserLangs =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];
    return resolveInitialLocale(saved, browserLangs);
  } catch {
    return 'id';
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>(detectInitialLocale);

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.docTitle;
  }, [locale, t.docTitle]);

  function setLocale(next: AppLocale) {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY_LOCALE, next);
    } catch {
      // Ignore storage quota errors
    }
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
