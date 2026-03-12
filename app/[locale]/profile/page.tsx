'use client';

import { PerGameStatsCard } from '@/components/product/per-game-stats-card';
import { PlayerCard } from '@/components/profile/player-card';
import { LoadingCard } from '@/components/ui/loading-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useCurrentProfile } from '@/lib/hooks/use-current-profile';
import { useLocale } from '@/lib/i18n/locale-provider';
import { buildProgressionSnapshot } from '@/lib/progression/mock';
import Link from 'next/link';
import { useMemo } from 'react';

export default function ProfilePage({ params }: { params: { locale: string } }) {
  const { t } = useLocale();
  const progression = useMemo(() => buildProgressionSnapshot(), []);
  const { profile, isLoadingProfile } = useCurrentProfile();

  const statRows = progression.stats.map((row) => ({
    game: t(`games.${row.game}`),
    matches: row.matches,
    wins: row.wins,
    points: row.points
  }));

  return (
    <div className="space-y-4">
      <ScreenCard>
        <h2 className="text-2xl font-bold">{t('profile.profileHeading')}</h2>
        <p className="mt-2 text-sm text-textMuted">{t('profile.profileSubheading')}</p>
        <p className="mt-2 text-xs text-textMuted">
          {t('progression.favoriteGame')}: <span className="text-textPrimary">{t(`games.${progression.favoriteGame}`)}</span>
        </p>
      </ScreenCard>

      {isLoadingProfile ? (
        <LoadingCard label={t('common.loading')} />
      ) : profile ? (
        <PlayerCard
          profile={profile}
          locationLabel={t('profile.locationLabel')}
          fallbackLocation={t('profile.noLocation')}
          isOnline
          onlineLabel={t('friends.online')}
          offlineLabel={t('friends.offline')}
        />
      ) : (
        <ScreenCard>
          <p className="text-sm text-textMuted">{t('profile.noLocation')}</p>
        </ScreenCard>
      )}

      <PerGameStatsCard
        title={t('progression.perGameStats')}
        matchesLabel={t('progression.matches')}
        winsLabel={t('leaderboard.wins')}
        pointsLabel={t('leaderboard.points')}
        rows={statRows}
      />

      <Link
        href={`/${params.locale}/profile/setup`}
        className="block rounded-xl bg-accentSecondary px-4 py-3 text-center font-semibold text-background"
      >
        {t('profile.title')}
      </Link>
    </div>
  );
}
