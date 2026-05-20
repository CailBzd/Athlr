"use client";

import { use } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ClubHeader } from "@/components/clubs/ClubHeader";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useClub } from "@/lib/hooks/useClubs";
import { FadeIn } from "@/components/motion/FadeIn";

interface Props { params: Promise<{ id: string }> }

export default function ClubDetailPage({ params }: Props) {
  const { id } = use(params);
  const { data: club, isLoading } = useClub(id);

  if (isLoading) {
    return (
      <div className="max-w-xl mx-auto p-4 space-y-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!club) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <p className="text-[var(--muted)]">Club introuvable</p>
        <Link href="/clubs" className="text-[var(--primary)] text-sm mt-2 block">Voir tous les clubs</Link>
      </div>
    );
  }

  return (
    <FadeIn className="max-w-xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3 flex items-center gap-3">
        <Link href="/clubs">
          <div className="p-1.5 rounded-full hover:bg-[var(--surface)]"><ArrowLeft className="h-5 w-5" /></div>
        </Link>
        <h1 className="text-base font-semibold line-clamp-1 flex-1">{club.name}</h1>
      </div>

      <ClubHeader club={club} />

      <div className="p-4">
        <Tabs defaultValue="events">
          <TabsList className="w-full">
            <TabsTrigger value="events" className="flex-1">Événements</TabsTrigger>
            <TabsTrigger value="members" className="flex-1">Membres</TabsTrigger>
            <TabsTrigger value="stats" className="flex-1">Stats</TabsTrigger>
          </TabsList>
          <TabsContent value="events">
            <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
              <div className="text-3xl mb-2">📅</div>
              Aucun événement prévu
            </div>
          </TabsContent>
          <TabsContent value="members">
            <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
              <div className="text-3xl mb-2">👥</div>
              {club.memberCount} membre{club.memberCount > 1 ? "s" : ""}
            </div>
          </TabsContent>
          <TabsContent value="stats">
            <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
              <div className="text-3xl mb-2">📊</div>
              Stats du club
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </FadeIn>
  );
}
