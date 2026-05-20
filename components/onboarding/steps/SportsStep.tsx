"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { sportEmoji } from "@/lib/utils/format";
import type { Sport, SportLevel } from "@/types";
import type { OnboardingData } from "../OnboardingFlow";

const SPORTS: { value: Sport; label: string }[] = [
  { value: "running", label: "Course à pied" },
  { value: "cycling", label: "Cyclisme" },
  { value: "swimming", label: "Natation" },
  { value: "hiking", label: "Randonnée" },
  { value: "triathlon", label: "Triathlon" },
  { value: "crossfit", label: "CrossFit" },
  { value: "yoga", label: "Yoga" },
  { value: "football", label: "Football" },
  { value: "basketball", label: "Basketball" },
  { value: "tennis", label: "Tennis" },
  { value: "climbing", label: "Escalade" },
  { value: "other", label: "Autre" },
];

interface SportsStepProps {
  data: OnboardingData;
  onChange: (sports: OnboardingData["sports"]) => void;
  onNext: () => void;
}

export function SportsStep({ data, onChange, onNext }: SportsStepProps) {
  const selected = data.sports.map((s) => s.sport);

  function toggle(sport: Sport) {
    if (selected.includes(sport)) {
      onChange(data.sports.filter((s) => s.sport !== sport));
    } else if (selected.length < 5) {
      onChange([...data.sports, { sport, level: "intermediate" }]);
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col flex-1 gap-6"
    >
      <motion.div variants={staggerItem}>
        <h2 className="text-2xl font-bold">Tes sports</h2>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          Sélectionne jusqu&apos;à 5 sports pratiqués
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="grid grid-cols-2 gap-2 flex-1">
        {SPORTS.map((sport) => {
          const isSelected = selected.includes(sport.value);
          return (
            <motion.button
              key={sport.value}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggle(sport.value)}
              className={`flex items-center gap-3 p-3 rounded-[12px] border text-left text-sm font-medium transition-colors ${
                isSelected
                  ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--primary)]/50"
              }`}
            >
              <span className="text-xl">{sportEmoji[sport.value]}</span>
              {sport.label}
            </motion.button>
          );
        })}
      </motion.div>

      <Button
        onClick={onNext}
        className="h-12"
        disabled={selected.length === 0}
      >
        Continuer ({selected.length} sport{selected.length > 1 ? "s" : ""})
      </Button>
    </motion.div>
  );
}
