"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { getStravaAuthUrl } from "@/lib/strava/client";

export function StravaStep({ onNext }: { onNext: () => void }) {
  function connectStrava() {
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/strava-callback`;
    window.location.href = getStravaAuthUrl(redirectUri);
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col flex-1 items-center justify-center gap-6 text-center"
    >
      <motion.div
        variants={staggerItem}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
        className="h-20 w-20 rounded-2xl bg-[#FC4C02] flex items-center justify-center"
      >
        <svg viewBox="0 0 24 24" className="h-10 w-10 fill-white">
          <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
        </svg>
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-2">
        <h2 className="text-2xl font-bold">Connecte Strava</h2>
        <p className="text-[var(--muted-foreground)] text-sm leading-relaxed max-w-xs">
          Synchronise automatiquement toutes tes activités. En 30 secondes, ton historique
          complet est dans Athlr.
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs space-y-3">
        {[
          "✅ Tes 30 dernières activités importées",
          "✅ Sync automatique des nouvelles sorties",
          "✅ Kudos synchronisés",
        ].map((item) => (
          <div key={item} className="text-sm text-[var(--muted-foreground)] text-left">
            {item}
          </div>
        ))}
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs space-y-3">
        <Button
          onClick={connectStrava}
          className="w-full h-12 bg-[#FC4C02] hover:bg-[#e04300] shadow-none"
        >
          Connecter Strava
        </Button>
        <Button variant="ghost" onClick={onNext} className="w-full h-12 text-[var(--muted)]">
          Plus tard
        </Button>
      </motion.div>
    </motion.div>
  );
}
