export type OsseletsMode = 'solo' | 'challenge';

export type OsseletsState = {
  mode: OsseletsMode;
  status: 'lobby' | 'playing' | 'finished';
  round: number;
  score: number;
  combo: number;
  timeLeft: number;
  tossed: boolean;
  pickupNeeded: number;
  picked: number;
  catchReady: boolean;
  catchWindowLeft: number;
  winner: 'win' | 'lose' | null;
};

export function createOsseletsState(mode: OsseletsMode): OsseletsState {
  return {
    mode,
    status: 'lobby',
    round: 1,
    score: 0,
    combo: 0,
    timeLeft: mode === 'solo' ? 90 : 45,
    tossed: false,
    pickupNeeded: 1,
    picked: 0,
    catchReady: false,
    catchWindowLeft: 0,
    winner: null
  };
}

export function startRound(state: OsseletsState): OsseletsState {
  if (state.status !== 'playing' || state.tossed) return state;
  const pickupNeeded = Math.min(state.round, 4);
  return {
    ...state,
    tossed: true,
    picked: 0,
    pickupNeeded,
    catchReady: false,
    catchWindowLeft: 4
  };
}

export function pickup(state: OsseletsState): OsseletsState {
  if (!state.tossed || state.catchReady) return state;
  const picked = Math.min(state.picked + 1, state.pickupNeeded);
  return {
    ...state,
    picked,
    catchReady: picked >= state.pickupNeeded
  };
}

export function tickCatchWindow(state: OsseletsState): OsseletsState {
  if (!state.tossed) return state;
  const catchWindowLeft = Math.max(state.catchWindowLeft - 1, 0);
  return { ...state, catchWindowLeft };
}

export function resolveCatch(state: OsseletsState, success: boolean): OsseletsState {
  if (!state.tossed) return state;

  if (!success) {
    return {
      ...state,
      tossed: false,
      picked: 0,
      catchReady: false,
      combo: 0,
      score: Math.max(0, state.score - (state.mode === 'challenge' ? 5 : 0))
    };
  }

  const combo = state.combo + 1;
  const score = state.score + 10 * state.round + combo * 3;
  const round = state.round + 1;

  if (round > 6) {
    return {
      ...state,
      tossed: false,
      picked: 0,
      catchReady: false,
      combo,
      score,
      status: 'finished',
      winner: 'win'
    };
  }

  return {
    ...state,
    tossed: false,
    picked: 0,
    catchReady: false,
    combo,
    score,
    round
  };
}

export function tickTimer(state: OsseletsState): OsseletsState {
  if (state.status !== 'playing') return state;
  const timeLeft = Math.max(state.timeLeft - 1, 0);
  if (timeLeft === 0) {
    return { ...state, timeLeft, status: 'finished', winner: 'lose' };
  }
  return { ...state, timeLeft };
}
