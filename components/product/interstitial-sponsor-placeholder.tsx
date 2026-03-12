import { SponsorCard } from '@/components/product/sponsor-card';

type InterstitialSponsorPlaceholderProps = {
  title: string;
  body: string;
  brand: string;
  featuredTag: string;
};

export function InterstitialSponsorPlaceholder({ title, body, brand, featuredTag }: InterstitialSponsorPlaceholderProps) {
  return (
    <section className="space-y-2 rounded-xl2 border border-white/10 bg-card/70 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-textMuted">{title}</p>
      <SponsorCard name={brand} tag={featuredTag} description={body} />
    </section>
  );
}
