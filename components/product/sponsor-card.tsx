type SponsorCardProps = {
  name: string;
  tag: string;
  description: string;
};

export function SponsorCard({ name, tag, description }: SponsorCardProps) {
  return (
    <article className="relative overflow-hidden rounded-xl2 border border-amber-300/30 bg-gradient-to-br from-[#33200f] via-card to-[#11352f] p-4">
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
      <p className="text-xs uppercase tracking-wide text-amber-200">{tag}</p>
      <h3 className="mt-1 text-lg font-semibold">{name}</h3>
      <p className="mt-2 text-sm text-textMuted">{description}</p>
    </article>
  );
}
