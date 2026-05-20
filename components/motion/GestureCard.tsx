"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform, useAnimation } from "framer-motion";
import { swipeConfig } from "@/lib/motion/gestures";

interface GestureCardProps {
  children: React.ReactNode;
  onSwipeRight?: () => void;
  onSwipeLeft?: () => void;
  rightLabel?: string;
  leftLabel?: string;
  className?: string;
  disabled?: boolean;
}

export function GestureCard({
  children,
  onSwipeRight,
  onSwipeLeft,
  rightLabel = "Kudos",
  leftLabel = "Ignorer",
  className,
  disabled,
}: GestureCardProps) {
  const x = useMotionValue(0);
  const controls = useAnimation();
  const constraintsRef = useRef(null);

  const rightOpacity = useTransform(x, [0, swipeConfig.threshold], [0, 1]);
  const leftOpacity = useTransform(x, [-swipeConfig.threshold, 0], [1, 0]);
  const background = useTransform(
    x,
    [-swipeConfig.threshold, 0, swipeConfig.threshold],
    ["rgba(239,68,68,0.15)", "transparent", "rgba(16,185,129,0.15)"]
  );

  async function handleDragEnd(_: unknown, info: { offset: { x: number }; velocity: { x: number } }) {
    if (disabled) return;

    const { offset, velocity } = info;
    if (offset.x > swipeConfig.threshold || velocity.x > swipeConfig.velocity) {
      await controls.start({ x: 200, opacity: 0, transition: { duration: 0.2 } });
      onSwipeRight?.();
      controls.set({ x: 0, opacity: 1 });
    } else if (offset.x < -swipeConfig.threshold || velocity.x < -swipeConfig.velocity) {
      await controls.start({ x: -200, opacity: 0, transition: { duration: 0.2 } });
      onSwipeLeft?.();
      controls.set({ x: 0, opacity: 1 });
    } else {
      controls.start({ x: 0, transition: { type: "spring", stiffness: 500, damping: 30 } });
    }
  }

  return (
    <div ref={constraintsRef} className={`relative overflow-hidden ${className ?? ""}`}>
      {/* Action indicators */}
      <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none">
        <motion.div
          style={{ opacity: leftOpacity }}
          className="text-sm font-semibold text-[var(--destructive)]"
        >
          {leftLabel}
        </motion.div>
        <motion.div
          style={{ opacity: rightOpacity }}
          className="text-sm font-semibold text-[var(--success)]"
        >
          {rightLabel}
        </motion.div>
      </div>

      <motion.div
        drag={disabled ? false : "x"}
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        animate={controls}
        style={{ x, background }}
        className="cursor-grab active:cursor-grabbing touch-pan-y"
      >
        {children}
      </motion.div>
    </div>
  );
}
