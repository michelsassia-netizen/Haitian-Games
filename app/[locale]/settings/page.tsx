'use client';

import { LanguageSelector } from '@/components/i18n/language-selector';
import { SponsorCard } from '@/components/product/sponsor-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useLocale } from '@/lib/i18n/locale-provider';
import { signOut } from '@/lib/supabase/auth';
import { useParams, useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams<{ locale: string }>();

  async function onSignOut() {
    await signOut();
    router.push(`/${params.locale}/auth/sign-in`);
  }

  return (
    <div className="space-y-4">
      <ScreenCard>
        <h2 className="text-xl font-semibold">{t('settings.title')}</h2>
      </ScreenCard>

      <ScreenCard>
        <h3 className="text-base font-semibold">{t('settings.languageTitle')}</h3>
        <p className="mb-3 mt-1 text-sm text-textMuted">{t('settings.languageDescription')}</p>
        <LanguageSelector mode="stacked" />
      </ScreenCard>

      <ScreenCard>
        <ul className="space-y-2 text-sm">
          <li className="rounded-xl bg-background px-3 py-2">{t('settings.account')}</li>
          <li className="rounded-xl bg-background px-3 py-2">{t('settings.security')}</li>
          <li className="rounded-xl bg-background px-3 py-2">{t('settings.notifications')}</li>
        </ul>
      </ScreenCard>

      <SponsorCard name="Konbit Pay" tag={t('sponsors.sectionTitle')} description={t('home.sponsorCopy')} />

      <button
        onClick={onSignOut}
        className="w-full rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-textPrimary"
      >
        {t('common.logout')}
      </button>
    </div>
  );
}
