import Link from 'next/link';

export function GameCard({
  locale,
  title,
  players,
  description,
  href
}: {
  locale: string;
  title: string;
  players: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={`/${locale}${href}`} className="block rounded-xl2 border border-white/10 bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="rounded-full bg-accentSecondary/20 px-2 py-1 text-xs text-accentSecondary">
          {players}
        </span>
      </div>
      <p className="text-sm text-textMuted">{description}</p>
    </Link>
  );
}
