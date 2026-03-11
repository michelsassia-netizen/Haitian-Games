import { SponsorCard } from '@/components/product/sponsor-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useLocaleServer } from '@/lib/i18n/server';
import Link from 'next/link';

export default function SplashPage({ params }: { params: { locale: string } }) {
  const t = useLocaleServer(params.locale);

  return (
    <div className="space-y-4 pt-8">
      <ScreenCard>
        <p className="text-xs uppercase tracking-[0.25em] text-accentSecondary">AlasoGame</p>
        <h2 className="mt-2 text-3xl font-bold leading-tight">{t('splash.title')}</h2>
        <p className="mt-3 text-sm text-textMuted">{t('splash.subtitle')}</p>
      </ScreenCard>

      <SponsorCard name="Ayiti Connect" tag={t('sponsors.featured')} description={t('home.sponsorCopy')} />

      <Link href={`/${params.locale}/onboarding`} className="block rounded-xl bg-accent px-4 py-3 text-center font-semibold text-background">
        {t('splash.cta')}
      </Link>
    </div>
  );
}
