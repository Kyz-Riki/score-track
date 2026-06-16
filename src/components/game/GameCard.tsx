'use client';

import { Game } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
import { Users, ChevronRight, Trash2, History } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface GameCardProps {
  game: Game;
  index: number;
  onDelete: (id: string) => void;
}

function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Baru saja';
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function GameCard({ game, index, onDelete }: GameCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
    >
      <Card className="group hover:border-primary/30 transition-all duration-200 hover:shadow-sm">
        <CardContent className="p-0">
          <Link
            href={`/game/${game.id}`}
            className="flex items-center gap-4 p-4 pr-3"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate">{game.name}</h3>
                {game.rounds.length > 0 && (
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {game.rounds.length} ronde
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {game.players.length} pemain
                </span>
                <span className="flex items-center gap-1">
                  <History className="h-3.5 w-3.5" />
                  {formatRelativeDate(game.updatedAt)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <AlertDialog>
                <AlertDialogTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
                      aria-label="Hapus game"
                    />
                  }
                  onClick={(e) => e.preventDefault()}
                >
                  <Trash2 className="h-4 w-4" />
                </AlertDialogTrigger>
                <AlertDialogContent className="rounded-2xl">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Hapus Permainan?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Permainan &quot;{game.name}&quot; akan dihapus secara permanen.
                      Tindakan ini tidak dapat dibatalkan.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="rounded-xl">
                      Batal
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(game.id)}
                      className="bg-destructive text-white hover:bg-destructive/90 rounded-xl"
                    >
                      Hapus
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              <ChevronRight className="h-5 w-5 text-muted-foreground/50 group-hover:text-foreground transition-colors" />
            </div>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
