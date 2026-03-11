'use client';

import { getCurrentProfile } from '@/lib/supabase/profile';
import type { UserProfile } from '@/lib/supabase/types';
import { useEffect, useState } from 'react';

export function useCurrentProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  useEffect(() => {
    let active = true;

    getCurrentProfile()
      .then(({ profile: value }) => {
        if (!active) return;
        setProfile(value ?? null);
      })
      .finally(() => {
        if (!active) return;
        setIsLoadingProfile(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { profile, isLoadingProfile };
}
