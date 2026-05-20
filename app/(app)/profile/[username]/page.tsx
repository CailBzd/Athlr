"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ActivityCard } from "@/components/feed/ActivityCard";
import { ActivityCardSkeleton } from "@/components/ui/skeleton";
import { fadeIn, staggerContainer, staggerItem } from "@/lib/motion/variants";
import type { User } from "@/types";

export default function PublicProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/profile/${username}`)
      .then((res) => {
        if (!res.ok) { setNotFound(true); return null; }
        return res.json();
      })
      .then((data) => {
        if (data) setProfile(data);
      })
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background)] pb-24">
        <div className="h-48 bg-[var(--surface)] animate-pulse" />
        <div className="px-4 pt-16 space-y-4">
          {[1, 2, 3].map((i) => <ActivityCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (notFound || !profile) {
    return (
      <motion.div variants={fadeIn} initial="hidden" animate="visible" className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-2">
          <p className="text-4xl">👤</p>
          <h2 className="text-lg font-semibold">Profil introuvable</h2>
          <p className="text-sm text-[var(--muted)]">@{username} n&apos;existe pas ou a un profil privé.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] pb-24">
      <ProfileHeader user={profile} />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="px-4 pt-4 space-y-3 max-w-2xl mx-auto"
      >
        <motion.h2 variants={staggerItem} className="text-sm font-semibold text-[var(--muted)]">
          ACTIVITÉS RÉCENTES
        </motion.h2>
        <motion.p variants={staggerItem} className="text-sm text-[var(--muted)] text-center py-8">
          Aucune activité publique pour l&apos;instant.
        </motion.p>
      </motion.div>
    </div>
  );
}
