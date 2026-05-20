"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Bell, RefreshCw } from "lucide-react";
import { FeedFilters } from "@/components/feed/FeedFilters";
import { ActivityCard } from "@/components/feed/ActivityCard";
import { ActivityCardSkeleton } from "@/components/ui/skeleton";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";
import { useFeed } from "@/lib/hooks/useFeed";
import { useCurrentUser } from "@/lib/hooks/useAuth";
import Link from "next/link";

export default function FeedPage() {
  const user = useCurrentUser();
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, refetch } = useFeed();
  const loaderRef = useRef<HTMLDivElement>(null);

  const items = data?.pages.flatMap((p) => p.items) ?? [];

  // Infinite scroll via IntersectionObserver
  const observe = useCallback(() => {
    if (!loaderRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(observe, [observe]);

  return (
    <div className="max-w-xl mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">
          <span className="text-[var(--primary)]">Athlr</span>
        </h1>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ rotate: 180 }}
            transition={{ duration: 0.4 }}
            onClick={() => refetch()}
            className="p-2 rounded-full hover:bg-[var(--surface)] text-[var(--muted)]"
          >
            <RefreshCw className="h-4 w-4" />
          </motion.button>
          <Link href="/notifications">
            <motion.div
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full hover:bg-[var(--surface)] text-[var(--muted)]"
            >
              <Bell className="h-5 w-5" />
            </motion.div>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="py-3">
        <FeedFilters />
      </div>

      {/* Feed */}
      <div className="px-4 pb-6 space-y-3">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <ActivityCardSkeleton key={i} />)
        ) : items.length === 0 ? (
          <EmptyFeed />
        ) : (
          <StaggerList className="space-y-3">
            {items.map((item) => (
              <StaggerItem key={item.id}>
                <ActivityCard
                  item={item}
                  currentUserId={user?.uid}
                />
              </StaggerItem>
            ))}
          </StaggerList>
        )}

        {/* Infinite scroll trigger */}
        <div ref={loaderRef} className="h-4" />
        {isFetchingNextPage && (
          <div className="flex justify-center py-4">
            <div className="h-5 w-5 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-16 space-y-3"
    >
      <div className="text-4xl">🏃</div>
      <h3 className="font-semibold text-lg">Ton feed est vide</h3>
      <p className="text-sm text-[var(--muted)]">
        Suis des amis ou connecte Strava pour voir leurs activités.
      </p>
    </motion.div>
  );
}
