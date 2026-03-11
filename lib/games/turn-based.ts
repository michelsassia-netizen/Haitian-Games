export type MatchMode = 'two' | 'four';

export type MatchPlayer = {
  id: string;
  name: string;
  avatarUrl: string | null;
  city: string;
  country: string;
};

export type TurnState<TAction> = {
  currentPlayerId: string;
  history: TAction[];
  turn: number;
};

export type MatchStatus = 'lobby' | 'playing' | 'finished';

export type RoomType = 'private' | 'matchmaking';

export type MatchRoom = {
  id: string;
  type: RoomType;
  inviteUrl?: string;
  mode: MatchMode;
};
