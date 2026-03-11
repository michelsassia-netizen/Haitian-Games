'use client';

import { InterstitialSponsorPlaceholder } from '@/components/product/interstitial-sponsor-placeholder';
import { useLocale } from '@/lib/i18n/locale-provider';

export default function LocaleLoading() {
  const { t } = useLocale();

  return (
    <div className="space-y-4 pt-6">
      <InterstitialSponsorPlaceholder
        title={t('sponsors.interstitialTitle')}
        body={t('sponsors.interstitialBody')}
        brand={t('sponsors.interstitialBrand')}
        featuredTag={t('sponsors.featured')}
      />
    </div>
  );
}
