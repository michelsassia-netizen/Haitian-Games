type DailyChallengeCardProps = {
  title: string;
  description: string;
  progressLabel: string;
  rewardLabel: string;
  progress: number;
  goal: number;
  rewardXp: number;
};

export function DailyChallengeCard({
  title,
  description,
  progressLabel,
  rewardLabel,
  progress,
  goal,
  rewardXp
}: DailyChallengeCardProps) {
  const percent = Math.min(100, Math.round((progress / goal) * 100));

  return (
    <section className="rounded-xl2 border border-white/10 bg-card p-4">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-textMuted">{description}</p>
      <div className="mt-3 h-2 rounded-full bg-background">
        <div className="h-2 rounded-full bg-accent" style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-textMuted">
        <p>{progressLabel}: {progress}/{goal}</p>
        <p>{rewardLabel}: +{rewardXp} XP</p>
      </div>
    </section>
  );
}
