type TournamentCardProps = {
  title: string;
  starts: string;
  status: string;
  cta: string;
};

export function TournamentCard({ title, starts, status, cta }: TournamentCardProps) {
  return (
    <article className="rounded-xl2 border border-white/10 bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <span className="rounded-full bg-accentSecondary/20 px-2 py-1 text-xs text-accentSecondary">{status}</span>
      </div>
      <p className="text-sm text-textMuted">{starts}</p>
      <button className="mt-3 w-full rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-background">{cta}</button>
    </article>
  );
}
