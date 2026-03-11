import type { UserProfile } from '@/lib/supabase/types';

type PlayerCardProps = {
  profile: Pick<UserProfile, 'display_name' | 'city' | 'country' | 'avatar_url'>;
  locationLabel: string;
  fallbackLocation: string;
  isOnline?: boolean;
  onlineLabel?: string;
  offlineLabel?: string;
};

export function PlayerCard({
  profile,
  locationLabel,
  fallbackLocation,
  isOnline,
  onlineLabel,
  offlineLabel
}: PlayerCardProps) {
  const location = profile.city && profile.country ? `${profile.city}, ${profile.country}` : fallbackLocation;

  return (
    <article className="flex items-center gap-3 rounded-xl2 border border-white/10 bg-card p-3">
      {profile.avatar_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profile.avatar_url} alt={profile.display_name} className="h-12 w-12 rounded-full object-cover" />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-sm font-semibold text-accent">
          {profile.display_name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-semibold">{profile.display_name}</p>
          {isOnline === undefined ? null : (
            <span className="inline-flex items-center gap-1 text-[11px] text-textMuted">
              <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-green-400' : 'bg-zinc-500'}`} />
              {isOnline ? onlineLabel : offlineLabel}
            </span>
          )}
        </div>
        <p className="truncate text-xs text-textMuted">
          {locationLabel}: {location}
        </p>
      </div>
    </article>
  );
}
