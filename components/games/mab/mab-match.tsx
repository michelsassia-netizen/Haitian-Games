'use client';

import { useLocale } from '@/lib/i18n/locale-provider';
import { aiShot, applyShot, createMabState, moving, nextTurn, stepMab, type MabMode } from '@/lib/games/mab';
import { useEffect, useMemo, useRef, useState } from 'react';

export function MabMatch() {
  const { t } = useLocale();
  const [mode, setMode] = useState<MabMode>('solo');
  const [state, setState] = useState(() => createMabState('solo'));
  const [room, setRoom] = useState<string | null>(null);
  const [force, setForce] = useState(1.1);
  const [drag, setDrag] = useState<{ sx: number; sy: number; ex: number; ey: number } | null>(null);
  const animatingRef = useRef(false);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const shooter = useMemo(() => state.marbles.find((m) => m.id === state.turn), [state.marbles, state.turn]);

  function reset(m: MabMode = mode) {
    setState(createMabState(m));
    setDrag(null);
  }

  function startMatch() {
    setState((prev) => ({ ...prev, status: 'playing' }));
  }

  function createPrivateRoom() {
    setRoom(`mab-${Math.random().toString(36).slice(2, 8)}`);
  }

  function joinMatchmaking() {
    setRoom(`match-${Math.random().toString(36).slice(2, 8)}`);
  }

  function runPhysics(onDone?: () => void) {
    if (animatingRef.current) return;
    animatingRef.current = true;

    const tick = () => {
      setState((prev) => stepMab(prev));
      requestAnimationFrame(() => {
        setState((prev) => {
          if (!moving(prev) || prev.status !== 'playing') {
            animatingRef.current = false;
            onDone?.();
            return { ...prev, turn: prev.status === 'playing' ? nextTurn(prev.turn) : prev.turn };
          }
          return prev;
        });
        if (animatingRef.current) tick();
      });
    };

    tick();
  }

  function localPoint(clientX: number, clientY: number) {
    if (!boardRef.current) return { x: 0, y: 0 };
    const rect = boardRef.current.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100
    };
  }

  function onPointerDown(event: React.PointerEvent) {
    if (state.status !== 'playing' || state.turn !== 'p1' || !shooter) return;
    const p = localPoint(event.clientX, event.clientY);
    setDrag({ sx: shooter.x, sy: shooter.y, ex: p.x, ey: p.y });
  }

  function onPointerMove(event: React.PointerEvent) {
    if (!drag) return;
    const p = localPoint(event.clientX, event.clientY);
    setDrag((prev) => (prev ? { ...prev, ex: p.x, ey: p.y } : null));
  }

  function onPointerUp() {
    if (!drag || state.status !== 'playing' || state.turn !== 'p1') return;
    const dx = drag.ex - drag.sx;
    const dy = drag.ey - drag.sy;
    setDrag(null);
    setState((prev) => applyShot(prev, 'p1', dx, dy, force));
    runPhysics();
  }

  useEffect(() => {
    if (mode !== 'solo' || state.status !== 'playing' || state.turn !== 'p2' || animatingRef.current) return;
    const timer = setTimeout(() => {
      const shot = aiShot();
      setState((prev) => applyShot(prev, 'p2', shot.dx, shot.dy, shot.force));
      runPhysics();
    }, 600);
    return () => clearTimeout(timer);
  }, [state, mode]);

  return (
    <div className="space-y-4">
      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <h2 className="text-2xl font-bold">{t('games.mab')}</h2>
        <p className="mt-2 text-sm text-textMuted">{t('games.mabInstructionsTitle')}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-textMuted">
          <li>{t('games.mabInstructionOne')}</li>
          <li>{t('games.mabInstructionTwo')}</li>
          <li>{t('games.mabInstructionThree')}</li>
        </ul>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => { setMode('solo'); reset('solo'); }} className={`rounded-xl px-3 py-2 text-sm ${mode === 'solo' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>{t('games.mabSolo')}</button>
          <button onClick={() => { setMode('duel'); reset('duel'); }} className={`rounded-xl px-3 py-2 text-sm ${mode === 'duel' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>{t('games.mabDuel')}</button>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button onClick={createPrivateRoom} className="rounded-xl bg-accentSecondary px-3 py-2 text-sm font-semibold text-background">{t('games.mabPrivateRoom')}</button>
          <button onClick={joinMatchmaking} className="rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold">{t('games.mabMatchmaking')}</button>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-textMuted">
          <p>{t('games.mabLobby')}: {room ?? '-'}</p>
          <button onClick={startMatch} className="rounded-lg bg-accent px-3 py-1 font-semibold text-background">{t('games.mabStart')}</button>
        </div>
      </section>

      <section className="rounded-xl2 border border-emerald-200/20 bg-gradient-to-b from-[#2f4f2d] to-[#1b2c1a] p-4 shadow-glow">
        <div className="mb-2 flex items-center justify-between text-sm">
          <p>{t('games.mabTurn')}: <span className="font-semibold text-accent">{state.turn}</span></p>
          <p>{t('games.mabScore')}: {state.score.p1} - {state.score.p2}</p>
        </div>

        <div className="mb-2 text-xs text-textMuted">
          <label className="mb-1 block">{t('games.mabForce')}</label>
          <input type="range" min="0.6" max="1.8" step="0.1" value={force} onChange={(e) => setForce(Number(e.target.value))} className="w-full" />
        </div>

        <div
          ref={boardRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          className="relative h-72 touch-none overflow-hidden rounded-xl border border-emerald-100/20 bg-[radial-gradient(circle_at_30%_20%,rgba(255,220,120,0.16),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(90,160,110,0.25),transparent_55%),linear-gradient(180deg,#6b4f2f,#4f3b24)]"
        >
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.02)_0,rgba(255,255,255,0.02)_2px,transparent_2px,transparent_8px)]" />
          {state.marbles.map((m) => (
            <div
              key={m.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border ${m.owner === 'p1' ? 'bg-accent border-amber-100' : m.owner === 'p2' ? 'bg-accentSecondary border-cyan-100' : 'bg-slate-200 border-slate-100'}`}
              style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.r * 2}%`, height: `${m.r * 2}%` }}
            />
          ))}

          {drag ? (
            <div className="pointer-events-none absolute inset-0">
              <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1={drag.sx} y1={drag.sy} x2={drag.ex} y2={drag.ey} stroke="#F2B544" strokeWidth="0.8" strokeDasharray="2 2" />
              </svg>
            </div>
          ) : null}
        </div>
        <p className="mt-2 text-xs text-textMuted">{t('games.mabAtmosphere')}</p>
      </section>

      {state.status === 'finished' ? (
        <section className="rounded-xl2 border border-accentSecondary/40 bg-card p-4">
          <h3 className="text-lg font-semibold">{t('games.mabWinner')}</h3>
          <p className="mt-1 text-sm text-textMuted">{state.winner}</p>
          <button onClick={() => reset(mode)} className="mt-3 w-full rounded-xl bg-accentSecondary px-4 py-3 text-sm font-semibold text-background">{t('games.mabRematch')}</button>
        </section>
      ) : null}
    </div>
  );
}
