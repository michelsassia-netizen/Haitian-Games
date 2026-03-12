'use client';

import { BottomNav } from './bottom-nav';
import { LanguageSwitcher } from './language-switcher';
import { useLocale } from '@/lib/i18n/locale-provider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useLocale();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-background/90 px-4 py-3 backdrop-blur">
        <div>
          <h1 className="text-lg font-semibold tracking-wide">{t('app.name')}</h1>
          <p className="text-xs text-textMuted">{t('app.tagline')}</p>
        </div>
        <LanguageSwitcher />
      </header>
      <main className="flex-1 p-4 pb-24">{children}</main>
      <BottomNav />
    </div>
  );
}
