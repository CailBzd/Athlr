"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, MapPin, Users, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, sportEmoji } from "@/lib/utils/format";
import { useUserEvents } from "@/lib/hooks/useUserContent";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";

interface ProfileEventsProps {
  uid: string;
}

export function ProfileEvents({ uid }: ProfileEventsProps) {
  const { data, isLoading } = useUserEvents(uid);

  if (isLoading) {
    return (
      <div className="mt-4 space-y-3">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
        <div className="text-3xl mb-2">📅</div>
        Aucun événement organisé
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mt-4 space-y-2.5"
    >
      {data.map((event) => {
        const date =
          event.startDate instanceof Date
            ? event.startDate
            : new Date(event.startDate as unknown as string);
        return (
          <motion.div key={event.id} variants={staggerItem}>
            <Link href={`/events/${event.id}`}>
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-[12px] p-3 hover:border-[var(--primary)]/40 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{sportEmoji[event.sport] ?? "🏆"}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Badge
                        variant={event.status === "published" ? "success" : "secondary"}
                        className="text-[10px]"
                      >
                        {event.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium truncate">{event.title}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-[var(--muted)]">
                      <span className="flex items-center gap-0.5">
                        <Calendar className="h-3 w-3" />
                        {formatDate(date, "d MMM")}
                      </span>
                      <span className="flex items-center gap-0.5 truncate">
                        <MapPin className="h-3 w-3" />
                        {event.location?.address ?? "—"}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Users className="h-3 w-3" />
                        {event.currentParticipants ?? 0}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[var(--muted)] shrink-0" />
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
