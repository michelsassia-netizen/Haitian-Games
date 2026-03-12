type LoadingCardProps = {
  label: string;
};

export function LoadingCard({ label }: LoadingCardProps) {
  return (
    <div className="rounded-xl2 border border-white/10 bg-card p-4">
      <p className="text-sm text-textMuted">{label}</p>
      <div className="mt-3 h-10 animate-pulse rounded-xl bg-background" />
    </div>
  );
}
