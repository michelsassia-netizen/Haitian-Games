export type MabMode = 'solo' | 'duel';
export type MabTurn = 'p1' | 'p2';

export type Marble = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  owner: 'p1' | 'p2' | 'neutral';
};

export type MabState = {
  marbles: Marble[];
  mode: MabMode;
  turn: MabTurn;
  status: 'lobby' | 'playing' | 'finished';
  score: Record<MabTurn, number>;
  winner: MabTurn | 'draw' | null;
};

const FRICTION = 0.985;
const BOUNCE = 0.94;
const MAX_SPEED = 2.4;
const WIN_SCORE = 6;

export function createMabState(mode: MabMode): MabState {
  return {
    mode,
    turn: 'p1',
    status: 'lobby',
    score: { p1: 0, p2: 0 },
    winner: null,
    marbles: [
      { id: 'p1', x: 18, y: 50, vx: 0, vy: 0, r: 3.4, owner: 'p1' },
      { id: 'p2', x: 82, y: 50, vx: 0, vy: 0, r: 3.4, owner: 'p2' },
      { id: 'n1', x: 45, y: 42, vx: 0, vy: 0, r: 2.8, owner: 'neutral' },
      { id: 'n2', x: 50, y: 50, vx: 0, vy: 0, r: 2.8, owner: 'neutral' },
      { id: 'n3', x: 55, y: 58, vx: 0, vy: 0, r: 2.8, owner: 'neutral' }
    ]
  };
}

export function moving(state: MabState) {
  return state.marbles.some((m) => Math.abs(m.vx) + Math.abs(m.vy) > 0.02);
}

export function applyShot(state: MabState, shooterId: MabTurn, dx: number, dy: number, force: number): MabState {
  const marbles = state.marbles.map((m) => {
    if (m.id !== shooterId) return m;
    const nx = -dx;
    const ny = -dy;
    const mag = Math.max(1, Math.hypot(nx, ny));
    return {
      ...m,
      vx: (nx / mag) * Math.min(MAX_SPEED, force),
      vy: (ny / mag) * Math.min(MAX_SPEED, force)
    };
  });

  return { ...state, marbles };
}

export function stepMab(state: MabState): MabState {
  let gained = 0;
  const marbles = state.marbles.map((m) => {
    let x = m.x + m.vx;
    let y = m.y + m.vy;
    let vx = m.vx * FRICTION;
    let vy = m.vy * FRICTION;

    if (x < m.r) {
      x = m.r;
      vx = Math.abs(vx) * BOUNCE;
    }
    if (x > 100 - m.r) {
      x = 100 - m.r;
      vx = -Math.abs(vx) * BOUNCE;
    }
    if (y < m.r) {
      y = m.r;
      vy = Math.abs(vy) * BOUNCE;
    }
    if (y > 100 - m.r) {
      y = 100 - m.r;
      vy = -Math.abs(vy) * BOUNCE;
    }

    if (Math.abs(vx) < 0.01) vx = 0;
    if (Math.abs(vy) < 0.01) vy = 0;

    return { ...m, x, y, vx, vy };
  });

  for (let i = 0; i < marbles.length; i += 1) {
    for (let j = i + 1; j < marbles.length; j += 1) {
      const a = marbles[i];
      const b = marbles[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minDist = a.r + b.r;
      if (dist === 0 || dist > minDist) continue;

      const nx = dx / dist;
      const ny = dy / dist;
      const overlap = (minDist - dist) / 2;

      a.x -= nx * overlap;
      a.y -= ny * overlap;
      b.x += nx * overlap;
      b.y += ny * overlap;

      const tx = -ny;
      const ty = nx;
      const dpTanA = a.vx * tx + a.vy * ty;
      const dpTanB = b.vx * tx + b.vy * ty;
      const dpNormA = a.vx * nx + a.vy * ny;
      const dpNormB = b.vx * nx + b.vy * ny;

      a.vx = tx * dpTanA + nx * dpNormB;
      a.vy = ty * dpTanA + ny * dpNormB;
      b.vx = tx * dpTanB + nx * dpNormA;
      b.vy = ty * dpTanB + ny * dpNormA;

      if ((a.owner === 'neutral' && b.owner === state.turn) || (b.owner === 'neutral' && a.owner === state.turn)) {
        gained += 1;
      }
    }
  }

  const score = { ...state.score, [state.turn]: state.score[state.turn] + gained };
  let winner: MabTurn | 'draw' | null = null;
  let status = state.status;
  if (score.p1 >= WIN_SCORE || score.p2 >= WIN_SCORE) {
    status = 'finished';
    winner = score.p1 === score.p2 ? 'draw' : score.p1 > score.p2 ? 'p1' : 'p2';
  }

  return { ...state, marbles, score, status, winner };
}

export function nextTurn(turn: MabTurn): MabTurn {
  return turn === 'p1' ? 'p2' : 'p1';
}

export function aiShot() {
  const angle = Math.random() * Math.PI * 2;
  const pull = 16 + Math.random() * 20;
  return {
    dx: Math.cos(angle) * pull,
    dy: Math.sin(angle) * pull,
    force: 0.9 + Math.random() * 1.2
  };
}
