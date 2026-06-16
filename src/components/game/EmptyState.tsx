'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      {icon ? (
        <div className="mb-6 text-muted-foreground">{icon}</div>
      ) : (
        <div className="mb-6 relative">
          <div className="w-24 h-24 rounded-2xl bg-muted flex items-center justify-center">
            <span className="text-4xl text-muted-foreground/40 select-none font-serif">
              ♠ ♥
            </span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-xl bg-muted/60 flex items-center justify-center -z-10 rotate-6">
            <span className="text-2xl text-muted-foreground/20 select-none font-serif">
              ♦ ♣
            </span>
          </div>
        </div>
      )}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction} size="lg" className="rounded-xl gap-2">
          <Plus className="h-5 w-5" />
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
