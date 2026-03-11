'use client';

import {
  createOsseletsState,
  pickup,
  resolveCatch,
  startRound,
  tickCatchWindow,
  tickTimer,
  type OsseletsMode
} from '@/lib/games/osselets';
import { useLocale } from '@/lib/i18n/locale-provider';
import { useEffect, useMemo, useState } from 'react';

export function OsseletsMatch() {
  const { t } = useLocale();
  const [mode, setMode] = useState<OsseletsMode>('solo');
  const [state, setState] = useState(() => createOsseletsState('solo'));
  const [room, setRoom] = useState<string | null>(null);

  useEffect(() => {
    if (state.status !== 'playing') return;
    const id = setInterval(() => setState((prev) => tickTimer(prev)), 1000);
    return () => clearInterval(id);
  }, [state.status]);

  useEffect(() => {
    if (!state.tossed) return;
    const id = setInterval(() => {
      setState((prev) => tickCatchWindow(prev));
    }, 1000);
    return () => clearInterval(id);
  }, [state.tossed]);

  useEffect(() => {
    if (!state.tossed || state.catchWindowLeft > 0) return;
    setState((prev) => resolveCatch(prev, false));
  }, [state.tossed, state.catchWindowLeft]);

  function reset(nextMode: OsseletsMode = mode) {
    setState(createOsseletsState(nextMode));
  }

  function startGame() {
    setState((prev) => ({ ...prev, status: 'playing' }));
  }

  function toss() {
    setState((prev) => startRound(prev));
  }

  function onPickup() {
    setState((prev) => pickup(prev));
  }

  function onCatch() {
    const success = state.catchReady && state.catchWindowLeft > 0;
    setState((prev) => resolveCatch(prev, success));
  }

  function createPrivateRoom() {
    setRoom(`oss-${Math.random().toString(36).slice(2, 8)}`);
  }

  function joinMatchmaking() {
    setRoom(`mm-${Math.random().toString(36).slice(2, 8)}`);
  }

  const stones = useMemo(
    () => Array.from({ length: 5 }).map((_, i) => ({ id: i, active: i < state.pickupNeeded - state.picked })),
    [state.pickupNeeded, state.picked]
  );

  return (
    <div className="space-y-4">
      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <h2 className="text-2xl font-bold">{t('games.osselets')}</h2>
        <p className="mt-2 text-sm text-textMuted">{t('games.osseletsInstructionsTitle')}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-textMuted">
          <li>{t('games.osseletsInstructionOne')}</li>
          <li>{t('games.osseletsInstructionTwo')}</li>
          <li>{t('games.osseletsInstructionThree')}</li>
        </ul>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => { setMode('solo'); reset('solo'); }} className={`rounded-xl px-3 py-2 text-sm ${mode === 'solo' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>{t('games.osseletsSolo')}</button>
          <button onClick={() => { setMode('challenge'); reset('challenge'); }} className={`rounded-xl px-3 py-2 text-sm ${mode === 'challenge' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>{t('games.osseletsChallenge')}</button>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button onClick={createPrivateRoom} className="rounded-xl bg-accentSecondary px-3 py-2 text-sm font-semibold text-background">{t('games.osseletsPrivateRoom')}</button>
          <button onClick={joinMatchmaking} className="rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold">{t('games.osseletsMatchmaking')}</button>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-textMuted">
          <p>{t('games.osseletsLobby')}: {room ?? '-'}</p>
          <button onClick={startGame} className="rounded-lg bg-accent px-3 py-1 font-semibold text-background">{t('games.osseletsStart')}</button>
        </div>
      </section>

      <section className="rounded-xl2 border border-amber-200/20 bg-gradient-to-b from-[#7a5131] to-[#3a2415] p-4 shadow-glow">
        <div className="mb-3 flex items-center justify-between text-sm">
          <p>{t('games.osseletsRound')}: <span className="font-semibold text-accent">{state.round}</span></p>
          <p>{t('games.osseletsTimer')}: {state.timeLeft}s</p>
          <p>{t('games.osseletsCombo')}: x{state.combo}</p>
        </div>

        <div className="rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(255,220,140,0.16),transparent_40%),linear-gradient(180deg,#9b6b43,#6f4a2b)] p-4">
          <div className="flex items-center justify-center gap-3">
            {stones.map((stone) => (
              <div key={stone.id} className={`h-6 w-6 rounded-full border border-amber-100/70 ${stone.active ? 'bg-amber-200' : 'bg-amber-900/40'} ${state.tossed ? 'animate-bounce' : ''}`} />
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-amber-100/90">{t('games.osseletsAtmosphere')}</p>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <button onClick={toss} disabled={state.status !== 'playing' || state.tossed} className="rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-background disabled:opacity-50">{t('games.osseletsToss')}</button>
          <button onClick={onPickup} disabled={!state.tossed || state.catchReady} className="rounded-xl bg-accentSecondary px-3 py-2 text-xs font-semibold text-background disabled:opacity-50">{t('games.osseletsPickup')}</button>
          <button onClick={onCatch} disabled={!state.tossed} className="rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold disabled:opacity-50">{t('games.osseletsCatch')}</button>
        </div>

        <p className="mt-2 text-xs text-textMuted">{t('games.osseletsCatchWindow')}: {state.catchWindowLeft}s</p>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4 text-sm text-textMuted">
        <p>{t('games.osseletsScore')}: {state.score}</p>
      </section>

      {state.status === 'finished' ? (
        <section className="rounded-xl2 border border-accentSecondary/40 bg-card p-4">
          <h3 className="text-lg font-semibold">{t('games.osseletsWinner')}</h3>
          <p className="mt-1 text-sm text-textMuted">{state.winner === 'win' ? t('games.osseletsWin') : t('games.osseletsLose')}</p>
          <button onClick={() => reset(mode)} className="mt-3 w-full rounded-xl bg-accentSecondary px-4 py-3 text-sm font-semibold text-background">{t('games.osseletsRematch')}</button>
        </section>
      ) : null}
    </div>
  );
}
