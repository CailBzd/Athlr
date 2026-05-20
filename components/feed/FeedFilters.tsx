"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/lib/stores/appStore";
import { cn } from "@/lib/utils/cn";

const filters = [
  { value: "all", label: "Tout" },
  { value: "friends", label: "Amis" },
  { value: "clubs", label: "Clubs" },
  { value: "local", label: "Local" },
  { value: "events", label: "Événements" },
] as const;

export function FeedFilters() {
  const { feedFilter, setFeedFilter } = useAppStore();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar px-4">
      {filters.map((filter) => {
        const isActive = feedFilter === filter.value;
        return (
          <motion.button
            key={filter.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFeedFilter(filter.value)}
            className={cn(
              "shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
              isActive
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--surface)] text-[var(--muted-foreground)] hover:bg-[var(--surface-high)]"
            )}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </div>
  );
}
