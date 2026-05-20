"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { slideInRight, slideInLeft } from "@/lib/motion/variants";
import { WelcomeStep } from "./steps/WelcomeStep";
import { SportsStep } from "./steps/SportsStep";
import { LevelStep } from "./steps/LevelStep";
import { StravaStep } from "./steps/StravaStep";
import { NotificationsStep } from "./steps/NotificationsStep";
import type { Sport, SportLevel } from "@/types";

export interface OnboardingData {
  sports: { sport: Sport; level: SportLevel }[];
}

const STEPS = ["welcome", "sports", "level", "strava", "notifications"] as const;

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<OnboardingData>({ sports: [] });
  const router = useRouter();

  function goNext() {
    setDirection(1);
    setStep((s) => s + 1);
  }

  function goBack() {
    setDirection(-1);
    setStep((s) => s - 1);
  }

  function finish() {
    router.push("/feed");
  }

  const variants = direction > 0 ? slideInRight : slideInLeft;

  const progressPercent = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--background)]">
      {/* Progress bar */}
      <div className="h-1 bg-[var(--border)] fixed top-0 left-0 right-0 z-50">
        <motion.div
          className="h-full bg-[var(--primary)]"
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
        />
      </div>

      {/* Step counter */}
      <div className="flex justify-between items-center px-6 pt-8 pb-4">
        <button
          onClick={step > 0 ? goBack : undefined}
          className={`text-sm text-[var(--muted)] ${step === 0 ? "invisible" : ""}`}
        >
          Retour
        </button>
        <span className="text-xs text-[var(--muted)]">
          {step + 1} / {STEPS.length}
        </span>
        {step < STEPS.length - 1 && (
          <button onClick={goNext} className="text-sm text-[var(--primary)]">
            Passer
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit={direction > 0 ? "exit" : "hidden"}
            className="absolute inset-0 flex flex-col p-6"
          >
            {step === 0 && <WelcomeStep onNext={goNext} />}
            {step === 1 && (
              <SportsStep
                data={data}
                onChange={(sports) => setData((d) => ({ ...d, sports }))}
                onNext={goNext}
              />
            )}
            {step === 2 && (
              <LevelStep
                data={data}
                onChange={(sports) => setData((d) => ({ ...d, sports }))}
                onNext={goNext}
              />
            )}
            {step === 3 && <StravaStep onNext={goNext} />}
            {step === 4 && <NotificationsStep onFinish={finish} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
