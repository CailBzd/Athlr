"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { requestNotificationPermission } from "@/lib/firebase/messaging";
import { useAppStore } from "@/lib/stores/appStore";
import type { AppNotification } from "@/types";

async function fetchNotifications(): Promise<AppNotification[]> {
  const res = await fetch("/api/notifications");
  if (!res.ok) throw new Error("Failed to fetch notifications");
  return res.json();
}

async function saveFcmToken(token: string): Promise<void> {
  await fetch("/api/notifications/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    staleTime: 30_000,
  });
}

export function usePushSetup() {
  const { fcmToken, setFcmToken } = useAppStore();

  useEffect(() => {
    if (fcmToken) return;
    requestNotificationPermission().then((token) => {
      if (token) {
        setFcmToken(token);
        saveFcmToken(token).catch(console.error);
      }
    });
  }, [fcmToken, setFcmToken]);
}
