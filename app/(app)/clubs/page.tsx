"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { ClubCard } from "@/components/clubs/ClubCard";
import { Skeleton } from "@/components/ui/skeleton";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";
import { useClubs } from "@/lib/hooks/useClubs";
import { fab } from "@/lib/motion/variants";

export default function ClubsPage() {
  const { data: clubs, isLoading } = useClubs();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-xl font-bold">Clubs</h1>
      </div>

      <div className="p-4">
        {isLoading ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-[14px] border border-[var(--border)] overflow-hidden">
                <Skeleton className="h-28 rounded-none" />
                <div className="p-4 flex gap-3">
                  <Skeleton className="h-12 w-12 rounded-[10px] shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : !clubs?.length ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 space-y-3"
          >
            <div className="text-4xl">🏃</div>
            <h3 className="font-semibold text-lg">Aucun club</h3>
            <p className="text-sm text-[var(--muted)]">Crée le premier club de ta ville !</p>
          </motion.div>
        ) : (
          <StaggerList className="grid gap-3 sm:grid-cols-2">
            {clubs.map((club) => (
              <StaggerItem key={club.id}>
                <ClubCard club={club} />
              </StaggerItem>
            ))}
          </StaggerList>
        )}
      </div>

      <Link href="/clubs/create">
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
