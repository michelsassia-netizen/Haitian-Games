'use client';

import { useLocale } from '@/lib/i18n/locale-provider';
import { getCurrentProfile, upsertCurrentProfile, uploadAvatar } from '@/lib/supabase/profile';
import type { UserProfile } from '@/lib/supabase/types';
import { useEffect, useState } from 'react';
import { PlayerCard } from './player-card';

export function ProfileForm() {
  const { t } = useLocale();
  const [pending, setPending] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    getCurrentProfile().then(({ profile }) => {
      if (!profile) return;
      setDisplayName(profile.display_name);
      setCity(profile.city);
      setCountry(profile.country);
      setAvatarUrl(profile.avatar_url);
    });
  }, []);

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPending(true);
    setError('');
    try {
      const url = await uploadAvatar(file);
      setAvatarUrl(url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : t('profile.uploadFailed'));
    } finally {
      setPending(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    setNotice('');
    try {
      await upsertCurrentProfile({
        display_name: displayName,
        city,
        country,
        avatar_url: avatarUrl
      });
      setNotice(t('profile.saveProfile'));
    } catch (profileError) {
      setError(profileError instanceof Error ? profileError.message : t('profile.saveFailed'));
    } finally {
      setPending(false);
    }
  }

  const preview: Pick<UserProfile, 'display_name' | 'city' | 'country' | 'avatar_url'> = {
    display_name: displayName || t('app.name'),
    city,
    country,
    avatar_url: avatarUrl
  };

  return (
    <div className="space-y-4">
      <section>
        <p className="mb-2 text-sm text-textMuted">{t('profile.cardTitle')}</p>
        <PlayerCard profile={preview} locationLabel={t('profile.locationLabel')} fallbackLocation={t('profile.noLocation')} />
      </section>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <label className="block text-sm text-textMuted">{t('auth.displayName')}</label>
        <input
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
          required
        />

        <label className="block text-sm text-textMuted">{t('profile.uploadPhoto')}</label>
        <input
          type="file"
          accept="image/*"
          className="w-full rounded-xl border border-dashed border-white/30 p-3"
          onChange={handleUpload}
        />

        <label className="block text-sm text-textMuted">{t('profile.city')}</label>
        <input
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
          required
        />

        <label className="block text-sm text-textMuted">{t('profile.country')}</label>
        <input
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
          required
        />

        <button
          className="w-full rounded-xl bg-accentSecondary px-4 py-3 font-semibold text-background disabled:opacity-60"
          disabled={pending}
        >
          {pending ? t('common.saving') : t('profile.saveProfile')}
        </button>
        {error ? <p className="text-xs text-red-300">{error}</p> : null}
        {notice ? <p className="text-xs text-accentSecondary">{notice}</p> : null}
      </form>
    </div>
  );
}
