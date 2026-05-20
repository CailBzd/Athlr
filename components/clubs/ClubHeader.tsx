"use client";

import { motion } from "framer-motion";
import { Users, MapPin, Lock, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { sportEmoji } from "@/lib/utils/format";
import { useJoinClub } from "@/lib/hooks/useClubs";
import { toast } from "sonner";
import type { Club } from "@/types/clubs";

interface ClubHeaderProps {
  club: Club;
  isMember?: boolean;
  isOwner?: boolean;
}

export function ClubHeader({ club, isMember, isOwner }: ClubHeaderProps) {
  const { mutateAsync: joinClub, isPending } = useJoinClub();

  async function handleJoin() {
    try {
      await joinClub(club.id);
      toast.success(`Tu as rejoint ${club.name} !`);
    } catch {
      toast.error("Erreur lors de l'inscription");
    }
  }

  return (
    <div className="bg-[var(--surface)] border-b border-[var(--border)]">
      {/* Cover */}
      <div className="h-32 bg-[var(--surface)] relative overflow-hidden">
        {club.coverURL ? (
          <img src={club.coverURL} alt={club.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full gradient-brand opacity-20" />
        )}
      </div>

      <div className="px-4 pb-4 -mt-8">
        <div className="flex items-end justify-between mb-3">
          <div className="h-16 w-16 rounded-[14px] bg-[var(--surface-high)] border-2 border-[var(--surface)] flex items-center justify-center text-3xl">
            {club.logoURL ? (
              <img src={club.logoURL} alt="" className="h-full w-full object-cover rounded-[14px]" />
            ) : (
              sportEmoji[club.sport]
            )}
          </div>
          {!isMember && !isOwner && (
            <Button onClick={handleJoin} disabled={isPending} size="sm">
              {isPending ? "..." : club.privacy === "private" ? "Demander à rejoindre" : "Rejoindre"}
            </Button>
          )}
          {isMember && (
            <Badge variant="success" className="flex items-center gap-1">
              <CheckCircle className="h-3 w-3" /> Membre
            </Badge>
          )}
        </div>

        <div className="space-y-1 mb-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">{club.name}</h1>
            {club.plan === "pro" && <Badge variant="warning">Club Pro</Badge>}
            {club.privacy === "private" && <Lock className="h-4 w-4 text-[var(--muted)]" />}
          </div>
          {club.city && (
            <div className="flex items-center gap-1 text-xs text-[var(--muted)]">
              <MapPin className="h-3 w-3" /> {club.city}
            </div>
          )}
          {club.description && (
            <p className="text-sm text-[var(--muted-foreground)] mt-2">{club.description}</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { value: club.memberCount, label: "membres" },
            { value: club.stats.totalEvents, label: "événements" },
            { value: Math.round(club.stats.totalDistance / 1000), label: "km totaux" },
          ].map(({ value, label }) => (
            <div key={label} className="bg-[var(--surface-high)] rounded-[10px] p-2.5">
              <NumberTicker value={value} className="text-lg font-bold block" />
              <p className="text-xs text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
