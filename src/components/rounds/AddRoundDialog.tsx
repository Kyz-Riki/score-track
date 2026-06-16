'use client';

import { useState, useEffect } from 'react';
import { Game, Player } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerDescription,
} from '@/components/ui/drawer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Save } from 'lucide-react';

interface AddRoundDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  game: Game;
  onSave: (scores: { playerId: string; point: number }[]) => void;
  // For editing
  editRoundId?: string;
  initialScores?: { playerId: string; point: number }[];
}

export function AddRoundDialog({
  open,
  onOpenChange,
  game,
  onSave,
  editRoundId,
  initialScores,
}: AddRoundDialogProps) {
  const isDesktop = useMediaQuery('(min-width: 640px)');
  const [scores, setScores] = useState<Record<string, string>>({});

  // Reset scores every time the dialog opens — covers all open triggers
  useEffect(() => {
    if (open) {
      if (initialScores) {
        const init: Record<string, string> = {};
        initialScores.forEach((s) => {
          init[s.playerId] = s.point.toString();
        });
        setScores(init);
      } else {
        setScores({});
      }
    }
  }, [open, initialScores]);

  // Also used by handleOpenChange for consistency
  const handleOpenChange = (newOpen: boolean) => {
    onOpenChange(newOpen);
  };

  const updateScore = (playerId: string, value: string) => {
    // Allow empty, digits, minus sign
    if (value === '' || value === '-' || /^-?\d*$/.test(value)) {
      setScores({ ...scores, [playerId]: value });
    }
  };

  const handleSave = () => {
    const parsed = game.players.map((player) => ({
      playerId: player.id,
      point: parseInt(scores[player.id] || '0', 10) || 0,
    }));
    onSave(parsed);
    // Clear scores immediately after save so they don't linger
    setScores({});
    onOpenChange(false);
  };

  const title = editRoundId ? 'Edit Ronde' : `Ronde ${game.rounds.length + 1}`;
  const description = editRoundId
    ? 'Ubah skor untuk ronde ini'
    : 'Masukkan skor untuk setiap pemain';

  const content = (
    <div className="space-y-3">
      {game.players.map((player: Player) => (
        <div key={player.id} className="flex items-center gap-3">
          <label className="flex-1 font-medium text-sm truncate">
            {player.name}
          </label>
          <Input
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={scores[player.id] || ''}
            onChange={(e) => updateScore(player.id, e.target.value)}
            className="w-28 rounded-xl h-11 text-center font-mono text-base tabular-nums"
            id={`score-input-${player.id}`}
          />
        </div>
      ))}
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[50vh]">
            <div className="px-1 py-2">{content}</div>
          </ScrollArea>
          <DialogFooter>
            <Button
              onClick={handleSave}
              className="w-full rounded-xl gap-2"
              size="lg"
            >
              <Save className="h-4 w-4" />
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>
        <ScrollArea className="max-h-[50vh] px-4">
          <div className="py-2">{content}</div>
        </ScrollArea>
        <DrawerFooter>
          <Button
            onClick={handleSave}
            className="w-full rounded-xl gap-2"
            size="lg"
          >
            <Save className="h-4 w-4" />
            Simpan
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
