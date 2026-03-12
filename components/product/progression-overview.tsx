type ProgressionOverviewProps = {
  title: string;
  xpLabel: string;
  levelLabel: string;
  streakLabel: string;
  badgesLabel: string;
  rankLabel: string;
  favoriteGameLabel: string;
  xp: number;
  level: number;
  streak: number;
  badges: string[];
  rank: number;
  favoriteGame: string;
};

export function ProgressionOverview({
  title,
  xpLabel,
  levelLabel,
  streakLabel,
  badgesLabel,
  rankLabel,
  favoriteGameLabel,
  xp,
  level,
  streak,
  badges,
  rank,
  favoriteGame
}: ProgressionOverviewProps) {
  return (
    <section className="rounded-xl2 border border-white/10 bg-card p-4">
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-xl bg-background p-3">{xpLabel}: {xp.toLocaleString()}</div>
        <div className="rounded-xl bg-background p-3">{levelLabel}: {level}</div>
        <div className="rounded-xl bg-background p-3">{streakLabel}: {streak}</div>
        <div className="rounded-xl bg-background p-3">{rankLabel}: #{rank}</div>
      </div>
      <p className="mt-3 text-sm text-textMuted">{favoriteGameLabel}: <span className="text-textPrimary">{favoriteGame}</span></p>
      <div className="mt-2 flex flex-wrap gap-2">
        <p className="text-xs text-textMuted">{badgesLabel}:</p>
        {badges.map((badge) => (
          <span key={badge} className="rounded-full border border-accent/40 bg-accent/10 px-2 py-1 text-xs">
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
}
