import { SponsorCard } from '@/components/product/sponsor-card';

type CommunityPartnerSectionProps = {
  title: string;
  body: string;
  featuredTag: string;
  partners: [string, string];
};

export function CommunityPartnerSection({ title, body, featuredTag, partners }: CommunityPartnerSectionProps) {
  return (
    <section className="space-y-3 rounded-xl2 border border-white/10 bg-card p-4">
      <div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-textMuted">{body}</p>
      </div>
      <div className="grid grid-cols-1 gap-3">
        <SponsorCard name={partners[0]} tag={featuredTag} description={body} />
        <SponsorCard name={partners[1]} tag={featuredTag} description={body} />
      </div>
    </section>
  );
}
