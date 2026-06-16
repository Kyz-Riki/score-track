'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Crown, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { RankedPlayer } from '@/types';
import { cn } from '@/lib/utils';

interface PlayerCardProps {
  rankedPlayer: RankedPlayer;
  onClick?: () => void;
}

export function PlayerCard({ rankedPlayer, onClick }: PlayerCardProps) {
  const { player, totalPoint, rank, lastRoundDelta } = rankedPlayer;

  const isFirst = rank === 1;

  const getDeltaDisplay = () => {
    if (lastRoundDelta === null) return null;
    if (lastRoundDelta > 0)
      return (
        <span className="flex items-center gap-0.5 text-xs font-medium score-positive">
          <TrendingUp className="h-3 w-3" />+{lastRoundDelta}
        </span>
      );
    if (lastRoundDelta < 0)
      return (
        <span className="flex items-center gap-0.5 text-xs font-medium score-negative">
          <TrendingDown className="h-3 w-3" />
          {lastRoundDelta}
        </span>
      );
    return (
      <span className="flex items-center gap-0.5 text-xs font-medium score-zero">
        <Minus className="h-3 w-3" />0
      </span>
    );
  };

  return (
    <motion.div layout transition={{ duration: 0.25, ease: 'easeInOut' }}>
      <Card
        className={cn(
          'cursor-pointer transition-all duration-200 hover:shadow-sm',
          isFirst &&
            'border-primary/30 bg-primary/[0.03] dark:bg-primary/[0.06]'
        )}
        onClick={onClick}
      >
        <CardContent className="p-4 flex items-center gap-4">
          {/* Rank */}
          <div
            className={cn(
              'h-10 w-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm',
              isFirst
                ? 'bg-primary text-primary-foreground'
                : rank === 2
                ? 'bg-muted text-foreground'
                : rank === 3
                ? 'bg-muted text-foreground'
                : 'bg-muted text-muted-foreground'
            )}
          >
            {isFirst ? <Crown className="h-5 w-5" /> : `#${rank}`}
          </div>

          {/* Name */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'font-semibold truncate',
                  isFirst && 'text-primary'
                )}
              >
                {player.name}
              </span>
            </div>
            <div className="mt-0.5">{getDeltaDisplay()}</div>
          </div>

          {/* Total */}
          <div className="text-right shrink-0">
            <div
              className={cn(
                'text-xl font-bold tabular-nums',
                totalPoint > 0
                  ? 'score-positive'
                  : totalPoint < 0
                  ? 'score-negative'
                  : ''
              )}
            >
              {totalPoint}
            </div>
            <div className="text-xs text-muted-foreground">poin</div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
