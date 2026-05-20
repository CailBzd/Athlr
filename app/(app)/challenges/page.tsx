"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { ChallengeCard } from "@/components/challenges/ChallengeCard";
import { Skeleton } from "@/components/ui/skeleton";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";
import { useChallenges } from "@/lib/hooks/useChallenges";
import { fab } from "@/lib/motion/variants";

export default function ChallengesPage() {
  const { data: challenges, isLoading } = useChallenges();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-xl font-bold">Défis</h1>
      </div>

      <div className="p-4 space-y-3">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-[14px] border border-[var(--border)]">
              <Skeleton className="h-16 w-16 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))
        ) : !challenges?.length ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 space-y-3"
          >
            <div className="text-4xl">🏆</div>
            <h3 className="font-semibold text-lg">Aucun défi actif</h3>
            <p className="text-sm text-[var(--muted)]">Lance le premier défi !</p>
          </motion.div>
        ) : (
          <StaggerList className="space-y-3">
            {challenges.map((c) => (
              <StaggerItem key={c.id}>
                <ChallengeCard challenge={c} />
              </StaggerItem>
            ))}
          </StaggerList>
        )}
      </div>

      <Link href="/challenges/create">
        <motion.div
          variants={fab}
          initial="hidden"
          animate="visible"
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-20 right-4 lg:bottom-6 h-14 w-14 rounded-full gradient-brand shadow-glow flex items-center justify-center z-30"
        >
          <Plus className="h-6 w-6 text-white" strokeWidth={2.5} />
        </motion.div>
      </Link>
    </div>
  );
}
