"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Trophy, Calendar, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getIdToken } from "@/lib/firebase/auth";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/cn";

const schema = z.object({
  title: z.string().min(3, "3 caractères minimum").max(100),
  description: z.string().min(10, "10 caractères minimum").max(500),
  sport: z.string().min(1, "Choisis un sport"),
  type: z.enum(["distance", "elevation", "duration", "activities"]),
  goal: z.number({ invalid_type_error: "Objectif requis" }).positive("L'objectif doit être positif"),
  startDate: z.string().min(1, "Date de début requise"),
  endDate: z.string().min(1, "Date de fin requise"),
});

type FormData = z.infer<typeof schema>;

const SPORTS = [
  { value: "running", label: "Course à pied" },
  { value: "cycling", label: "Vélo" },
  { value: "swimming", label: "Natation" },
  { value: "trail", label: "Trail" },
  { value: "hiking", label: "Randonnée" },
  { value: "all", label: "Tous sports" },
];

const CHALLENGE_TYPES = [
  { value: "distance", label: "Distance totale", unit: "km", placeholder: "100" },
  { value: "elevation", label: "Dénivelé cumulé", unit: "m", placeholder: "5000" },
  { value: "duration", label: "Temps de pratique", unit: "heures", placeholder: "20" },
  { value: "activities", label: "Nombre d'activités", unit: "activités", placeholder: "30" },
];

export default function CreateChallengePage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: "distance" },
  });

  const selectedSport = watch("sport");
  const selectedType = watch("type");
  const currentTypeInfo = CHALLENGE_TYPES.find((t) => t.value === selectedType);

  const today = new Date().toISOString().split("T")[0];

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token ?? ""}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      const challenge = await res.json();
      router.push(`/challenges/${challenge.id}`);
    } catch {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--background)] pb-24">
      <div className="max-w-lg mx-auto px-4 pt-6">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
          <motion.div variants={staggerItem}>
            <div className="flex items-center gap-3 mb-1">
              <div className="h-10 w-10 rounded-[10px] gradient-brand flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Créer un défi</h1>
                <p className="text-xs text-[var(--muted)]">Lance un défi à la communauté</p>
              </div>
            </div>
          </motion.div>

          <motion.form variants={staggerContainer} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Titre du défi</label>
              <Input {...register("title")} placeholder="100km en janvier" />
              {errors.title && <p className="text-xs text-[var(--destructive)] mt-1">{errors.title.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Description</label>
              <textarea
                {...register("description")}
                rows={3}
                placeholder="Décris l'objectif et les règles du défi..."
                className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-[10px] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50"
              />
              {errors.description && <p className="text-xs text-[var(--destructive)] mt-1">{errors.description.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-2 block">Sport</label>
              <div className="grid grid-cols-3 gap-2">
                {SPORTS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setValue("sport", s.value)}
                    className={cn(
                      "px-3 py-2 rounded-[10px] text-xs font-medium text-center transition-colors border",
                      selectedSport === s.value
                        ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-high)]"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {errors.sport && <p className="text-xs text-[var(--destructive)] mt-1">{errors.sport.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-2 block">
                <Target className="h-3.5 w-3.5 inline mr-1" />
                Type d&apos;objectif
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CHALLENGE_TYPES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setValue("type", t.value as FormData["type"])}
                    className={cn(
                      "px-3 py-2.5 rounded-[10px] text-xs font-medium text-left transition-colors border",
                      selectedType === t.value
                        ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-high)]"
                    )}
                  >
                    <span className="block font-semibold">{t.label}</span>
                    <span className="text-[10px] opacity-70">en {t.unit}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">
                Objectif ({currentTypeInfo?.unit})
              </label>
              <Input
                type="number"
                {...register("goal", { valueAsNumber: true })}
                placeholder={currentTypeInfo?.placeholder}
                min={1}
              />
              {errors.goal && <p className="text-xs text-[var(--destructive)] mt-1">{errors.goal.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  <Calendar className="h-3.5 w-3.5 inline mr-1" />
                  Début
                </label>
                <Input type="date" {...register("startDate")} min={today} />
                {errors.startDate && <p className="text-xs text-[var(--destructive)] mt-1">{errors.startDate.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  <Calendar className="h-3.5 w-3.5 inline mr-1" />
                  Fin
                </label>
                <Input type="date" {...register("endDate")} min={today} />
                {errors.endDate && <p className="text-xs text-[var(--destructive)] mt-1">{errors.endDate.message}</p>}
              </div>
            </motion.div>

            <motion.div variants={staggerItem}>
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? "Création en cours..." : "Lancer le défi"}
              </Button>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>
    </div>
  );
}
