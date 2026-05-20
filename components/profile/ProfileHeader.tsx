"use client";

import { motion } from "framer-motion";
import { MapPin, Zap } from "lucide-react";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { formatDistance } from "@/lib/utils/format";
import type { User } from "@/types";

interface ProfileHeaderProps {
  user: User;
  isCurrentUser?: boolean;
}

export function ProfileHeader({ user, isCurrentUser }: ProfileHeaderProps) {
  const planBadge = user.plan
    ? ({
        premium: { label: "Premium", variant: "warning" as const },
        club_pro: { label: "Club Pro", variant: "default" as const },
        free: null,
      }[user.plan] ?? null)
    : null;

  return (
    <div className="bg-[var(--surface)] border-b border-[var(--border)]">
      {/* Cover gradient */}
      <div className="h-28 gradient-brand opacity-20" />

      <div className="px-4 pb-4 -mt-12">
        <div className="flex items-end justify-between mb-3">
          <div className="relative">
            <UserAvatar
              src={user.profile.photoURL}
              name={`${user.profile.firstName} ${user.profile.lastName}`}
              className="h-20 w-20 border-4 border-[var(--surface)]"
            />
            {planBadge && (
              <div className="absolute -bottom-1 -right-1">
                <Badge variant={planBadge.variant} className="text-[10px] px-1.5 py-0.5">
                  {planBadge.label}
                </Badge>
              </div>
            )}
          </div>
          {isCurrentUser && (
            <button className="px-4 py-1.5 rounded-[10px] border border-[var(--border)] text-sm font-medium hover:bg-[var(--surface-high)] transition-colors">
              Modifier
            </button>
          )}
        </div>

        <div className="space-y-1 mb-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">
              {user.profile?.firstName ?? ""} {user.profile?.lastName ?? ""}
            </h1>
          </div>
          {user.profile?.username && (
            <p className="text-sm text-[var(--muted)]">@{user.profile.username}</p>
          )}
          {user.profile?.city && (
            <div className="flex items-center gap-1 text-xs text-[var(--muted)]">
              <MapPin className="h-3 w-3" />
              {user.profile.city}
            </div>
          )}
          {user.profile?.bio && (
            <p className="text-sm text-[var(--muted-foreground)] mt-2">{user.profile.bio}</p>
          )}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <StatCell value={user.stats?.totalActivities ?? 0} label="activités" />
          <StatCell value={Math.round((user.stats?.totalDistance ?? 0) / 1000)} label="km" />
          <StatCell value={Math.round(user.stats?.totalElevation ?? 0)} label="D+" />
        </div>
      </div>
    </div>
  );
}

function StatCell({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[var(--surface-high)] rounded-[10px] p-2.5"
    >
      <NumberTicker
        value={value}
        className="text-lg font-bold text-[var(--foreground)] block"
      />
      <p className="text-xs text-[var(--muted)]">{label}</p>
    </motion.div>
  );
}
