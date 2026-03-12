export type KayPlayer = 'south' | 'north';

export type KayState = {
  pits: number[];
  currentPlayer: KayPlayer;
  status: 'lobby' | 'playing' | 'finished';
  captures: Record<KayPlayer, number>;
  winner: KayPlayer | 'draw' | null;
  lastPit: number | null;
};

export const SOUTH_PITS = [0, 1, 2, 3, 4, 5];
export const NORTH_PITS = [7, 8, 9, 10, 11, 12];
export const SOUTH_STORE = 6;
export const NORTH_STORE = 13;

export function createKayState(): KayState {
  return {
    pits: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0],
    currentPlayer: 'south',
    status: 'lobby',
    captures: { south: 0, north: 0 },
    winner: null,
    lastPit: null
  };
}

function belongsToPlayer(index: number, player: KayPlayer) {
  return player === 'south' ? SOUTH_PITS.includes(index) : NORTH_PITS.includes(index);
}

function ownStore(player: KayPlayer) {
  return player === 'south' ? SOUTH_STORE : NORTH_STORE;
}

function opponentStore(player: KayPlayer) {
  return player === 'south' ? NORTH_STORE : SOUTH_STORE;
}

function oppositePit(index: number) {
  return 12 - index;
}

function rowEmpty(pits: number[], player: KayPlayer) {
  const row = player === 'south' ? SOUTH_PITS : NORTH_PITS;
  return row.every((pit) => pits[pit] === 0);
}

export function playablePits(state: KayState, player: KayPlayer) {
  const row = player === 'south' ? SOUTH_PITS : NORTH_PITS;
  return row.filter((pit) => state.pits[pit] > 0);
}

export function applyMove(state: KayState, pitIndex: number): KayState {
  if (state.status !== 'playing') return state;
  if (!belongsToPlayer(pitIndex, state.currentPlayer)) return state;
  if (state.pits[pitIndex] === 0) return state;

  const pits = [...state.pits];
  let seeds = pits[pitIndex];
  pits[pitIndex] = 0;
  let cursor = pitIndex;

  while (seeds > 0) {
    cursor = (cursor + 1) % 14;
    if (cursor === opponentStore(state.currentPlayer)) continue;
    pits[cursor] += 1;
    seeds -= 1;
  }

  const currentStore = ownStore(state.currentPlayer);
  let captures = { ...state.captures };
  let nextPlayer: KayPlayer = state.currentPlayer === 'south' ? 'north' : 'south';

  if (belongsToPlayer(cursor, state.currentPlayer) && pits[cursor] === 1) {
    const opposite = oppositePit(cursor);
    if (pits[opposite] > 0) {
      const captured = pits[opposite] + pits[cursor];
      pits[currentStore] += captured;
      pits[opposite] = 0;
      pits[cursor] = 0;
      captures[state.currentPlayer] += captured;
    }
  }

  if (cursor === currentStore) {
    nextPlayer = state.currentPlayer;
  }

  if (rowEmpty(pits, 'south') || rowEmpty(pits, 'north')) {
    const southRemaining = SOUTH_PITS.reduce((sum, idx) => sum + pits[idx], 0);
    const northRemaining = NORTH_PITS.reduce((sum, idx) => sum + pits[idx], 0);

    pits[SOUTH_STORE] += southRemaining;
    pits[NORTH_STORE] += northRemaining;
    SOUTH_PITS.forEach((idx) => (pits[idx] = 0));
    NORTH_PITS.forEach((idx) => (pits[idx] = 0));

    const southScore = pits[SOUTH_STORE];
    const northScore = pits[NORTH_STORE];

    return {
      ...state,
      pits,
      captures,
      status: 'finished',
      winner: southScore === northScore ? 'draw' : southScore > northScore ? 'south' : 'north',
      lastPit: cursor
    };
  }

  return {
    ...state,
    pits,
    captures,
    currentPlayer: nextPlayer,
    lastPit: cursor
  };
}

export function aiChooseMove(state: KayState) {
  const options = playablePits(state, state.currentPlayer);
  return options[0] ?? null;
}
