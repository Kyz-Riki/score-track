'use client';

import { Round, Player } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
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
import { SquarePen, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RoundTimelineProps {
  rounds: Round[];
  players: Player[];
  onEdit?: (round: Round) => void;
  onDelete?: (roundId: string) => void;
}

export function RoundTimeline({
  rounds,
  players,
  onEdit,
  onDelete,
}: RoundTimelineProps) {
  const getPlayerName = (playerId: string) => {
    return players.find((p) => p.id === playerId)?.name || 'Unknown';
  };

  const sortedRounds = [...rounds].reverse();

  return (
    <div className="space-y-3">
      {sortedRounds.map((round, index) => (
        <motion.div
          key={round.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: index * 0.03 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-sm">
                    Ronde {round.roundNumber}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {new Date(round.createdAt).toLocaleString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="flex gap-1">
                  {onEdit && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      onClick={() => onEdit(round)}
                      aria-label="Edit ronde"
                    >
                      <SquarePen className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {onDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            aria-label="Hapus ronde"
                          />
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </AlertDialogTrigger>
                      <AlertDialogContent className="rounded-2xl">
                        <AlertDialogHeader>
                          <AlertDialogTitle>Hapus Ronde?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Ronde {round.roundNumber} akan dihapus. Total skor
                            akan dihitung ulang.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="rounded-xl">
                            Batal
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(round.id)}
                            className="bg-destructive text-white hover:bg-destructive/90 rounded-xl"
                          >
                            Hapus
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                {round.scores.map((score) => (
                  <div
                    key={score.playerId}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground truncate">
                      {getPlayerName(score.playerId)}
                    </span>
                    <span
                      className={cn(
                        'font-mono font-medium tabular-nums',
                        score.point > 0
                          ? 'score-positive'
                          : score.point < 0
                          ? 'score-negative'
                          : 'score-zero'
                      )}
                    >
                      {score.point > 0 ? `+${score.point}` : score.point}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
