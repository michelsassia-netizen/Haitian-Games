'use client';

import { ActionTile } from '@/components/product/action-tile';
import { CommunityPartnerSection } from '@/components/product/community-partner-section';
import { DailyChallengeCard } from '@/components/product/daily-challenge-card';
import { PerGameStatsCard } from '@/components/product/per-game-stats-card';
import { ProgressionOverview } from '@/components/product/progression-overview';
import { SponsorCard } from '@/components/product/sponsor-card';
import { PlayerCard } from '@/components/profile/player-card';
import { LoadingCard } from '@/components/ui/loading-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useCurrentProfile } from '@/lib/hooks/use-current-profile';
import { useLocale } from '@/lib/i18n/locale-provider';
import { buildProgressionSnapshot } from '@/lib/progression/mock';
import Link from 'next/link';
import { useMemo } from 'react';

export default function HomePage({ params }: { params: { locale: string } }) {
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
        <h2 className="text-2xl font-bold">{t('app.name')}</h2>
        <p className="mt-2 text-sm text-textMuted">{t('app.tagline')}</p>
      </ScreenCard>

      <SponsorCard name={t('sponsors.homeBannerBrand')} tag={t('sponsors.featured')} description={t('sponsors.homeBannerBody')} />

      {isLoadingProfile ? (
        <LoadingCard label={t('common.loading')} />
      ) : profile ? (
        <ScreenCard>
          <p className="mb-2 text-sm text-textMuted">{t('profile.cardTitle')}</p>
          <PlayerCard
            profile={profile}
            locationLabel={t('profile.locationLabel')}
            fallbackLocation={t('profile.noLocation')}
            isOnline
            onlineLabel={t('friends.online')}
            offlineLabel={t('friends.offline')}
          />
        </ScreenCard>
      ) : null}

      <ProgressionOverview
        title={t('home.progressionTitle')}
        xpLabel={t('home.xp')}
        levelLabel={t('home.level')}
        streakLabel={t('home.streak')}
        badgesLabel={t('home.badges')}
        rankLabel={t('progression.rank')}
        favoriteGameLabel={t('progression.favoriteGame')}
        xp={progression.xp}
        level={progression.level}
        streak={progression.streakDays}
        badges={progression.badges.map((badgeKey) => t(badgeKey))}
        rank={progression.leaderboardRank}
        favoriteGame={t(`games.${progression.favoriteGame}`)}
      />

      <DailyChallengeCard
        title={t(progression.dailyChallenge.titleKey)}
        description={t(progression.dailyChallenge.descriptionKey)}
        progressLabel={t('progression.dailyProgress')}
        rewardLabel={t('progression.reward')}
        progress={progression.dailyChallenge.progress}
        goal={progression.dailyChallenge.goal}
        rewardXp={progression.dailyChallenge.rewardXp}
      />

      <PerGameStatsCard
        title={t('progression.perGameStats')}
        matchesLabel={t('progression.matches')}
        winsLabel={t('leaderboard.wins')}
        pointsLabel={t('leaderboard.points')}
        rows={statRows}
      />

      <CommunityPartnerSection
        title={t('sponsors.communityTitle')}
        body={t('sponsors.communityBody')}
        featuredTag={t('sponsors.featured')}
        partners={[t('sponsors.communityPartnerOne'), t('sponsors.communityPartnerTwo')]}
      />

      <ScreenCard>
        <h3 className="mb-3 text-base font-semibold">{t('home.quickActions')}</h3>
        <div className="space-y-2">
          <ActionTile href={`/${params.locale}/friends`} title={t('home.friendsCta')} subtitle={t('friends.subtitle')} />
          <ActionTile href={`/${params.locale}/leaderboard`} title={t('home.leaderboardCta')} subtitle={t('leaderboard.subtitle')} />
          <ActionTile href={`/${params.locale}/tournaments`} title={t('home.tournamentsCta')} subtitle={t('tournaments.subtitle')} />
        </div>
      </ScreenCard>

      <Link href={`/${params.locale}/lobby`} className="block rounded-xl bg-accent px-4 py-3 text-center font-semibold text-background">
        {t('home.openLobby')}
      </Link>
    </div>
  );
}
