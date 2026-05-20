"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Challenge, LeaderboardEntry } from "@/types/challenges";

async function fetchChallenges(): Promise<Challenge[]> {
  const res = await fetch("/api/challenges");
  if (!res.ok) throw new Error("Failed to fetch challenges");
  return res.json();
}

async function fetchChallenge(id: string): Promise<Challenge> {
  const res = await fetch(`/api/challenges/${id}`);
  if (!res.ok) throw new Error("Challenge not found");
  return res.json();
}

async function fetchLeaderboard(challengeId: string): Promise<LeaderboardEntry[]> {
  const res = await fetch(`/api/challenges/${challengeId}/leaderboard`);
  if (!res.ok) throw new Error("Failed to fetch leaderboard");
  return res.json();
}

async function joinChallenge(challengeId: string): Promise<void> {
  const res = await fetch(`/api/challenges/${challengeId}/join`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to join challenge");
}

export function useChallenges() {
  return useQuery({ queryKey: ["challenges"], queryFn: fetchChallenges, staleTime: 60_000 });
}

export function useChallenge(id: string) {
  return useQuery({
    queryKey: ["challenge", id],
    queryFn: () => fetchChallenge(id),
    enabled: Boolean(id),
  });
}

export function useLeaderboard(challengeId: string) {
  return useQuery({
    queryKey: ["leaderboard", challengeId],
    queryFn: () => fetchLeaderboard(challengeId),
    enabled: Boolean(challengeId),
    staleTime: 30_000,
  });
}

export function useJoinChallenge() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: joinChallenge,
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: ["challenge", id] });
      qc.invalidateQueries({ queryKey: ["challenges"] });
    },
  });
}
