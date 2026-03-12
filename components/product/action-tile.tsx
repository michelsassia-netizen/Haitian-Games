import Link from 'next/link';

type ActionTileProps = {
  href: string;
  title: string;
  subtitle: string;
};

export function ActionTile({ href, title, subtitle }: ActionTileProps) {
  return (
    <Link href={href} className="block rounded-xl2 border border-white/10 bg-card p-4 active:scale-[0.99]">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-textMuted">{subtitle}</p>
    </Link>
  );
}
