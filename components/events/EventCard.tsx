"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate, sportEmoji } from "@/lib/utils/format";
import type { AthlrEvent } from "@/types";

interface EventCardProps {
  event: AthlrEvent;
}

const difficultyColor = {
  easy: "success",
  moderate: "warning",
  hard: "destructive",
  expert: "destructive",
} as const;

export function EventCard({ event }: EventCardProps) {
  const isFull = event.maxParticipants
    ? event.currentParticipants >= event.maxParticipants
    : false;

  return (
    <Link href={`/events/${event.id}`}>
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="bg-[var(--card)] border border-[var(--border)] rounded-[14px] overflow-hidden hover:border-[var(--primary)]/40 transition-colors"
      >
        {/* Cover */}
        <div className="h-36 bg-[var(--surface)] relative overflow-hidden">
          {event.coverURL ? (
            <img
              src={event.coverURL}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full gradient-brand opacity-30 flex items-center justify-center">
              <span className="text-4xl">{sportEmoji[event.sport]}</span>
            </div>
          )}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={difficultyColor[event.difficultyLevel] ?? "secondary"} className="text-xs">
              {event.difficultyLevel}
            </Badge>
            {isFull && (
              <Badge variant="destructive" className="text-xs">Complet</Badge>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-base line-clamp-1">{event.title}</h3>

          <div className="mt-2 space-y-1.5 text-sm text-[var(--muted-foreground)]">
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
              <span>{formatDate(event.startDate, "d MMM · HH:mm")}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
              <span className="line-clamp-1">{event.location.address}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
                <span>
                  {event.currentParticipants}
                  {event.maxParticipants ? ` / ${event.maxParticipants}` : ""} participants
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-[var(--muted)]" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
