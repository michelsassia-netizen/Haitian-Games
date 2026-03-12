'use client';

import { createContext, useContext } from 'react';
import { translate, type AppLocale } from './messages';
import type { TranslationKey } from './types';

type LocaleContextValue = {
  locale: AppLocale;
  t: (key: TranslationKey) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  children
}: {
  locale: AppLocale;
  children: React.ReactNode;
}) {
  const t = (key: TranslationKey) => translate(locale, key);

  return (
    <LocaleContext.Provider value={{ locale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return context;
}
