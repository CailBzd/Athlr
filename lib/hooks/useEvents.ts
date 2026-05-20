"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { AthlrEvent } from "@/types";

async function fetchEvents(): Promise<AthlrEvent[]> {
  const res = await fetch("/api/events");
  if (!res.ok) throw new Error("Failed to fetch events");
  return res.json();
}

async function fetchEvent(id: string): Promise<AthlrEvent> {
  const res = await fetch(`/api/events/${id}`);
  if (!res.ok) throw new Error("Failed to fetch event");
  return res.json();
}

async function createEvent(data: Partial<AthlrEvent>): Promise<AthlrEvent> {
  const res = await fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create event");
  return res.json();
}

async function joinEvent(eventId: string): Promise<void> {
  const res = await fetch(`/api/events/${eventId}/join`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to join event");
}

export function useEvents() {
  return useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
    staleTime: 60_000,
  });
}

export function useEvent(id: string) {
  return useQuery({
    queryKey: ["event", id],
    queryFn: () => fetchEvent(id),
    enabled: Boolean(id),
  });
}

export function useCreateEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createEvent,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] }),
  });
}

export function useJoinEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: joinEvent,
    onSuccess: (_data, eventId) => {
      qc.invalidateQueries({ queryKey: ["event", eventId] });
      qc.invalidateQueries({ queryKey: ["events"] });
    },
  });
}
