import { en } from './dictionaries/en';
import { fr } from './dictionaries/fr';
import { ht } from './dictionaries/ht';
import type { Dictionary, TranslationKey } from './types';

export const locales = ['ht', 'fr', 'en'] as const;
export type AppLocale = (typeof locales)[number];

const dictionaries: Record<AppLocale, Dictionary> = { ht, fr, en };

export const isValidLocale = (value: string): value is AppLocale =>
  locales.includes(value as AppLocale);

export const getDictionary = (locale: string): Dictionary =>
  dictionaries[isValidLocale(locale) ? locale : 'en'];

export function translate(locale: string, key: TranslationKey): string {
  const dictionary = getDictionary(locale);
  return key.split('.').reduce<unknown>((acc, segment) => {
    if (typeof acc !== 'object' || acc === null || !(segment in acc)) {
      return '';
    }
    return (acc as Record<string, unknown>)[segment];
  }, dictionary) as string;
}
