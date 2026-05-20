"use client";

import { useQuery } from "@tanstack/react-query";
import type { CreditTransaction } from "@/types/credits";

async function fetchCreditHistory(): Promise<CreditTransaction[]> {
  const res = await fetch("/api/credits/history");
  if (!res.ok) throw new Error("Failed to fetch credits");
  return res.json();
}

export function useCreditHistory() {
  return useQuery({
    queryKey: ["credits", "history"],
    queryFn: fetchCreditHistory,
    staleTime: 60_000,
  });
}
