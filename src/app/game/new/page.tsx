'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Plus, Trash2, SquarePen, Play, User, ArrowUp, ArrowDown } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { RankingMode } from '@/types';

export default function NewGamePage() {
  const router = useRouter();
  const { createGame } = useGameStore();
  const [gameName, setGameName] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [players, setPlayers] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingName, setEditingName] = useState('');
  const [rankingMode, setRankingMode] = useState<RankingMode>('highest');

  const addPlayer = () => {
    const name = playerName.trim();
    if (!name) return;
    if (players.length >= 20) {
      toast.error('Maksimal 20 pemain');
      return;
    }
    if (players.some((p) => p.toLowerCase() === name.toLowerCase())) {
      toast.error('Nama pemain sudah ada');
      return;
    }
    setPlayers([...players, name]);
    setPlayerName('');
    toast.success(`${name} ditambahkan`);
  };

  const removePlayer = (index: number) => {
    const name = players[index];
    setPlayers(players.filter((_, i) => i !== index));
    toast.success(`${name} dihapus`);
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditingName(players[index]);
  };

  const saveEdit = () => {
    if (editingIndex === null) return;
    const name = editingName.trim();
    if (!name) return;
    if (
      players.some(
        (p, i) => i !== editingIndex && p.toLowerCase() === name.toLowerCase()
      )
    ) {
      toast.error('Nama pemain sudah ada');
      return;
    }
    const updated = [...players];
    updated[editingIndex] = name;
    setPlayers(updated);
    setEditingIndex(null);
    setEditingName('');
  };

  const movePlayer = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= players.length) return;
    const updated = [...players];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setPlayers(updated);
  };

  const handleStart = () => {
    const name = gameName.trim() || `Permainan ${new Date().toLocaleDateString('id-ID')}`;
    if (players.length < 2) {
      toast.error('Minimal 2 pemain diperlukan');
      return;
    }
    const id = createGame(name, players, rankingMode);
    toast.success('Permainan dimulai!');
    router.push(`/game/${id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addPlayer();
    }
  };

  return (
    <>
      <Header title="Game Baru" showBack />
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-6">
        <PageTransition>
          <div className="space-y-6">
            {/* Game Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Nama Permainan</label>
              <Input
                placeholder="Contoh: Remi Malam Minggu"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                className="rounded-xl h-11"
                id="game-name-input"
              />
            </div>

            {/* Ranking Mode */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Mode Ranking</label>
              <div className="flex gap-2">
                <Button
                  variant={rankingMode === 'highest' ? 'default' : 'outline'}
                  onClick={() => setRankingMode('highest')}
                  className="flex-1 rounded-xl gap-2"
                  id="ranking-highest"
                >
                  <ArrowUp className="h-4 w-4" />
                  Skor Tertinggi
                </Button>
                <Button
                  variant={rankingMode === 'lowest' ? 'default' : 'outline'}
                  onClick={() => setRankingMode('lowest')}
                  className="flex-1 rounded-xl gap-2"
                  id="ranking-lowest"
                >
                  <ArrowDown className="h-4 w-4" />
                  Skor Terendah
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                {rankingMode === 'highest'
                  ? 'Pemain dengan skor tertinggi menjadi pemenang'
                  : 'Pemain dengan skor terendah menjadi pemenang'}
              </p>
            </div>

            {/* Add Player */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Pemain
                </label>
                <Badge variant="secondary" className="text-xs">
                  {players.length}/20
                </Badge>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Nama pemain"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="rounded-xl h-11"
                  id="player-name-input"
                  maxLength={30}
                />
                <Button
                  onClick={addPlayer}
                  size="icon"
                  className="h-11 w-11 rounded-xl shrink-0"
                  disabled={!playerName.trim()}
                  aria-label="Tambah pemain"
                  id="add-player-btn"
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Player List */}
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {players.map((player, index) => (
                  <motion.div
                    key={player}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    layout
                  >
                    <Card className="overflow-hidden">
                      <CardContent className="p-3 flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <User className="h-4 w-4" />
                        </div>
                        {editingIndex === index ? (
                          <div className="flex-1 flex gap-2">
                            <Input
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit();
                                if (e.key === 'Escape') setEditingIndex(null);
                              }}
                              className="h-9 rounded-lg flex-1"
                              autoFocus
                              maxLength={30}
                            />
                            <Button
                              size="sm"
                              onClick={saveEdit}
                              className="rounded-lg"
                            >
                              Simpan
                            </Button>
                          </div>
                        ) : (
                          <>
                            <span className="flex-1 font-medium truncate">
                              {player}
                            </span>
                            <div className="flex items-center gap-0.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => movePlayer(index, 'up')}
                                disabled={index === 0}
                                aria-label="Pindah ke atas"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => movePlayer(index, 'down')}
                                disabled={index === players.length - 1}
                                aria-label="Pindah ke bawah"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                onClick={() => startEditing(index)}
                                aria-label="Edit pemain"
                              >
                                <SquarePen className="h-3.5 w-3.5" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger
                                  render={
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                      aria-label="Hapus pemain"
                                    />
                                  }
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </AlertDialogTrigger>
                                <AlertDialogContent className="rounded-2xl">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>
                                      Hapus Pemain?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                      {player} akan dihapus dari permainan.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel className="rounded-xl">
                                      Batal
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => removePlayer(index)}
                                      className="bg-destructive text-white hover:bg-destructive/90 rounded-xl"
                                    >
                                      Hapus
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Start Button */}
            <Button
              onClick={handleStart}
              size="lg"
              className="w-full rounded-xl gap-2 h-12 text-base"
              disabled={players.length < 2}
              id="start-game-btn"
            >
              <Play className="h-5 w-5" />
              Mulai Permainan
            </Button>
            {players.length < 2 && players.length > 0 && (
              <p className="text-xs text-muted-foreground text-center">
                Tambahkan minimal {2 - players.length} pemain lagi untuk
                memulai
              </p>
            )}
          </div>
        </PageTransition>
      </div>
    </>
  );
}
