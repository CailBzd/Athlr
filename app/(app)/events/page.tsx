"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { List, Map, Plus } from "lucide-react";
import Link from "next/link";
import { EventCard } from "@/components/events/EventCard";
import { EventMap } from "@/components/events/EventMap";
import { EventCardSkeleton } from "@/components/ui/skeleton";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";
import { useEvents } from "@/lib/hooks/useEvents";
import { fab } from "@/lib/motion/variants";

type ViewMode = "list" | "map";

export default function EventsPage() {
  const [view, setView] = useState<ViewMode>("list");
  const { data: events, isLoading } = useEvents();

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">Événements</h1>
        <div className="flex items-center gap-1 bg-[var(--surface)] rounded-[10px] p-1">
          <button
            onClick={() => setView("list")}
            className={`p-1.5 rounded-md transition-colors ${view === "list" ? "bg-[var(--surface-high)] text-[var(--foreground)]" : "text-[var(--muted)]"}`}
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView("map")}
            className={`p-1.5 rounded-md transition-colors ${view === "map" ? "bg-[var(--surface-high)] text-[var(--foreground)]" : "text-[var(--muted)]"}`}
          >
            <Map className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="p-4">
        {view === "map" ? (
          <EventMap events={events} className="h-[calc(100dvh-8rem)]" />
        ) : isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <EventCardSkeleton key={i} />)}
          </div>
        ) : !events?.length ? (
          <EmptyEvents />
        ) : (
          <StaggerList className="space-y-3">
            {events.map((event) => (
              <StaggerItem key={event.id}>
                <EventCard event={event} />
              </StaggerItem>
            ))}
          </StaggerList>
        )}
      </div>

      {/* FAB */}
      <Link href="/events/create">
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

function EmptyEvents() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-16 space-y-3"
    >
      <div className="text-4xl">📅</div>
      <h3 className="font-semibold text-lg">Aucun événement</h3>
      <p className="text-sm text-[var(--muted)]">
        Sois le premier à organiser un événement dans ta ville !
      </p>
    </motion.div>
  );
}
