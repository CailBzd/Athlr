"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Share2, MapPin, Clock, Zap, TrendingUp } from "lucide-react";
import { GestureCard } from "@/components/motion/GestureCard";
import { KudosButton } from "./KudosButton";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatDistance, formatDuration, formatRelativeTime, activityTypeLabel } from "@/lib/utils/format";
import type { Activity, FeedItem } from "@/types";

interface ActivityCardProps {
  item: FeedItem;
  currentUserId?: string;
  onKudos?: (activityId: string) => void;
}

export function ActivityCard({ item, currentUserId, onKudos }: ActivityCardProps) {
  const [showComments, setShowComments] = useState(false);
  const activity = item.activity!;
  const isLiked = activity.kudos.includes(currentUserId ?? "");
  const label = activityTypeLabel[activity.type] ?? activity.type;

  async function handleShare() {
    if (navigator.share) {
      await navigator.share({
        title: activity.name,
        text: `${item.userDisplayName} a terminé : ${activity.name}`,
        url: `${process.env.NEXT_PUBLIC_APP_URL}/activities/${activity.id}`,
      });
    }
  }

  return (
    <GestureCard
      onSwipeRight={() => !isLiked && onKudos?.(activity.id)}
      rightLabel="Kudos ❤️"
      leftLabel="Fermer"
      className="rounded-[14px]"
    >
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[14px] overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 p-4">
          <UserAvatar
            src={item.userPhotoURL}
            name={item.userDisplayName}
            className="h-10 w-10"
          />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{item.userDisplayName}</p>
            <p className="text-xs text-[var(--muted)]">
              {formatRelativeTime(item.createdAt)}
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {label}
          </Badge>
        </div>

        {/* Activity name */}
        <div className="px-4 pb-3">
          <h3 className="font-semibold">{activity.name}</h3>
        </div>

        {/* Stats */}
        <div className="px-4 pb-3 flex gap-4 text-sm">
          {activity.distance && (
            <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span className="font-medium">{formatDistance(activity.distance)}</span>
            </div>
          )}
          {activity.duration && (
            <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
              <Clock className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span className="font-medium">{formatDuration(activity.duration)}</span>
            </div>
          )}
          {activity.elevation && (
            <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
              <TrendingUp className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span className="font-medium">+{Math.round(activity.elevation)}m</span>
            </div>
          )}
        </div>

        {/* Map placeholder */}
        {activity.polyline && (
          <div className="mx-4 mb-3 h-28 rounded-lg bg-[var(--surface)] flex items-center justify-center overflow-hidden">
            <div className="text-[var(--muted)] text-xs flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Tracé GPS
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 px-4 py-3 border-t border-[var(--border)]">
          <KudosButton
            count={activity.kudos.length}
            isLiked={isLiked}
            onToggle={() => onKudos?.(activity.id)}
          />
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{activity.comments.length}</span>
          </button>
          <button
            onClick={handleShare}
            className="ml-auto text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </GestureCard>
  );
}
