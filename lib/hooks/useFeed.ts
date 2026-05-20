"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useAppStore } from "@/lib/stores/appStore";
import type { FeedItem } from "@/types";

async function fetchFeed({
  filter,
  cursor,
}: {
  filter: string;
  cursor?: string;
}): Promise<{ items: FeedItem[]; nextCursor?: string }> {
  const params = new URLSearchParams({ filter, ...(cursor ? { cursor } : {}) });
  const res = await fetch(`/api/feed?${params}`);
  if (!res.ok) throw new Error("Failed to fetch feed");
  return res.json();
}

export function useFeed() {
  const filter = useAppStore((s) => s.feedFilter);

  return useInfiniteQuery({
    queryKey: ["feed", filter],
    queryFn: ({ pageParam }) => fetchFeed({ filter, cursor: pageParam as string | undefined }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.nextCursor,
    staleTime: 30_000,
  });
}
