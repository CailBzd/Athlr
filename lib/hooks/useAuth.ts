"use client";

import { useEffect } from "react";
import { onAuthChange } from "@/lib/firebase/auth";
import { useAuthStore } from "@/lib/stores/authStore";
import { getDocument } from "@/lib/firebase/firestore";
import type { User } from "@/types";

export function useAuthInit() {
  const { setUser, setInitialized } = useAuthStore();

  useEffect(() => {
    // Dev bypass — no Firebase credentials configured
    import("@/lib/firebase/mock").then(({ IS_DEV_MOCK, MOCK_USER }) => {
      if (IS_DEV_MOCK) {
        console.info("[Athlr] 🛠️ Dev mock auth active — no Firebase credentials");
        setUser(MOCK_USER);
        setInitialized();
        return;
      }

      const unsubscribe = onAuthChange(async (firebaseUser) => {
        if (firebaseUser) {
          try {
            const userData = await getDocument<User>(`users/${firebaseUser.uid}`);
            // Merge Firestore doc over defaults; Firebase Auth fields always win
            const userDefaults: Partial<User> = {
              plan: "free",
              profile: { firstName: "", lastName: "", username: "", sports: [] },
              stats: { totalActivities: 0, totalDistance: 0, totalElevation: 0, totalDuration: 0 },
              credits: { balance: 0, totalEarned: 0, totalSpent: 0 },
              settings: { privacy: "public", notifications: { push: true, email: true, kudos: true, comments: true, events: true, challenges: true }, theme: "dark", reducedMotion: false },
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            setUser(userData ? {
              ...userDefaults,
              ...userData,
              uid: firebaseUser.uid,
              email: firebaseUser.email ?? "",
              emailVerified: firebaseUser.emailVerified,
            } : null);
          } catch {
            setUser(null);
          }
        } else {
          setUser(null);
        }
        setInitialized();
      });

      return unsubscribe;
    });
  }, [setUser, setInitialized]);
}

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);
  const initialized = useAuthStore((s) => s.initialized);
  return { user, loading, initialized };
}

export function useCurrentUser() {
  return useAuthStore((s) => s.user);
}

export function useIsAuthenticated() {
  return useAuthStore((s) => s.initialized && s.user !== null);
}
