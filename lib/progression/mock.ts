import type { TranslationKey } from '@/lib/i18n/types';

export type ProgressGameKey = 'domino' | 'kay' | 'mab' | 'osselets';

export type GameStat = {
  game: ProgressGameKey;
  matches: number;
  wins: number;
  points: number;
};

export type DailyChallenge = {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  progress: number;
  goal: number;
  rewardXp: number;
};

export type ProgressionSnapshot = {
  xp: number;
  level: number;
  streakDays: number;
  badges: TranslationKey[];
  favoriteGame: ProgressGameKey;
  leaderboardRank: number;
  stats: GameStat[];
  dailyChallenge: DailyChallenge;
};

export function buildProgressionSnapshot(): ProgressionSnapshot {
  const stats: GameStat[] = [
    { game: 'domino', matches: 42, wins: 25, points: 1380 },
    { game: 'kay', matches: 28, wins: 16, points: 910 },
    { game: 'mab', matches: 20, wins: 11, points: 640 },
    { game: 'osselets', matches: 34, wins: 19, points: 1150 }
  ];

  const favoriteGame = [...stats].sort((a, b) => b.matches - a.matches)[0].game;

  return {
    xp: 3280,
    level: 12,
    streakDays: 7,
    badges: ['progression.badgeStrategist', 'progression.badgePrecision', 'progression.badgeCommunity'],
    favoriteGame,
    leaderboardRank: 18,
    stats,
    dailyChallenge: {
      titleKey: 'progression.dailyChallengeTitle',
      descriptionKey: 'progression.dailyChallengeBody',
      progress: 2,
      goal: 3,
      rewardXp: 180
    }
  };
}

export function buildLeaderboardRanking() {
  return [
    { rank: 1, name: 'Michaelle', location: 'Port-au-Prince, Haiti', points: 2980, wins: 120, level: 19 },
    { rank: 2, name: 'Junior', location: 'Gonaïves, Haiti', points: 2760, wins: 109, level: 18 },
    { rank: 3, name: 'Nadia', location: 'Les Cayes, Haiti', points: 2640, wins: 104, level: 17 },
    { rank: 4, name: 'Fritz', location: 'Jacmel, Haiti', points: 2510, wins: 97, level: 16 },
    { rank: 5, name: 'Carole', location: 'Montréal, Canada', points: 2400, wins: 93, level: 16 }
  ];
}
