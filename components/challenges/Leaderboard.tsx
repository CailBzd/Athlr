"use client";

import { motion } from "framer-motion";
import { UserAvatar } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import type { LeaderboardEntry } from "@/types/challenges";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  isLoading?: boolean;
  unit?: string;
  goal?: number;
}

const medals = ["🥇", "🥈", "🥉"];

export function Leaderboard({ entries, isLoading, unit = "", goal }: LeaderboardProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-3">
            <Skeleton className="h-8 w-8 rounded-full shrink-0" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    );
  }

  if (!entries.length) {
    return (
      <div className="text-center py-8 text-[var(--muted)] text-sm">
        Aucun participant pour l'instant
      </div>
    );
  }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-1">
      {entries.map((entry) => {
        const progressPercent = goal ? Math.min((entry.progress / goal) * 100, 100) : 0;

        return (
          <motion.div
            key={entry.userId}
            variants={staggerItem}
            className={`flex items-center gap-3 p-3 rounded-[12px] transition-colors ${
              entry.rank <= 3 ? "bg-[var(--surface)]" : "hover:bg-[var(--surface)]"
            }`}
          >
            {/* Rank */}
            <div className="w-8 text-center shrink-0">
              {entry.rank <= 3 ? (
                <span className="text-xl">{medals[entry.rank - 1]}</span>
              ) : (
                <span className="text-sm font-bold text-[var(--muted)]">#{entry.rank}</span>
              )}
            </div>

            {/* Avatar */}
            <UserAvatar
              src={entry.photoURL}
              name={entry.displayName}
              className="h-9 w-9 shrink-0"
            />

            {/* Name + progress bar */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{entry.displayName}</p>
              {goal && (
                <div className="mt-1 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-[var(--primary)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.8, ease: [0, 0, 0.2, 1] }}
                  />
                </div>
              )}
            </div>

            {/* Score */}
            <div className="text-right shrink-0">
              <p className={`text-sm font-bold ${entry.rank === 1 ? "text-[var(--accent)]" : ""}`}>
                {entry.progress.toLocaleString("fr-FR")}
                <span className="text-xs font-normal text-[var(--muted)] ml-1">{unit}</span>
              </p>
              {entry.completed && (
                <p className="text-[10px] text-[var(--success)]">✓ Complété</p>
              )}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
