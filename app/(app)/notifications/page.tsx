"use client";

import { Bell, Heart, Calendar, MessageCircle } from "lucide-react";
import { useNotifications } from "@/lib/hooks/useNotifications";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";
import { Skeleton } from "@/components/ui/skeleton";
import { formatRelativeTime } from "@/lib/utils/format";
import type { NotificationType } from "@/types";

const notifIcon: Record<NotificationType, React.ElementType> = {
  kudos: Heart,
  comment: MessageCircle,
  follow: Bell,
  event_reminder: Calendar,
  event_update: Calendar,
  challenge_invite: Bell,
  credit_earned: Bell,
};

export default function NotificationsPage() {
  const { data: notifications, isLoading } = useNotifications();

  return (
    <div className="max-w-xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>

      <div className="p-4">
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-3">
                <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        ) : !notifications?.length ? (
          <FadeIn className="text-center py-16 space-y-3">
            <div className="text-4xl">🔔</div>
            <h3 className="font-semibold">Aucune notification</h3>
            <p className="text-sm text-[var(--muted)]">Tu es à jour !</p>
          </FadeIn>
        ) : (
          <StaggerList className="space-y-1">
            {notifications.map((notif) => {
              const Icon = notifIcon[notif.type] ?? Bell;
              return (
                <StaggerItem key={notif.id}>
                  <div className={`flex gap-3 p-3 rounded-[12px] transition-colors hover:bg-[var(--surface)] ${!notif.read ? "bg-[var(--primary)]/5" : ""}`}>
                    <div className="h-10 w-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-[var(--primary)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{notif.title}</p>
                      <p className="text-xs text-[var(--muted)] mt-0.5">{notif.body}</p>
                      <p className="text-xs text-[var(--muted)] mt-1">
                        {formatRelativeTime(notif.createdAt)}
                      </p>
                    </div>
                    {!notif.read && (
                      <div className="h-2 w-2 rounded-full bg-[var(--primary)] mt-2 shrink-0" />
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerList>
        )}
      </div>
    </div>
  );
}
