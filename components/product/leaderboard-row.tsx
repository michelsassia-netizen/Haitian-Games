type LeaderboardRowProps = {
  rank: number;
  name: string;
  location: string;
  points: number;
  wins: number;
  level?: number;
};

export function LeaderboardRow({ rank, name, location, points, wins, level }: LeaderboardRowProps) {
  return (
    <div className="grid grid-cols-[32px_1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-card p-3">
      <p className="text-sm font-semibold text-accent">#{rank}</p>
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-xs text-textMuted">{location}</p>
      </div>
      <p className="text-sm text-textMuted">{points} • {wins}{level ? ` • Lv${level}` : ''}</p>
    </div>
  );
}
