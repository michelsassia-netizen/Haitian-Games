'use client';

import { useLocale } from '@/lib/i18n/locale-provider';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';

export function BottomNav() {
  const { t } = useLocale();
  const pathname = usePathname();
  const params = useParams<{ locale: string }>();
  const locale = params.locale;

  const items = [
    { href: `/${locale}/home`, label: t('nav.home') },
    { href: `/${locale}/lobby`, label: t('nav.lobby') },
    { href: `/${locale}/profile`, label: t('nav.profile') },
    { href: `/${locale}/settings`, label: t('nav.settings') }
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-white/10 bg-card/95 p-2 backdrop-blur">
      <ul className="grid grid-cols-4 gap-2">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex justify-center rounded-xl px-2 py-3 text-xs font-medium ${
                  active ? 'bg-accent text-background' : 'text-textMuted'
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
