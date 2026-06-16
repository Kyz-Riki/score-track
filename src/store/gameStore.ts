import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Game, Player, Round, Score, RankingMode } from '@/types';

function generateId(): string {
  return crypto.randomUUID();
}

interface GameStore {
  games: Game[];

  // Game CRUD
  createGame: (name: string, players: string[], rankingMode: RankingMode) => string;
  updateGameName: (gameId: string, name: string) => void;
  deleteGame: (gameId: string) => void;
  resetGame: (gameId: string) => void;

  // Player CRUD
  addPlayer: (gameId: string, name: string) => void;
  editPlayer: (gameId: string, playerId: string, name: string) => void;
  removePlayer: (gameId: string, playerId: string) => void;
  reorderPlayers: (gameId: string, players: Player[]) => void;

  // Round CRUD
  addRound: (gameId: string, scores: { playerId: string; point: number }[]) => void;
  editRound: (gameId: string, roundId: string, scores: { playerId: string; point: number }[]) => void;
  deleteRound: (gameId: string, roundId: string) => void;
  undoLastRound: (gameId: string) => void;

  // Settings
  setRankingMode: (gameId: string, mode: RankingMode) => void;

  // Helpers
  getGame: (gameId: string) => Game | undefined;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      games: [],

      createGame: (name, playerNames, rankingMode) => {
        const id = generateId();
        const now = new Date().toISOString();
        const players: Player[] = playerNames.map((pName) => ({
          id: generateId(),
          name: pName,
          createdAt: now,
        }));

        const game: Game = {
          id,
          name,
          createdAt: now,
          updatedAt: now,
          players,
          rounds: [],
          rankingMode,
        };

        set((state) => ({ games: [game, ...state.games] }));
        return id;
      },

      updateGameName: (gameId, name) => {
        set((state) => ({
          games: state.games.map((g) =>
            g.id === gameId
              ? { ...g, name, updatedAt: new Date().toISOString() }
              : g
          ),
        }));
      },

      deleteGame: (gameId) => {
        set((state) => ({
          games: state.games.filter((g) => g.id !== gameId),
        }));
      },

      resetGame: (gameId) => {
        set((state) => ({
          games: state.games.map((g) =>
            g.id === gameId
              ? { ...g, rounds: [], updatedAt: new Date().toISOString() }
              : g
          ),
        }));
      },

      addPlayer: (gameId, name) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId) return g;
            const player: Player = {
              id: generateId(),
              name,
              createdAt: new Date().toISOString(),
            };
            return {
              ...g,
              players: [...g.players, player],
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      editPlayer: (gameId, playerId, name) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId) return g;
            return {
              ...g,
              players: g.players.map((p) =>
                p.id === playerId ? { ...p, name } : p
              ),
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      removePlayer: (gameId, playerId) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId) return g;
            return {
              ...g,
              players: g.players.filter((p) => p.id !== playerId),
              rounds: g.rounds.map((r) => ({
                ...r,
                scores: r.scores.filter((s) => s.playerId !== playerId),
              })),
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      reorderPlayers: (gameId, players) => {
        set((state) => ({
          games: state.games.map((g) =>
            g.id === gameId
              ? { ...g, players, updatedAt: new Date().toISOString() }
              : g
          ),
        }));
      },

      addRound: (gameId, scores) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId) return g;
            const round: Round = {
              id: generateId(),
              roundNumber: g.rounds.length + 1,
              createdAt: new Date().toISOString(),
              scores: scores.map((s) => ({
                playerId: s.playerId,
                point: s.point,
              })),
            };
            return {
              ...g,
              rounds: [...g.rounds, round],
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      editRound: (gameId, roundId, scores) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId) return g;
            return {
              ...g,
              rounds: g.rounds.map((r) =>
                r.id === roundId
                  ? {
                      ...r,
                      scores: scores.map((s) => ({
                        playerId: s.playerId,
                        point: s.point,
                      })),
                    }
                  : r
              ),
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      deleteRound: (gameId, roundId) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId) return g;
            const filtered = g.rounds.filter((r) => r.id !== roundId);
            // Renumber rounds
            const renumbered = filtered.map((r, i) => ({
              ...r,
              roundNumber: i + 1,
            }));
            return {
              ...g,
              rounds: renumbered,
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      undoLastRound: (gameId) => {
        set((state) => ({
          games: state.games.map((g) => {
            if (g.id !== gameId || g.rounds.length === 0) return g;
            return {
              ...g,
              rounds: g.rounds.slice(0, -1),
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      setRankingMode: (gameId, mode) => {
        set((state) => ({
          games: state.games.map((g) =>
            g.id === gameId
              ? { ...g, rankingMode: mode, updatedAt: new Date().toISOString() }
              : g
          ),
        }));
      },

      getGame: (gameId) => {
        return get().games.find((g) => g.id === gameId);
      },
    }),
    {
      name: 'card-score-tracker-storage',
    }
  )
);
