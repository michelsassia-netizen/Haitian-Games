import type { MatchMode, MatchPlayer, TurnState } from './turn-based';

export type DominoTile = {
  id: string;
  left: number;
  right: number;
};

export type DominoMove = {
  playerId: string;
  type: 'play' | 'pass';
  tileId?: string;
  side?: 'left' | 'right';
};

export type DominoBoardTile = DominoTile & {
  boardLeft: number;
  boardRight: number;
};

export type DominoState = {
  mode: MatchMode;
  players: MatchPlayer[];
  hands: Record<string, DominoTile[]>;
  board: DominoBoardTile[];
  openLeft: number | null;
  openRight: number | null;
  turn: TurnState<DominoMove>;
  consecutivePasses: number;
  status: 'lobby' | 'playing' | 'finished';
  winnerId: string | null;
  scores: Record<string, number>;
};

export function buildDoubleSixSet(): DominoTile[] {
  const tiles: DominoTile[] = [];
  for (let left = 0; left <= 6; left += 1) {
    for (let right = left; right <= 6; right += 1) {
      tiles.push({ id: `${left}-${right}`, left, right });
    }
  }
  return tiles;
}

export function shuffle<T>(array: T[]): T[] {
  const list = [...array];
  for (let index = list.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

export function dealHands(players: MatchPlayer[], mode: MatchMode): Record<string, DominoTile[]> {
  const pool = shuffle(buildDoubleSixSet());
  const handSize = mode === 'two' ? 14 : 7;
  const hands: Record<string, DominoTile[]> = {};

  players.forEach((player, idx) => {
    hands[player.id] = pool.slice(idx * handSize, idx * handSize + handSize);
  });

  return hands;
}

export function canPlayTile(tile: DominoTile, openLeft: number | null, openRight: number | null) {
  if (openLeft === null || openRight === null) return true;
  return [tile.left, tile.right].includes(openLeft) || [tile.left, tile.right].includes(openRight);
}

export function getPlayableMoves(tile: DominoTile, openLeft: number | null, openRight: number | null) {
  if (openLeft === null || openRight === null) {
    return ['right'] as const;
  }

  const moves: Array<'left' | 'right'> = [];
  if ([tile.left, tile.right].includes(openLeft)) moves.push('left');
  if ([tile.left, tile.right].includes(openRight)) moves.push('right');
  return moves;
}

export function placeTile(
  tile: DominoTile,
  side: 'left' | 'right',
  openLeft: number | null,
  openRight: number | null
): { placed: DominoBoardTile; nextOpenLeft: number; nextOpenRight: number } {
  if (openLeft === null || openRight === null) {
    return {
      placed: { ...tile, boardLeft: tile.left, boardRight: tile.right },
      nextOpenLeft: tile.left,
      nextOpenRight: tile.right
    };
  }

  if (side === 'left') {
    const boardLeft = tile.left === openLeft ? tile.right : tile.left;
    return {
      placed: { ...tile, boardLeft, boardRight: openLeft },
      nextOpenLeft: boardLeft,
      nextOpenRight: openRight
    };
  }

  const boardRight = tile.left === openRight ? tile.right : tile.left;
  return {
    placed: { ...tile, boardLeft: openRight, boardRight },
    nextOpenLeft: openLeft,
    nextOpenRight: boardRight
  };
}

export function getHandPipSum(tiles: DominoTile[]) {
  return tiles.reduce((acc, tile) => acc + tile.left + tile.right, 0);
}

export function nextPlayerId(players: MatchPlayer[], currentPlayerId: string) {
  const index = players.findIndex((player) => player.id === currentPlayerId);
  return players[(index + 1) % players.length].id;
}
