"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Users, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/motion/ProgressRing";
import { formatDate, sportEmoji } from "@/lib/utils/format";
import type { Challenge } from "@/types/challenges";

interface ChallengeCardProps {
  challenge: Challenge;
  userProgress?: number;
}

const metricLabel: Record<string, string> = {
  distance: "km",
  duration: "h",
  elevation: "m D+",
  count: "activités",
};

export function ChallengeCard({ challenge, userProgress = 0 }: ChallengeCardProps) {
  const progressPercent = Math.min((userProgress / challenge.goal) * 100, 100);
  const isActive = challenge.status === "active";

  return (
    <Link href={`/challenges/${challenge.id}`}>
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="bg-[var(--card)] border border-[var(--border)] rounded-[14px] p-4 flex gap-4 hover:border-[var(--primary)]/40 transition-colors"
      >
        {/* Progress ring */}
        <div className="shrink-0">
          <ProgressRing value={progressPercent} size={64} strokeWidth={5}>
            <span className="text-lg">{sportEmoji[challenge.sport]}</span>
          </ProgressRing>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-sm leading-tight line-clamp-2">{challenge.title}</h3>
            <Badge
              variant={isActive ? "success" : challenge.status === "completed" ? "secondary" : "warning"}
              className="text-[10px] shrink-0"
            >
              {isActive ? "En cours" : challenge.status === "upcoming" ? "À venir" : "Terminé"}
            </Badge>
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
            <span className="flex items-center gap-1">
              <Trophy className="h-3 w-3 text-[var(--accent)]" />
              {challenge.goal} {metricLabel[challenge.metric]}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" /> {challenge.participantCount}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {formatDate(challenge.endDate, "d MMM")}
            </span>
          </div>

          {userProgress > 0 && (
            <p className="text-xs text-[var(--primary)] font-medium">
              {userProgress} / {challenge.goal} {metricLabel[challenge.metric]} ({Math.round(progressPercent)}%)
            </p>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
