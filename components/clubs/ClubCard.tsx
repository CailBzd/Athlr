"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, MapPin, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { sportEmoji } from "@/lib/utils/format";
import type { Club } from "@/types/clubs";

interface ClubCardProps {
  club: Club;
}

export function ClubCard({ club }: ClubCardProps) {
  return (
    <Link href={`/clubs/${club.id}`}>
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="bg-[var(--card)] border border-[var(--border)] rounded-[14px] overflow-hidden hover:border-[var(--primary)]/40 transition-colors"
      >
        {/* Cover */}
        <div className="h-28 bg-[var(--surface)] relative overflow-hidden">
          {club.coverURL ? (
            <img src={club.coverURL} alt={club.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full gradient-brand opacity-20 flex items-center justify-center">
              <span className="text-4xl">{sportEmoji[club.sport]}</span>
            </div>
          )}
          {club.privacy === "private" && (
            <div className="absolute top-2 right-2 bg-black/50 rounded-full p-1">
              <Lock className="h-3 w-3 text-white" />
            </div>
          )}
        </div>

        {/* Logo + info */}
        <div className="p-4 flex gap-3">
          <div className="h-12 w-12 rounded-[10px] bg-[var(--surface-high)] flex items-center justify-center shrink-0 text-2xl border border-[var(--border)]">
            {club.logoURL ? (
              <img src={club.logoURL} alt="" className="h-full w-full object-cover rounded-[10px]" />
            ) : (
              sportEmoji[club.sport]
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold truncate">{club.name}</h3>
              {club.plan === "pro" && (
                <Badge variant="warning" className="text-[10px] shrink-0">Pro</Badge>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" /> {club.memberCount}
              </span>
              {club.city && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {club.city}
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
