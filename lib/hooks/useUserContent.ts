"use client";

import { useQuery } from "@tanstack/react-query";
import { getIdToken } from "@/lib/firebase/auth";
import type { Activity, AthlrEvent } from "@/types";

async function authedFetch(path: string) {
  const token = await getIdToken().catch(() => null);
  const res = await fetch(path, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error(`Failed ${path}`);
  return res.json();
}

export function useUserActivities(uid: string | undefined, enabled = true) {
  return useQuery({
    queryKey: ["user-activities", uid],
    queryFn: async (): Promise<Activity[]> => {
      const data = await authedFetch(`/api/users/${uid}/activities`);
      return data.items ?? [];
    },
    enabled: Boolean(uid) && enabled,
    staleTime: 60_000,
  });
}

export function useUserEvents(uid: string | undefined, enabled = true) {
  return useQuery({
    queryKey: ["user-events", uid],
    queryFn: async (): Promise<AthlrEvent[]> => {
      const data = await authedFetch(`/api/users/${uid}/events`);
      return data.items ?? [];
    },
    enabled: Boolean(uid) && enabled,
    staleTime: 60_000,
  });
}

export interface UserStats {
  weekly: Array<{
    date: string;
    distance: number;
    duration: number;
    elevation: number;
    activities: number;
  }>;
  byType: Record<string, number>;
  totals: {
    distance: number;
    duration: number;
    elevation: number;
    activities: number;
  };
}

export function useUserStats(uid: string | undefined, enabled = true) {
  return useQuery({
    queryKey: ["user-stats", uid],
    queryFn: async (): Promise<UserStats> => authedFetch(`/api/users/${uid}/stats`),
    enabled: Boolean(uid) && enabled,
    staleTime: 5 * 60_000,
  });
}
