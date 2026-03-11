'use client';

import { useLocale } from '@/lib/i18n/locale-provider';
import { aiChooseMove, applyMove, createKayState, NORTH_PITS, NORTH_STORE, playablePits, SOUTH_PITS, SOUTH_STORE } from '@/lib/games/kay';
import { useEffect, useMemo, useState } from 'react';

type KayMode = 'solo' | 'online';

export function KayMatch() {
  const { t } = useLocale();
  const [mode, setMode] = useState<KayMode>('solo');
  const [state, setState] = useState(createKayState());
  const [room, setRoom] = useState<string | null>(null);

  const playable = useMemo(() => playablePits(state, state.currentPlayer), [state]);

  function startGame() {
    setState((prev) => ({ ...prev, status: 'playing' }));
  }

  function createPrivateRoom() {
    setRoom(`kay-${Math.random().toString(36).slice(2, 8)}`);
  }

  function joinMatchmaking() {
    setRoom(`match-${Math.random().toString(36).slice(2, 8)}`);
  }

  function onPitClick(index: number) {
    if (state.status !== 'playing') return;
    if (state.currentPlayer !== 'south') return;
    setState((prev) => applyMove(prev, index));
  }

  useEffect(() => {
    if (mode !== 'solo') return;
    if (state.status !== 'playing') return;
    if (state.currentPlayer !== 'north') return;

    const timer = setTimeout(() => {
      setState((prev) => {
        const aiMove = aiChooseMove(prev);
        return aiMove === null ? prev : applyMove(prev, aiMove);
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [state, mode]);

  const southScore = state.pits[SOUTH_STORE];
  const northScore = state.pits[NORTH_STORE];

  return (
    <div className="space-y-4">
      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <h2 className="text-2xl font-bold">{t('games.kay')}</h2>
        <p className="mt-2 text-sm text-textMuted">{t('games.kayInstructionsTitle')}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-textMuted">
          <li>{t('games.kayInstructionOne')}</li>
          <li>{t('games.kayInstructionTwo')}</li>
          <li>{t('games.kayInstructionThree')}</li>
        </ul>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setMode('solo')} className={`rounded-xl px-3 py-2 text-sm ${mode === 'solo' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>
            {t('games.kaySolo')}
          </button>
          <button onClick={() => setMode('online')} className={`rounded-xl px-3 py-2 text-sm ${mode === 'online' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>
            {t('games.kayOnline')}
          </button>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <button onClick={createPrivateRoom} className="rounded-xl bg-accentSecondary px-3 py-2 text-sm font-semibold text-background">{t('games.kayPrivateRoom')}</button>
          <button onClick={joinMatchmaking} className="rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold">{t('games.kayMatchmaking')}</button>
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-textMuted">
          <p>{t('games.kayLobby')}: {room ?? '-'}</p>
          <button onClick={startGame} className="rounded-lg bg-accent px-3 py-1 font-semibold text-background">{t('games.kayStart')}</button>
        </div>
      </section>

      <section className="rounded-xl2 border border-amber-200/20 bg-gradient-to-b from-[#4f341d] to-[#2e1d11] p-4 shadow-glow">
        <div className="mb-3 flex items-center justify-between text-sm">
          <p className={state.currentPlayer === 'north' ? 'text-accent font-semibold' : 'text-textMuted'}>North • {northScore}</p>
          <p>{t('games.kayTurn')}: <span className="font-semibold">{state.currentPlayer}</span></p>
          <p className={state.currentPlayer === 'south' ? 'text-accent font-semibold' : 'text-textMuted'}>South • {southScore}</p>
        </div>

        <div className="rounded-xl bg-[#6f4a2b] p-3">
          <div className="grid grid-cols-[56px_repeat(6,minmax(0,1fr))_56px] gap-2">
            <div className="row-span-2 flex items-center justify-center rounded-xl border border-amber-200/20 bg-[#3f2a19] text-amber-100">{northScore}</div>

            {NORTH_PITS.slice().reverse().map((pit) => (
              <Pit key={pit} seeds={state.pits[pit]} active={state.currentPlayer === 'north' && playable.includes(pit)} animated={state.lastPit === pit} />
            ))}

            <div className="row-span-2 flex items-center justify-center rounded-xl border border-amber-200/20 bg-[#3f2a19] text-amber-100">{southScore}</div>

            {SOUTH_PITS.map((pit) => (
              <button key={pit} onClick={() => onPitClick(pit)} className="rounded-xl focus:outline-none" disabled={!playable.includes(pit) || state.currentPlayer !== 'south' || state.status !== 'playing'}>
                <Pit seeds={state.pits[pit]} active={state.currentPlayer === 'south' && playable.includes(pit)} animated={state.lastPit === pit} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4 text-sm text-textMuted">
        <p>{t('games.kayCapture')}: South {state.captures.south} • North {state.captures.north}</p>
      </section>

      {state.status === 'finished' ? (
        <section className="rounded-xl2 border border-accentSecondary/40 bg-card p-4">
          <h3 className="text-lg font-semibold">{t('games.kayWinner')}</h3>
          <p className="mt-1 text-sm text-textMuted">{state.winner}</p>
          <button onClick={() => setState(createKayState())} className="mt-3 w-full rounded-xl bg-accentSecondary px-4 py-3 text-sm font-semibold text-background">
            {t('games.kayRematch')}
          </button>
        </section>
      ) : null}
    </div>
  );
}

function Pit({ seeds, active, animated }: { seeds: number; active: boolean; animated: boolean }) {
  return (
    <div className={`relative flex h-14 items-center justify-center rounded-xl border border-amber-200/20 bg-[#2f2013] text-amber-100 ${active ? 'ring-2 ring-accent' : ''}`}>
      <span className="font-semibold">{seeds}</span>
      <div className="pointer-events-none absolute inset-1 grid grid-cols-3 gap-1 opacity-70">
        {Array.from({ length: Math.min(seeds, 9) }).map((_, idx) => (
          <span key={idx} className={`h-1.5 w-1.5 rounded-full bg-amber-200 ${animated ? 'animate-ping' : ''}`} />
        ))}
      </div>
    </div>
  );
}
