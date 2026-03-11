'use client';

import { GameCard } from '@/components/game/game-card';
import { PlayerCard } from '@/components/profile/player-card';
import { LoadingCard } from '@/components/ui/loading-card';
import { ScreenCard } from '@/components/ui/screen-card';
import { useCurrentProfile } from '@/lib/hooks/use-current-profile';
import { useLocale } from '@/lib/i18n/locale-provider';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function LobbyPage({ params }: { params: { locale: string } }) {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const roomFromLink = searchParams.get('room');
  const { profile, isLoadingProfile } = useCurrentProfile();
  const [privateRoom, setPrivateRoom] = useState<string>('');

  const games = [
    { title: t('games.osselets'), players: t('lobby.playerModes.twoOrFour'), href: '/games/osselets' },
    { title: t('games.kay'), players: t('lobby.playerModes.two'), href: '/games/kay' },
    { title: t('games.mab'), players: t('lobby.playerModes.twoOrFour'), href: '/games/mab' },
    { title: t('games.domino'), players: t('lobby.playerModes.twoOrFour'), href: '/games/domino' }
  ];

  const showcasePlayers = useMemo(() => (profile ? [profile] : []), [profile]);

  function createPrivateRoom() {
    setPrivateRoom(`room-${Math.random().toString(36).slice(2, 8)}`);
  }

  return (
    <div className="space-y-4">
      {roomFromLink ? (
        <ScreenCard>
          <h3 className="text-base font-semibold">{t('lobby.joinRoomTitle')}</h3>
          <p className="mt-1 text-sm text-textMuted">{t('lobby.joinRoomBody')}: {roomFromLink}</p>
          <button className="mt-3 w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-background">
            {t('lobby.joinRoomCta')}
          </button>
        </ScreenCard>
      ) : null}

      <ScreenCard>
        <h2 className="text-xl font-semibold">{t('lobby.title')}</h2>
        <p className="text-sm text-textMuted">{t('lobby.subtitle')}</p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button className="rounded-xl bg-accent px-3 py-2 text-sm font-semibold text-background">{t('lobby.findMatch')}</button>
          <button onClick={createPrivateRoom} className="rounded-xl bg-accentSecondary px-3 py-2 text-sm font-semibold text-background">
            {t('lobby.privateRoom')}
          </button>
          <button className="rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold text-textPrimary">
            {t('lobby.shareInvite')}
          </button>
        </div>
        {privateRoom ? <p className="mt-2 text-xs text-textMuted">{t('lobby.currentRoom')}: {privateRoom}</p> : null}
      </ScreenCard>

      {isLoadingProfile ? <LoadingCard label={t('common.loading')} /> : null}

      <ScreenCard>
        <h3 className="mb-3 text-base font-semibold">{t('lobby.activePlayers')}</h3>
        {showcasePlayers.length > 0 ? (
          <div className="space-y-2">
            {showcasePlayers.map((player) => (
              <PlayerCard
                key={player.id}
                profile={player}
                locationLabel={t('profile.locationLabel')}
                fallbackLocation={t('profile.noLocation')}
                isOnline
                onlineLabel={t('friends.online')}
                offlineLabel={t('friends.offline')}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-textMuted">{t('lobby.noPlayers')}</p>
        )}
      </ScreenCard>

      <div className="space-y-3">
        {games.map((game) => (
          <GameCard
            key={game.href}
            locale={params.locale}
            title={game.title}
            players={game.players}
            description={t('lobby.gameDescription')}
            href={game.href}
          />
        ))}
      </div>
    </div>
  );
}
