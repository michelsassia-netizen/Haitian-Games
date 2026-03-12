'use client';

import { FriendsInvitePanel } from '@/components/product/friends-invite-panel';
import { PlayerCard } from '@/components/profile/player-card';
import { LoadingCard } from '@/components/ui/loading-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useCurrentProfile } from '@/lib/hooks/use-current-profile';
import { useLocale } from '@/lib/i18n/locale-provider';
import { buildSocialPreview } from '@/lib/social/mock';
import { useMemo } from 'react';

export default function FriendsPage({ params }: { params: { locale: string } }) {
  const { t } = useLocale();
  const { profile, isLoadingProfile } = useCurrentProfile();
  const social = useMemo(() => buildSocialPreview(profile), [profile]);

  return (
    <div className="space-y-4">
      <FriendsInvitePanel
        locale={params.locale}
        title={t('friends.title')}
        subtitle={t('friends.subtitle')}
        inviteButton={t('friends.inviteButton')}
        whatsappButton={t('friends.whatsappShare')}
        copyButton={t('friends.copyLink')}
        inviteHint={t('friends.inviteHint')}
        inviteMessage={t('friends.inviteMessage')}
        roomLabel={t('friends.inviteRoom')}
        copiedLabel={t('friends.copied')}
      />

      {isLoadingProfile ? <LoadingCard label={t('common.loading')} /> : null}

      <ScreenCard>
        <h3 className="mb-3 text-base font-semibold">{t('friends.listTitle')}</h3>
        <div className="space-y-2">
          {social.friends.map((friend) => (
            <PlayerCard
              key={friend.id}
              profile={friend}
              locationLabel={t('profile.locationLabel')}
              fallbackLocation={t('profile.noLocation')}
              isOnline={friend.isOnline}
              onlineLabel={t('friends.online')}
              offlineLabel={t('friends.offline')}
            />
          ))}
        </div>
      </ScreenCard>

      <ScreenCard>
        <h3 className="mb-3 text-base font-semibold">{t('friends.recentOpponents')}</h3>
        <div className="space-y-2">
          {social.recentOpponents.map((opponent) => (
            <PlayerCard
              key={opponent.id}
              profile={opponent}
              locationLabel={t('profile.locationLabel')}
              fallbackLocation={t('profile.noLocation')}
              isOnline={opponent.isOnline}
              onlineLabel={t('friends.online')}
              offlineLabel={t('friends.offline')}
            />
          ))}
        </div>
      </ScreenCard>
    </div>
  );
}
