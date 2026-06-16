export interface Score {
  playerId: string;
  point: number;
}

export interface Round {
  id: string;
  roundNumber: number;
  createdAt: string;
  scores: Score[];
}

export interface Player {
  id: string;
  name: string;
  createdAt: string;
}

export type RankingMode = 'highest' | 'lowest';

export interface Game {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  players: Player[];
  rounds: Round[];
  rankingMode: RankingMode;
}

export interface RankedPlayer {
  player: Player;
  totalPoint: number;
  rank: number;
  lastRoundDelta: number | null;
}

export interface GameStatistics {
  totalRounds: number;
  totalPlayers: number;
  bestPlayer: { name: string; total: number } | null;
  worstPlayer: { name: string; total: number } | null;
  averageScore: number;
}
