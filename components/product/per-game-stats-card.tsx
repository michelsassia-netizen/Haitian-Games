type PerGameStat = {
  game: string;
  matches: number;
  wins: number;
  points: number;
};

type PerGameStatsCardProps = {
  title: string;
  matchesLabel: string;
  winsLabel: string;
  pointsLabel: string;
  rows: PerGameStat[];
};

export function PerGameStatsCard({ title, matchesLabel, winsLabel, pointsLabel, rows }: PerGameStatsCardProps) {
  return (
    <section className="rounded-xl2 border border-white/10 bg-card p-4">
      <h3 className="mb-3 text-base font-semibold">{title}</h3>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.game} className="rounded-xl bg-background p-3">
            <p className="font-semibold">{row.game}</p>
            <p className="mt-1 text-xs text-textMuted">
              {matchesLabel}: {row.matches} · {winsLabel}: {row.wins} · {pointsLabel}: {row.points}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
