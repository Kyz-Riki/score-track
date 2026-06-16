'use client';

import { useGameStore } from '@/store/gameStore';
import { Header } from '@/components/layout/Header';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { PageTransition } from '@/components/layout/PageTransition';
import { GameCard } from '@/components/game/GameCard';
import { EmptyState } from '@/components/game/EmptyState';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const router = useRouter();
  const { games, deleteGame } = useGameStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDelete = (id: string) => {
    deleteGame(id);
    toast.success('Permainan berhasil dihapus');
  };

  const handleNewGame = () => {
    router.push('/game/new');
  };

  if (!mounted) {
    return (
      <>
        <Header
          title="Card Score Tracker"
          actions={<ThemeToggle />}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 rounded-2xl bg-muted animate-pulse"
              />
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        title="Card Score Tracker"
        actions={
          <div className="flex items-center gap-1">
            <ThemeToggle />
            {games.length > 0 && (
              <Button
                onClick={handleNewGame}
                size="sm"
                className="rounded-xl gap-1.5 ml-1"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Game Baru</span>
              </Button>
            )}
          </div>
        }
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <PageTransition>
          {games.length === 0 ? (
            <EmptyState
              title="Belum ada permainan"
              description="Mulai catat skor permainan kartu kamu. Klik tombol di bawah untuk memulai."
              actionLabel="Buat Game Baru"
              onAction={handleNewGame}
            />
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">
                  {games.length} permainan
                </p>
              </div>
              {games.map((game, index) => (
                <GameCard
                  key={game.id}
                  game={game}
                  index={index}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </PageTransition>
      </div>
    </>
  );
}
