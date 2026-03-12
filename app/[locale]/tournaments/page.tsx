import { SponsorCard } from '@/components/product/sponsor-card';
import { TournamentCard } from '@/components/product/tournament-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useLocaleServer } from '@/lib/i18n/server';

export default function TournamentsPage({ params }: { params: { locale: string } }) {
  const t = useLocaleServer(params.locale);

  return (
    <div className="space-y-4">
      <ScreenCard>
        <h2 className="text-xl font-semibold">{t('tournaments.title')}</h2>
        <p className="text-sm text-textMuted">{t('tournaments.subtitle')}</p>
      </ScreenCard>

      <SponsorCard
        name={t('sponsors.tournamentBrand')}
        tag={t('sponsors.featured')}
        description={t('sponsors.tournamentBody')}
      />

      <TournamentCard
        title={t('tournaments.cardOneTitle')}
        status={t('tournaments.live')}
        starts={`${t('tournaments.starts')}: 20:00`}
        cta={t('tournaments.join')}
      />
      <TournamentCard
        title={t('tournaments.cardTwoTitle')}
        status={t('tournaments.upcoming')}
        starts={`${t('tournaments.starts')}: ${t('tournaments.saturday')}`}
        cta={t('tournaments.join')}
      />
    </div>
  );
}
