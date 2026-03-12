'use client';

import { locales } from '@/lib/i18n/messages';
import { useLocale } from '@/lib/i18n/locale-provider';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function LanguageSelector({
  mode = 'compact'
}: {
  mode?: 'compact' | 'stacked';
}) {
  const pathname = usePathname();
  const { t } = useLocale();
  const segments = pathname.split('/');

  return (
    <div className={clsx('space-y-2', mode === 'compact' ? 'text-right' : '')}>
      {mode === 'stacked' ? (
        <p className="text-sm font-medium text-textMuted">{t('onboarding.languageLabel')}</p>
      ) : null}
      <div className="flex gap-1 rounded-xl bg-card p-1">
        {locales.map((locale) => {
          const href = ['/', locale, ...segments.slice(2)].join('/').replace(/\/+/g, '/');
          const selected = segments[1] === locale;

          return (
            <Link
              key={locale}
              href={href}
              onClick={() => {
                document.cookie = `preferred_locale=${locale}; path=/; max-age=31536000; samesite=lax`;
              }}
              className={clsx(
                'rounded-lg px-2 py-1 text-xs font-medium',
                selected ? 'bg-accent text-background' : 'text-textMuted'
              )}
            >
              {t(`locales.${locale}` as const)}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
