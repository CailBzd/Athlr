"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  formatDistance,
  formatDuration,
  formatRelativeTime,
  activityTypeLabel,
  sportEmoji,
} from "@/lib/utils/format";
import { useUserActivities } from "@/lib/hooks/useUserContent";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";

interface ProfileActivitiesProps {
  uid: string;
}

export function ProfileActivities({ uid }: ProfileActivitiesProps) {
  const { data, isLoading } = useUserActivities(uid);

  if (isLoading) {
    return (
      <div className="mt-4 space-y-3">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
        <div className="text-3xl mb-2">🏃</div>
        Aucune activité enregistrée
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
      {data.map((activity) => {
        const date =
          activity.date instanceof Date ? activity.date : new Date(activity.date as unknown as string);
        return (
          <motion.div
            key={activity.id}
            variants={staggerItem}
            className="bg-[var(--card)] border border-[var(--border)] rounded-[12px] p-3"
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">{sportEmoji[activity.type?.toLowerCase()] ?? "🏆"}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <Badge variant="secondary" className="text-[10px]">
                    {activityTypeLabel[activity.type] ?? activity.type}
                  </Badge>
                  <span className="text-xs text-[var(--muted)]">
                    {formatRelativeTime(date)}
                  </span>
                </div>
                <p className="text-sm font-medium truncate">{activity.name}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-[var(--muted)]">
                  {activity.distance !== undefined && activity.distance > 0 && (
                    <span className="flex items-center gap-0.5">
                      <MapPin className="h-3 w-3" />
                      {formatDistance(activity.distance)}
                    </span>
                  )}
                  {activity.duration !== undefined && activity.duration > 0 && (
                    <span className="flex items-center gap-0.5">
                      <Clock className="h-3 w-3" />
                      {formatDuration(activity.duration)}
                    </span>
                  )}
                  {activity.elevation !== undefined && activity.elevation > 0 && (
                    <span className="flex items-center gap-0.5">
                      <TrendingUp className="h-3 w-3" />+{Math.round(activity.elevation)} m
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
