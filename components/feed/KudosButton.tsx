"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface KudosButtonProps {
  count: number;
  isLiked: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export function KudosButton({ count, isLiked, onToggle, disabled }: KudosButtonProps) {
  const [particles, setParticles] = useState(false);

  function handleClick() {
    if (disabled || isLiked) return;
    setParticles(true);
    onToggle();
    setTimeout(() => setParticles(false), 600);
  }

  return (
    <div className="relative">
      <motion.button
        onClick={handleClick}
        disabled={disabled}
        whileTap={!isLiked ? { scale: 1.3, rotate: 15 } : undefined}
        transition={{ type: "spring", stiffness: 600, damping: 20 }}
        className="flex items-center gap-1.5 text-sm disabled:opacity-50"
      >
        <Heart
          className={`h-5 w-5 transition-colors ${
            isLiked ? "fill-[var(--primary)] text-[var(--primary)]" : "text-[var(--muted)]"
          }`}
        />
        <span className={isLiked ? "text-[var(--primary)]" : "text-[var(--muted)]"}>
          {count}
        </span>
      </motion.button>

      {/* Particles */}
      <AnimatePresence>
        {particles &&
          Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 6) * 360;
            const distance = 24;
            const x = Math.cos((angle * Math.PI) / 180) * distance;
            const y = Math.sin((angle * Math.PI) / 180) * distance;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{ opacity: 0, x, y, scale: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: i * 0.02 }}
                className="absolute top-2 left-2 h-2 w-2 rounded-full bg-[var(--primary)] pointer-events-none"
              />
            );
          })}
      </AnimatePresence>
    </div>
  );
}
