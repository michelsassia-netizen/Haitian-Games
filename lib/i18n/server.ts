import { translate } from './messages';
import type { TranslationKey } from './types';

export function useLocaleServer(locale: string) {
  return (key: TranslationKey) => translate(locale, key);
}
