'use client';

import { Card, CardContent } from '@/components/ui/card';
import { GameStatistics } from '@/types';
import { Trophy, Users, BarChart3, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatsGridProps {
  stats: GameStatistics;
}

const statItems = [
  {
    key: 'totalRounds',
    label: 'Total Ronde',
    icon: BarChart3,
    getValue: (s: GameStatistics) => s.totalRounds.toString(),
  },
  {
    key: 'totalPlayers',
    label: 'Total Pemain',
    icon: Users,
    getValue: (s: GameStatistics) => s.totalPlayers.toString(),
  },
  {
    key: 'bestPlayer',
    label: 'Pemain Terbaik',
    icon: Trophy,
    getValue: (s: GameStatistics) =>
      s.bestPlayer ? `${s.bestPlayer.name} (${s.bestPlayer.total})` : '-',
  },
  {
    key: 'worstPlayer',
    label: 'Pemain Terakhir',
    icon: TrendingDown,
    getValue: (s: GameStatistics) =>
      s.worstPlayer ? `${s.worstPlayer.name} (${s.worstPlayer.total})` : '-',
  },
  {
    key: 'averageScore',
    label: 'Rata-rata Skor',
    icon: TrendingUp,
    getValue: (s: GameStatistics) => s.averageScore.toString(),
  },
];

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {statItems.map((item, index) => (
        <motion.div
          key={item.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: index * 0.05 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground font-medium">
                  {item.label}
                </span>
              </div>
              <div className="text-lg font-bold truncate">
                {item.getValue(stats)}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
