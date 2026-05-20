"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { signInWithGoogle, signInWithApple } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/button";
import { getStravaAuthUrl } from "@/lib/strava/client";

interface SocialAuthButtonsProps {
  mode?: "signin" | "signup";
}

export function SocialAuthButtons({ mode = "signin" }: SocialAuthButtonsProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  async function handleGoogle() {
    setLoading("google");
    try {
      await signInWithGoogle();
      router.push("/onboarding");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(null);
    }
  }

  async function handleApple() {
    setLoading("apple");
    try {
      await signInWithApple();
      router.push("/onboarding");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(null);
    }
  }

  function handleStrava() {
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/strava-callback`;
    window.location.href = getStravaAuthUrl(redirectUri);
  }

  const label = mode === "signin" ? "Continuer" : "S'inscrire";

  return (
    <div className="space-y-3">
      {/* Strava */}
      <motion.div whileTap={{ scale: 0.98 }}>
        <Button
          variant="outline"
          className="w-full gap-3 h-12 border-[#FC4C02] hover:bg-[#FC4C02]/10"
          onClick={handleStrava}
          disabled={Boolean(loading)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#FC4C02]">
            <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
          </svg>
          {label} avec Strava
        </Button>
      </motion.div>

      {/* Google */}
      <motion.div whileTap={{ scale: 0.98 }}>
        <Button
          variant="outline"
          className="w-full gap-3 h-12"
          onClick={handleGoogle}
          disabled={Boolean(loading)}
        >
          {loading === "google" ? (
            <div className="h-4 w-4 border-2 border-[var(--muted)] border-t-[var(--primary)] rounded-full animate-spin" />
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          )}
          {label} avec Google
        </Button>
      </motion.div>

      {/* Apple */}
      <motion.div whileTap={{ scale: 0.98 }}>
        <Button
          variant="outline"
          className="w-full gap-3 h-12"
          onClick={handleApple}
          disabled={Boolean(loading)}
        >
          {loading === "apple" ? (
            <div className="h-4 w-4 border-2 border-[var(--muted)] border-t-[var(--primary)] rounded-full animate-spin" />
          ) : (
            <svg viewBox="0 0 814 1000" className="h-5 w-5 fill-current">
              <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.3-165.9-128.5C67 379.8 42 285 42 196.3c0-155.7 100.7-238.4 199.7-238.4 66.3 0 121.3 43.8 162.2 43.8 39.5 0 101.2-45.9 171.6-45.9 27.4 0 108.2 2.6 164.1 99.4z" />
            </svg>
          )}
          {label} avec Apple
        </Button>
      </motion.div>
    </div>
  );
}
