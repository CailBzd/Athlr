"use client";

import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ActivityCardSkeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/lib/hooks/useAuth";
import { FadeIn } from "@/components/motion/FadeIn";

export default function ProfilePage() {
  const user = useCurrentUser();

  if (!user) {
    return (
      <div className="space-y-4 p-4">
        <ActivityCardSkeleton />
      </div>
    );
  }

  return (
    <FadeIn className="max-w-xl mx-auto">
      <ProfileHeader user={user} isCurrentUser />

      <div className="p-4">
        <Tabs defaultValue="activities">
          <TabsList className="w-full">
            <TabsTrigger value="activities" className="flex-1">Activités</TabsTrigger>
            <TabsTrigger value="events" className="flex-1">Événements</TabsTrigger>
            <TabsTrigger value="stats" className="flex-1">Stats</TabsTrigger>
          </TabsList>

          <TabsContent value="activities">
            <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
              <div className="text-3xl mb-2">🏃</div>
              Tes activités apparaîtront ici
            </div>
          </TabsContent>

          <TabsContent value="events">
            <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
              <div className="text-3xl mb-2">📅</div>
              Tes événements apparaîtront ici
            </div>
          </TabsContent>

          <TabsContent value="stats">
            <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
              <div className="text-3xl mb-2">📊</div>
              Tes statistiques complètes (Phase 2)
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </FadeIn>
  );
}
