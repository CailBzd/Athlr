"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Club } from "@/types/clubs";

async function fetchClubs(): Promise<Club[]> {
  const res = await fetch("/api/clubs");
  if (!res.ok) throw new Error("Failed to fetch clubs");
  return res.json();
}

async function fetchClub(id: string): Promise<Club> {
  const res = await fetch(`/api/clubs/${id}`);
  if (!res.ok) throw new Error("Club not found");
  return res.json();
}

async function createClub(data: Partial<Club>): Promise<Club> {
  const res = await fetch("/api/clubs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create club");
  return res.json();
}

async function joinClub(clubId: string): Promise<void> {
  const res = await fetch(`/api/clubs/${clubId}/join`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to join club");
}

export function useClubs() {
  return useQuery({ queryKey: ["clubs"], queryFn: fetchClubs, staleTime: 120_000 });
}

export function useClub(id: string) {
  return useQuery({
    queryKey: ["club", id],
    queryFn: () => fetchClub(id),
    enabled: Boolean(id),
  });
}

export function useCreateClub() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createClub,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] }),
  });
}

export function useJoinClub() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: joinClub,
    onSuccess: (_data, clubId) => {
      qc.invalidateQueries({ queryKey: ["club", clubId] });
      qc.invalidateQueries({ queryKey: ["clubs"] });
    },
  });
}
