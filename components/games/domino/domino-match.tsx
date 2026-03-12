'use client';

import { useMemo, useState } from 'react';
import type { MatchMode, MatchPlayer, MatchRoom } from '@/lib/games/turn-based';
import {
  canPlayTile,
  dealHands,
  getHandPipSum,
  getPlayableMoves,
  nextPlayerId,
  placeTile,
  type DominoState,
  type DominoTile
} from '@/lib/games/domino';
import { PlayerCard } from '@/components/profile/player-card';

const samplePlayers: MatchPlayer[] = [
  { id: 'you', name: 'You', avatarUrl: null, city: 'Port-au-Prince', country: 'Haiti' },
  { id: 'p2', name: 'Mireille', avatarUrl: null, city: 'Cap-Haïtien', country: 'Haiti' },
  { id: 'p3', name: 'Jean', avatarUrl: null, city: 'Jacmel', country: 'Haiti' },
  { id: 'p4', name: 'Nadia', avatarUrl: null, city: 'Les Cayes', country: 'Haiti' }
];

function createInitialState(mode: MatchMode): DominoState {
  const players = mode === 'two' ? samplePlayers.slice(0, 2) : samplePlayers;
  const hands = dealHands(players, mode);
  const startingPlayerId = players[0].id;

  return {
    mode,
    players,
    hands,
    board: [],
    openLeft: null,
    openRight: null,
    turn: { currentPlayerId: startingPlayerId, history: [], turn: 1 },
    consecutivePasses: 0,
    status: 'lobby',
    winnerId: null,
    scores: players.reduce<Record<string, number>>((acc, player) => {
      acc[player.id] = 0;
      return acc;
    }, {})
  };
}

