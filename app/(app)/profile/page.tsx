"use client";

import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileActivities } from "@/components/profile/ProfileActivities";
import { ProfileEvents } from "@/components/profile/ProfileEvents";
import { ProfileStats } from "@/components/profile/ProfileStats";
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
            <ProfileActivities uid={user.uid} />
          </TabsContent>

          <TabsContent value="events">
            <ProfileEvents uid={user.uid} />
          </TabsContent>

          <TabsContent value="stats">
            <ProfileStats uid={user.uid} />
          </TabsContent>
        </Tabs>
      </div>
    </FadeIn>
  );
}
