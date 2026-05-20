"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { sportEmoji } from "@/lib/utils/format";
import type { SportLevel } from "@/types";
import type { OnboardingData } from "../OnboardingFlow";

const LEVELS: { value: SportLevel; label: string; description: string }[] = [
  { value: "beginner", label: "Débutant", description: "Je découvre" },
  { value: "intermediate", label: "Intermédiaire", description: "Je pratique régulièrement" },
  { value: "advanced", label: "Avancé", description: "Je compétitionne" },
  { value: "elite", label: "Élite", description: "Niveau professionnel" },
];

interface LevelStepProps {
  data: OnboardingData;
  onChange: (sports: OnboardingData["sports"]) => void;
  onNext: () => void;
}

export function LevelStep({ data, onChange, onNext }: LevelStepProps) {
  function setLevel(sportIndex: number, level: SportLevel) {
    const updated = [...data.sports];
    updated[sportIndex] = { ...updated[sportIndex], level };
    onChange(updated);
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col flex-1 gap-6"
    >
      <motion.div variants={staggerItem}>
        <h2 className="text-2xl font-bold">Ton niveau</h2>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          Pour chaque sport sélectionné
        </p>
      </motion.div>

      <div className="flex-1 space-y-5 overflow-y-auto">
        {data.sports.map((sportEntry, index) => (
          <motion.div key={sportEntry.sport} variants={staggerItem} className="space-y-2">
            <div className="flex items-center gap-2 font-medium">
              <span>{sportEmoji[sportEntry.sport]}</span>
              <span className="capitalize">{sportEntry.sport}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {LEVELS.map((level) => (
                <motion.button
                  key={level.value}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setLevel(index, level.value)}
                  className={`p-3 rounded-[10px] border text-left transition-colors ${
                    sportEntry.level === level.value
                      ? "border-[var(--primary)] bg-[var(--primary)]/10"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]/50"
                  }`}
                >
                  <p className={`text-sm font-medium ${sportEntry.level === level.value ? "text-[var(--primary)]" : ""}`}>
                    {level.label}
                  </p>
                  <p className="text-xs text-[var(--muted)]">{level.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <Button onClick={onNext} className="h-12">
        Continuer
      </Button>
    </motion.div>
  );
}