export function DominoMatch() {
  const [mode, setMode] = useState<MatchMode>('two');
  const [room, setRoom] = useState<MatchRoom | null>(null);
  const [state, setState] = useState<DominoState>(() => createInitialState('two'));

  const you = state.players[0];
  const yourHand = state.hands[you.id] ?? [];
  const yourTurn = state.turn.currentPlayerId === you.id;

  const playersForLobby = useMemo(() => state.players, [state.players]);

  function createPrivateRoom() {
    const roomId = Math.random().toString(36).slice(2, 8);
    const inviteUrl = `https://alasogame.app/room/${roomId}`;
    setRoom({ id: roomId, type: 'private', inviteUrl, mode });
    setState(createInitialState(mode));
  }

  function joinMatchmaking() {
    const roomId = `mm-${Math.random().toString(36).slice(2, 8)}`;
    setRoom({ id: roomId, type: 'matchmaking', mode });
    setState(createInitialState(mode));
  }

  function startMatch() {
    setState((prev) => ({ ...prev, status: 'playing' }));
  }

  function finishGame(next: DominoState, winnerId: string) {
    const winner = next.players.find((p) => p.id === winnerId);
    if (!winner) return next;

    const gained = next.players
      .filter((p) => p.id !== winnerId)
      .reduce((sum, p) => sum + getHandPipSum(next.hands[p.id] ?? []), 0);

    return {
      ...next,
      status: 'finished',
      winnerId,
      scores: { ...next.scores, [winnerId]: next.scores[winnerId] + gained }
    };
  }

  function passTurn(playerId: string) {
    setState((prev) => {
      if (prev.status !== 'playing' || prev.turn.currentPlayerId !== playerId) return prev;

      const next: DominoState = {
        ...prev,
        turn: {
          currentPlayerId: nextPlayerId(prev.players, playerId),
          history: [...prev.turn.history, { playerId, type: 'pass' }],
          turn: prev.turn.turn + 1
        },
        consecutivePasses: prev.consecutivePasses + 1
      };

      if (next.consecutivePasses >= prev.players.length) {
        const winner = prev.players.reduce((best, player) => {
          const sum = getHandPipSum(prev.hands[player.id] ?? []);
          if (!best || sum < best.sum) return { id: player.id, sum };
          return best;
        }, null as null | { id: string; sum: number });

        if (winner) return finishGame(next, winner.id);
      }

      return next;
    });
  }

  function playTile(tile: DominoTile, side: 'left' | 'right') {
    setState((prev) => {
      if (prev.status !== 'playing' || !yourTurn) return prev;

      const hand = prev.hands[you.id];
      if (!hand?.find((owned) => owned.id === tile.id)) return prev;

      const moves = getPlayableMoves(tile, prev.openLeft, prev.openRight);
      if (!moves.includes(side)) return prev;

      const placed = placeTile(tile, side, prev.openLeft, prev.openRight);
      const nextHand = hand.filter((owned) => owned.id !== tile.id);

      const next: DominoState = {
        ...prev,
        hands: { ...prev.hands, [you.id]: nextHand },
        board: side === 'left' ? [placed.placed, ...prev.board] : [...prev.board, placed.placed],
        openLeft: placed.nextOpenLeft,
        openRight: placed.nextOpenRight,
        consecutivePasses: 0,
        turn: {
          currentPlayerId: nextPlayerId(prev.players, you.id),
          history: [...prev.turn.history, { playerId: you.id, type: 'play', tileId: tile.id, side }],
          turn: prev.turn.turn + 1
        }
      };

      if (nextHand.length === 0) {
        return finishGame(next, you.id);
      }

      return next;
    });
  }

  function runBotTurn() {
    setState((prev) => {
      if (prev.status !== 'playing') return prev;
      const actor = prev.turn.currentPlayerId;
      if (actor === you.id) return prev;

      const hand = prev.hands[actor] ?? [];
      const tile = hand.find((entry) => canPlayTile(entry, prev.openLeft, prev.openRight));

      if (!tile) {
        const passState: DominoState = {
          ...prev,
          consecutivePasses: prev.consecutivePasses + 1,
          turn: {
            currentPlayerId: nextPlayerId(prev.players, actor),
            history: [...prev.turn.history, { playerId: actor, type: 'pass' }],
            turn: prev.turn.turn + 1
          }
        };

        if (passState.consecutivePasses >= prev.players.length) {
          const winner = prev.players.reduce((best, player) => {
            const sum = getHandPipSum(prev.hands[player.id] ?? []);
            if (!best || sum < best.sum) return { id: player.id, sum };
            return best;
          }, null as null | { id: string; sum: number });
          if (winner) return finishGame(passState, winner.id);
        }

        return passState;
      }

      const move = getPlayableMoves(tile, prev.openLeft, prev.openRight)[0] ?? 'right';
      const placed = placeTile(tile, move, prev.openLeft, prev.openRight);
      const nextHand = hand.filter((owned) => owned.id !== tile.id);

      const next: DominoState = {
        ...prev,
        hands: { ...prev.hands, [actor]: nextHand },
        board: move === 'left' ? [placed.placed, ...prev.board] : [...prev.board, placed.placed],
        openLeft: placed.nextOpenLeft,
        openRight: placed.nextOpenRight,
        consecutivePasses: 0,
        turn: {
          currentPlayerId: nextPlayerId(prev.players, actor),
          history: [...prev.turn.history, { playerId: actor, type: 'play', tileId: tile.id, side: move }],
          turn: prev.turn.turn + 1
        }
      };

      if (nextHand.length === 0) {
        return finishGame(next, actor);
      }

      return next;
    });
  }

  const playableTiles = yourHand.filter((tile) => canPlayTile(tile, state.openLeft, state.openRight));

  return (
    <div className="space-y-4">
      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <h2 className="text-xl font-semibold">Domino MVP</h2>
        <p className="text-sm text-textMuted">2-player and 4-player, private rooms, and matchmaking-ready structure.</p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={() => setMode('two')} className={`rounded-xl px-3 py-2 text-sm ${mode === 'two' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>
            2 Players
          </button>
          <button onClick={() => setMode('four')} className={`rounded-xl px-3 py-2 text-sm ${mode === 'four' ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>
            4 Players
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={createPrivateRoom} className="rounded-xl bg-accentSecondary px-3 py-2 text-sm font-semibold text-background">Create Private Room</button>
          <button onClick={joinMatchmaking} className="rounded-xl border border-white/20 px-3 py-2 text-sm font-semibold">Random Matchmaking</button>
        </div>

        {room ? (
          <div className="mt-3 rounded-xl bg-background p-3 text-xs text-textMuted">
            <p>Room: {room.id} ({room.type})</p>
            {room.inviteUrl ? <p>Invite: {room.inviteUrl}</p> : null}
          </div>
        ) : null}
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-semibold">Match Lobby</h3>
          <button onClick={startMatch} disabled={!room || state.status !== 'lobby'} className="rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-background disabled:opacity-50">Start Match</button>
        </div>
        <div className="space-y-2">
          {playersForLobby.map((player) => (
            <PlayerCard
              key={player.id}
              profile={{ display_name: player.name, city: player.city, country: player.country, avatar_url: player.avatarUrl }}
              locationLabel="Location"
              fallbackLocation="Haiti"
            />
          ))}
        </div>
      </section>

      <section className="rounded-xl2 border border-amber-200/20 bg-gradient-to-b from-[#1e2a3e] to-[#0f1726] p-4 shadow-glow">
        <div className="mb-2 flex items-center justify-between text-sm">
          <p>Turn: {state.turn.currentPlayerId}</p>
          <p>Left {state.openLeft ?? '-'} · Right {state.openRight ?? '-'}</p>
        </div>

        <div className="min-h-24 rounded-xl border border-amber-100/20 bg-[#291f14] p-3">
          <div className="flex flex-wrap gap-2">
            {state.board.map((tile) => (
              <div key={`${tile.id}-${tile.boardLeft}-${tile.boardRight}`} className="rounded-lg border border-amber-200/30 bg-[#f4e7c6] px-2 py-1 text-background">
                {tile.boardLeft}|{tile.boardRight}
              </div>
            ))}
            {state.board.length === 0 ? <p className="text-xs text-amber-100/70">Board is ready for first move.</p> : null}
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <button onClick={() => passTurn(you.id)} disabled={!yourTurn || state.status !== 'playing'} className="rounded-xl border border-white/20 px-3 py-2 text-xs disabled:opacity-40">Pass</button>
          <button onClick={runBotTurn} disabled={yourTurn || state.status !== 'playing'} className="rounded-xl border border-white/20 px-3 py-2 text-xs disabled:opacity-40">Resolve Opponent Turn</button>
        </div>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <h3 className="font-semibold">Your Hand ({yourHand.length})</h3>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {yourHand.map((tile) => {
            const moves = getPlayableMoves(tile, state.openLeft, state.openRight);
            const canPlay = state.status === 'playing' && yourTurn && moves.length > 0;

            return (
              <button key={tile.id} disabled={!canPlay} onClick={() => playTile(tile, moves[0] ?? 'right')} className={`rounded-lg px-2 py-2 text-sm ${canPlay ? 'bg-accent text-background' : 'bg-background text-textMuted'}`}>
                {tile.left}|{tile.right}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-textMuted">Playable tiles: {playableTiles.length}</p>
      </section>

      <section className="rounded-xl2 border border-white/10 bg-card p-4">
        <h3 className="font-semibold">Scoreboard</h3>
        <ul className="mt-2 space-y-1 text-sm text-textMuted">
          {state.players.map((player) => (
            <li key={player.id}>
              {player.name}: {state.scores[player.id]} pts
            </li>
          ))}
        </ul>
      </section>

      {state.status === 'finished' ? (
        <section className="rounded-xl2 border border-accentSecondary/40 bg-card p-4">
          <h3 className="text-lg font-semibold">Winner</h3>
          <p className="mt-1 text-sm text-textMuted">{state.players.find((p) => p.id === state.winnerId)?.name ?? 'Unknown'} wins this round.</p>
          <button
            onClick={() => setState((prev) => ({ ...createInitialState(prev.mode), scores: prev.scores, status: 'lobby' }))}
            className="mt-3 w-full rounded-xl bg-accentSecondary px-4 py-3 text-sm font-semibold text-background"
          >
            Rematch
          </button>
        </section>
      ) : null}
    </div>
  );
}
