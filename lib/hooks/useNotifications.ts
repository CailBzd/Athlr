"use client";

import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { requestNotificationPermission } from "@/lib/firebase/messaging";
import { getIdToken } from "@/lib/firebase/auth";
import { useAppStore } from "@/lib/stores/appStore";
import type { AppNotification } from "@/types";

async function authedFetch(path: string, init?: RequestInit) {
  const token = await getIdToken().catch(() => null);
  return fetch(path, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      "Content-Type": "application/json",
    },
  });
}

async function fetchNotifications(): Promise<AppNotification[]> {
  const res = await authedFetch("/api/notifications");
  if (!res.ok) throw new Error("Failed to fetch notifications");
  return res.json();
}

async function saveFcmToken(token: string): Promise<void> {
  await authedFetch("/api/notifications/subscribe", {
    method: "POST",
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

export function useMarkNotificationRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await authedFetch(`/api/notifications/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ read: true }),
      });
      if (!res.ok) throw new Error("Failed to mark as read");
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useMarkAllNotificationsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await authedFetch("/api/notifications", {
        method: "POST",
        body: JSON.stringify({ action: "mark-all-read" }),
      });
      if (!res.ok) throw new Error("Failed to mark all as read");
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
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
