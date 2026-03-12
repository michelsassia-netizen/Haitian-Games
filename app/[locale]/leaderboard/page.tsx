import { LeaderboardRow } from '@/components/product/leaderboard-row';
import { ScreenCard } from '@/components/ui/screen-card';
import { buildLeaderboardRanking } from '@/lib/progression/mock';
import { useLocaleServer } from '@/lib/i18n/server';

export default function LeaderboardPage({ params }: { params: { locale: string } }) {
  const t = useLocaleServer(params.locale);

  const rows = buildLeaderboardRanking();

  return (
    <div className="space-y-4">
      <ScreenCard>
        <h2 className="text-xl font-semibold">{t('leaderboard.title')}</h2>
        <p className="text-sm text-textMuted">{t('leaderboard.subtitle')}</p>
        <div className="mt-3 flex gap-2 text-xs">
          <span className="rounded-full bg-accent px-2 py-1 font-semibold text-background">{t('leaderboard.weekly')}</span>
          <span className="rounded-full border border-white/20 px-2 py-1 text-textMuted">{t('leaderboard.global')}</span>
        </div>
      </ScreenCard>

      <div className="space-y-2">
        {rows.map((row) => (
          <LeaderboardRow
            key={row.rank}
            rank={row.rank}
            name={row.name}
            location={row.location}
            points={row.points}
            wins={row.wins}
            level={row.level}
          />
        ))}
      </div>
    </div>
  );
}
