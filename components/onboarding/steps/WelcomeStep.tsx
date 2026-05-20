"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";

export function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center flex-1 text-center gap-6"
    >
      <motion.div
        variants={staggerItem}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
        className="h-24 w-24 rounded-3xl gradient-brand flex items-center justify-center shadow-glow"
      >
        <Zap className="h-12 w-12 text-white" />
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-2">
        <h1 className="text-3xl font-bold">
          Bienvenue sur{" "}
          <span className="text-[var(--primary)]">Athlr</span>
        </h1>
        <p className="text-[var(--muted-foreground)] text-base leading-relaxed max-w-xs">
          Le réseau social du sport en France. Rejoins des milliers d&apos;athlètes
          près de chez toi.
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs space-y-4">
        {[
          "🏃 Sync tes activités Strava",
          "📅 Rejoins des événements locaux",
          "🏆 Lance des défis entre amis",
        ].map((item) => (
          <div key={item} className="flex items-center gap-3 text-left">
            <span className="text-lg">{item.slice(0, 2)}</span>
            <span className="text-sm text-[var(--muted-foreground)]">{item.slice(3)}</span>
          </div>
        ))}
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs">
        <Button onClick={onNext} className="w-full h-12">
          C&apos;est parti !
        </Button>
        <p className="text-xs text-[var(--muted)] mt-3">
          Come On, Let&apos;s Move Together!
        </p>
      </motion.div>
    </motion.div>
  );
}
