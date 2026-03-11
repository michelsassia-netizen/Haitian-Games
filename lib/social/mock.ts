import type { UserProfile } from '@/lib/supabase/types';

export type SocialPlayer = Pick<UserProfile, 'id' | 'display_name' | 'city' | 'country' | 'avatar_url'> & {
  isOnline: boolean;
};

export function buildSocialPreview(current: UserProfile | null) {
  const friends: SocialPlayer[] = [
    {
      id: 'friend-1',
      display_name: 'Nadia Pierre',
      city: 'Cap-Haïtien',
      country: 'Haiti',
      avatar_url: null,
      isOnline: true
    },
    {
      id: 'friend-2',
      display_name: 'Jean-Luc Desrosiers',
      city: 'Montréal',
      country: 'Canada',
      avatar_url: null,
      isOnline: false
    }
  ];

  if (current) {
    friends.unshift({
      id: `friend-${current.id}`,
      display_name: current.display_name,
      city: current.city,
      country: current.country,
      avatar_url: current.avatar_url,
      isOnline: true
    });
  }

  const recentOpponents: SocialPlayer[] = [
    {
      id: 'opp-1',
      display_name: 'Mireille Saint-Fleur',
      city: 'Port-au-Prince',
      country: 'Haiti',
      avatar_url: null,
      isOnline: true
    },
    {
      id: 'opp-2',
      display_name: 'René Petit-Frère',
      city: 'Paris',
      country: 'France',
      avatar_url: null,
      isOnline: false
    }
  ];

  return { friends, recentOpponents };
}
