import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { isValidLocale, locales, type AppLocale } from '@/lib/i18n/messages';

function detectFromHeader(acceptLanguage: string | null): AppLocale {
  if (!acceptLanguage) return 'en';
  const normalized = acceptLanguage.toLowerCase();
  if (normalized.includes('ht')) return 'ht';
  if (normalized.includes('fr')) return 'fr';
  return 'en';
}

export default function IndexPage() {
  const cookieStore = cookies();
  const savedLocale = cookieStore.get('preferred_locale')?.value;

  if (savedLocale && isValidLocale(savedLocale)) {
    redirect(`/${savedLocale}/splash`);
  }

  const headerLocale = detectFromHeader(headers().get('accept-language'));
  const fallback = locales.includes(headerLocale) ? headerLocale : 'en';
  redirect(`/${fallback}/splash`);
}
