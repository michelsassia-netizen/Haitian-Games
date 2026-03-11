import { LanguageSelector } from '@/components/i18n/language-selector';
import { SponsorCard } from '@/components/product/sponsor-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useLocaleServer } from '@/lib/i18n/server';
import Link from 'next/link';

export default function OnboardingPage({ params }: { params: { locale: string } }) {
  const t = useLocaleServer(params.locale);

  return (
    <div className="space-y-4">
      <ScreenCard>
        <h2 className="text-2xl font-bold">{t('onboarding.title')}</h2>
        <p className="mt-3 text-sm text-textMuted">{t('onboarding.subtitle')}</p>
      </ScreenCard>

      <SponsorCard name="Lakou Digital" tag={t('sponsors.sectionTitle')} description={t('home.sponsorCopy')} />

      <ScreenCard>
        <LanguageSelector mode="stacked" />
        <p className="mt-2 text-xs text-textMuted">{t('onboarding.languageHint')}</p>
      </ScreenCard>

      <Link
        href={`/${params.locale}/auth/sign-up`}
        className="block rounded-xl bg-accent px-4 py-3 text-center font-semibold text-background"
      >
        {t('onboarding.chooseLanguageCta')}
      </Link>
    </div>
  );
}
