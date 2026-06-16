import { Game, RankedPlayer, GameStatistics, Round } from '@/types';

export function calculatePlayerTotal(rounds: Round[], playerId: string): number {
  return rounds.reduce((total, round) => {
    const score = round.scores.find((s) => s.playerId === playerId);
    return total + (score?.point ?? 0);
  }, 0);
}

export function getPlayerLastRoundDelta(rounds: Round[], playerId: string): number | null {
  if (rounds.length === 0) return null;
  const lastRound = rounds[rounds.length - 1];
  const score = lastRound.scores.find((s) => s.playerId === playerId);
  return score?.point ?? null;
}

export function getRankedPlayers(game: Game): RankedPlayer[] {
  const players = game.players.map((player) => ({
    player,
    totalPoint: calculatePlayerTotal(game.rounds, player.id),
    lastRoundDelta: getPlayerLastRoundDelta(game.rounds, player.id),
    rank: 0,
  }));

  players.sort((a, b) => {
    if (game.rankingMode === 'highest') {
      return b.totalPoint - a.totalPoint;
    }
    return a.totalPoint - b.totalPoint;
  });

  players.forEach((p, index) => {
    p.rank = index + 1;
  });

  return players;
}

export function getGameStatistics(game: Game): GameStatistics {
  const ranked = getRankedPlayers(game);
  const totalRounds = game.rounds.length;
  const totalPlayers = game.players.length;

  if (ranked.length === 0 || totalRounds === 0) {
    return {
      totalRounds,
      totalPlayers,
      bestPlayer: null,
      worstPlayer: null,
      averageScore: 0,
    };
  }

  const allScores = game.rounds.flatMap((r) => r.scores.map((s) => s.point));
  const averageScore = allScores.length > 0
    ? Math.round((allScores.reduce((a, b) => a + b, 0) / allScores.length) * 10) / 10
    : 0;

  // Best = rank 1 (works for both highest/lowest mode since getRankedPlayers already sorts)
  const bestPlayer = { name: ranked[0].player.name, total: ranked[0].totalPoint };
  const worstPlayer = {
    name: ranked[ranked.length - 1].player.name,
    total: ranked[ranked.length - 1].totalPoint,
  };

  return {
    totalRounds,
    totalPlayers,
    bestPlayer,
    worstPlayer,
    averageScore,
  };
}
