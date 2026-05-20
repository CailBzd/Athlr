"use client";

import { motion } from "framer-motion";
import { Zap, Plus } from "lucide-react";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/motion/ProgressRing";

interface CreditBalanceProps {
  balance: number;
  totalEarned: number;
  onBuy?: () => void;
}

export function CreditBalance({ balance, totalEarned, onBuy }: CreditBalanceProps) {
  const monthlyGoal = 10;
  const monthlyProgress = Math.min((balance / monthlyGoal) * 100, 100);

  return (
    <div className="bg-[var(--surface)] rounded-[18px] p-5 border border-[var(--border)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-[10px] gradient-fire flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold">Mes crédits</p>
            <p className="text-xs text-[var(--muted)]">{totalEarned} gagnés au total</p>
          </div>
        </div>
        <Button size="sm" onClick={onBuy} className="gap-1.5">
          <Plus className="h-3.5 w-3.5" /> Acheter
        </Button>
      </div>

      <div className="flex items-center gap-6">
        <ProgressRing value={monthlyProgress} size={80} strokeWidth={6}>
          <div className="text-center">
            <NumberTicker value={balance} className="text-xl font-bold block" />
            <p className="text-[9px] text-[var(--muted)] leading-none">crédits</p>
          </div>
        </ProgressRing>

        <div className="space-y-2 flex-1">
          <p className="text-sm text-[var(--muted-foreground)]">
            Utilise tes crédits pour créer des événements et accéder aux fonctionnalités premium.
          </p>
          <div className="flex gap-2 text-xs text-[var(--muted)]">
            <span>🎯 1 crédit = 1 événement créé</span>
          </div>
        </div>
      </div>
    </div>
  );
}
