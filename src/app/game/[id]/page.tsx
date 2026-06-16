'use client';

import { useParams, useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { Header } from '@/components/layout/Header';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { PageTransition } from '@/components/layout/PageTransition';
import { PlayerCard } from '@/components/scoreboard/PlayerCard';
import { AddRoundDialog } from '@/components/rounds/AddRoundDialog';
import { RoundTimeline } from '@/components/rounds/RoundTimeline';
import { StatsGrid } from '@/components/statistics/StatsGrid';
import { EmptyState } from '@/components/game/EmptyState';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  CirclePlus,
  Settings,
  Undo2,
  RotateCcw,
  Trash2,
  Download,
  Share2,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { getRankedPlayers, getGameStatistics, calculatePlayerTotal } from '@/lib/calculations';
import { exportAsPNG, shareScore } from '@/lib/export';
import { toast } from 'sonner';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Round } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function GamePage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.id as string;
  const { getGame, addRound, editRound, deleteRound, undoLastRound, resetGame, deleteGame, setRankingMode } =
    useGameStore();
  const [mounted, setMounted] = useState(false);
  const [addRoundOpen, setAddRoundOpen] = useState(false);
  const [editingRound, setEditingRound] = useState<Round | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [playerDetailOpen, setPlayerDetailOpen] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const scoreboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const game = getGame(gameId);

  const handleAddRound = useCallback((scores: { playerId: string; point: number }[]) => {
    addRound(gameId, scores);
    toast.success('Ronde berhasil ditambahkan');
  }, [gameId, addRound]);

  const handleEditRound = useCallback((scores: { playerId: string; point: number }[]) => {
    if (!editingRound) return;
    editRound(gameId, editingRound.id, scores);
    setEditingRound(null);
    toast.success('Ronde berhasil diubah');
  }, [gameId, editingRound, editRound]);

  const handleDeleteRound = useCallback((roundId: string) => {
    deleteRound(gameId, roundId);
    toast.success('Ronde berhasil dihapus');
  }, [gameId, deleteRound]);

  const handleUndo = useCallback(() => {
    undoLastRound(gameId);
    toast.success('Ronde terakhir dibatalkan');
  }, [gameId, undoLastRound]);

  const handleReset = useCallback(() => {
    resetGame(gameId);
    setResetDialogOpen(false);
    toast.success('Permainan direset');
  }, [gameId, resetGame]);

  const handleDelete = useCallback(() => {
    deleteGame(gameId);
    setDeleteDialogOpen(false);
    toast.success('Permainan dihapus');
    router.push('/');
  }, [gameId, deleteGame, router]);

  const handleExport = useCallback(async () => {
    if (!scoreboardRef.current) return;
    try {
      await exportAsPNG(scoreboardRef.current, `${game?.name || 'scoreboard'}.png`);
      toast.success('Scoreboard berhasil diexport');
    } catch {
      toast.error('Gagal mengexport scoreboard');
    }
  }, [game?.name]);

  const handleShare = useCallback(async () => {
    if (!scoreboardRef.current) return;
    try {
      await shareScore(scoreboardRef.current);
      toast.success('Scoreboard dibagikan');
    } catch {
      toast.error('Gagal membagikan scoreboard');
    }
  }, []);

  const handlePlayerClick = useCallback((playerId: string) => {
    setSelectedPlayerId(playerId);
    setPlayerDetailOpen(true);
  }, []);

  if (!mounted) {
    return (
      <>
        <Header title="Loading..." showBack />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-20 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      </>
    );
  }

  if (!game) {
    return (
      <>
        <Header title="Permainan Tidak Ditemukan" showBack />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <EmptyState
            title="Permainan tidak ditemukan"
            description="Permainan yang kamu cari tidak ada atau sudah dihapus."
            actionLabel="Kembali ke Beranda"
            onAction={() => router.push('/')}
          />
        </div>
      </>
    );
  }

  const ranked = getRankedPlayers(game);
  const stats = getGameStatistics(game);
  const selectedPlayer = game.players.find((p) => p.id === selectedPlayerId);

  return (
    <>
      <Header
        title={game.name}
        showBack
        actions={
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Pengaturan"
                  />
                }
              >
                <Settings className="h-5 w-5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="bottom" className="w-48">
                <DropdownMenuItem onClick={() => {
                  setRankingMode(gameId, game.rankingMode === 'highest' ? 'lowest' : 'highest');
                  toast.success(`Mode ranking: ${game.rankingMode === 'highest' ? 'Skor Terendah' : 'Skor Tertinggi'}`);
                }}>
                  {game.rankingMode === 'highest' ? (
                    <ArrowDown className="h-4 w-4 mr-2" />
                  ) : (
                    <ArrowUp className="h-4 w-4 mr-2" />
                  )}
                  {game.rankingMode === 'highest'
                    ? 'Ubah ke Skor Terendah'
                    : 'Ubah ke Skor Tertinggi'}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleUndo}
                  disabled={game.rounds.length === 0}
                >
                  <Undo2 className="h-4 w-4 mr-2" />
                  Undo Ronde Terakhir
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleExport} disabled={game.rounds.length === 0}>
                  <Download className="h-4 w-4 mr-2" />
                  Export PNG
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleShare} disabled={game.rounds.length === 0}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Bagikan
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setResetDialogOpen(true)}
                  disabled={game.rounds.length === 0}
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset Game
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setDeleteDialogOpen(true)}
                  variant="destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Hapus Game
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24">
        <PageTransition>
          <Tabs defaultValue="scoreboard" className="space-y-4">
            <TabsList className="w-full grid grid-cols-3 rounded-xl h-10">
              <TabsTrigger value="scoreboard" className="rounded-lg text-xs sm:text-sm">
                Scoreboard
              </TabsTrigger>
              <TabsTrigger value="history" className="rounded-lg text-xs sm:text-sm">
                Riwayat
              </TabsTrigger>
              <TabsTrigger value="statistics" className="rounded-lg text-xs sm:text-sm">
                Statistik
              </TabsTrigger>
            </TabsList>

            <TabsContent value="scoreboard" className="space-y-3">
              <div ref={scoreboardRef}>
                <AnimatePresence mode="popLayout">
                  {ranked.map((rp) => (
                    <div key={rp.player.id} className="mb-3">
                      <PlayerCard
                        rankedPlayer={rp}
                        onClick={() => handlePlayerClick(rp.player.id)}
                      />
                    </div>
                  ))}
                </AnimatePresence>
              </div>
              {game.rounds.length === 0 && (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  Belum ada ronde. Klik tombol + untuk memulai.
                </div>
              )}
            </TabsContent>

            <TabsContent value="history">
              {game.rounds.length === 0 ? (
                <div className="text-center py-12 text-sm text-muted-foreground">
                  Belum ada riwayat ronde.
                </div>
              ) : (
                <RoundTimeline
                  rounds={game.rounds}
                  players={game.players}
                  onEdit={(round) => setEditingRound(round)}
                  onDelete={handleDeleteRound}
                />
              )}
            </TabsContent>

            <TabsContent value="statistics">
              {game.rounds.length === 0 ? (
                <div className="text-center py-12 text-sm text-muted-foreground">
                  Statistik akan muncul setelah ronde pertama.
                </div>
              ) : (
                <StatsGrid stats={stats} />
              )}
            </TabsContent>
          </Tabs>
        </PageTransition>
      </div>

      {/* FAB - Add Round */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <Button
          onClick={() => setAddRoundOpen(true)}
          size="lg"
          className="h-14 w-14 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
          aria-label="Tambah Ronde"
          id="fab-add-round"
        >
          <CirclePlus className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Add Round Dialog */}
      <AddRoundDialog
        open={addRoundOpen}
        onOpenChange={setAddRoundOpen}
        game={game}
        onSave={handleAddRound}
      />

      {/* Edit Round Dialog */}
      {editingRound && (
        <AddRoundDialog
          open={!!editingRound}
          onOpenChange={(open) => !open && setEditingRound(null)}
          game={game}
          onSave={handleEditRound}
          editRoundId={editingRound.id}
          initialScores={editingRound.scores}
        />
      )}

      {/* Player Detail Dialog */}
      <Dialog open={playerDetailOpen} onOpenChange={setPlayerDetailOpen}>
        <DialogContent className="rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedPlayer?.name || 'Pemain'}</DialogTitle>
            <DialogDescription>Riwayat skor pemain</DialogDescription>
          </DialogHeader>
          {selectedPlayer && (
            <ScrollArea className="max-h-[50vh]">
              <div className="space-y-2 px-1">
                {game.rounds.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Belum ada riwayat.
                  </p>
                ) : (
                  <>
                    {game.rounds.map((round) => {
                      const score = round.scores.find(
                        (s) => s.playerId === selectedPlayer.id
                      );
                      const point = score?.point ?? 0;
                      return (
                        <div
                          key={round.id}
                          className="flex items-center justify-between py-2 border-b border-border last:border-0"
                        >
                          <span className="text-sm text-muted-foreground">
                            Ronde {round.roundNumber}
                          </span>
                          <span
                            className={cn(
                              'font-mono font-medium tabular-nums',
                              point > 0
                                ? 'score-positive'
                                : point < 0
                                ? 'score-negative'
                                : 'score-zero'
                            )}
                          >
                            {point > 0 ? `+${point}` : point}
                          </span>
                        </div>
                      );
                    })}
                    <div className="flex items-center justify-between py-3 border-t-2 border-foreground/10 font-bold">
                      <span>Total</span>
                      <span className="font-mono tabular-nums text-lg">
                        {calculatePlayerTotal(game.rounds, selectedPlayer.id)}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      {/* Reset Dialog */}
      <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Reset Permainan?</AlertDialogTitle>
            <AlertDialogDescription>
              Semua ronde akan dihapus, tetapi daftar pemain tetap ada.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReset}
              className="bg-destructive text-white hover:bg-destructive/90 rounded-xl"
            >
              Reset
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Permainan?</AlertDialogTitle>
            <AlertDialogDescription>
              Permainan &quot;{game.name}&quot; akan dihapus secara permanen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-white hover:bg-destructive/90 rounded-xl"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
