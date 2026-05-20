"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, MapPin, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getIdToken } from "@/lib/firebase/auth";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/cn";

const schema = z.object({
  name: z.string().min(3, "3 caractères minimum").max(50),
  description: z.string().min(10, "10 caractères minimum").max(500),
  sport: z.string().min(1, "Choisis un sport"),
  city: z.string().optional(),
  isPrivate: z.boolean().default(false),
});

type FormData = z.infer<typeof schema>;

const SPORTS = [
  { value: "running", label: "Course à pied" },
  { value: "cycling", label: "Vélo" },
  { value: "swimming", label: "Natation" },
  { value: "triathlon", label: "Triathlon" },
  { value: "trail", label: "Trail" },
  { value: "hiking", label: "Randonnée" },
  { value: "rowing", label: "Aviron" },
  { value: "crossfit", label: "CrossFit" },
  { value: "yoga", label: "Yoga" },
  { value: "multi", label: "Multi-sports" },
];

export default function CreateClubPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [isPrivate, setIsPrivate] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { isPrivate: false },
  });

  const selectedSport = watch("sport");

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/clubs", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token ?? ""}` },
        body: JSON.stringify({ ...data, isPrivate }),
      });
      if (!res.ok) throw new Error();
      const club = await res.json();
      router.push(`/clubs/${club.id}`);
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
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Créer un club</h1>
                <p className="text-xs text-[var(--muted)]">Réunis ta communauté sportive</p>
              </div>
            </div>
          </motion.div>

          <motion.form variants={staggerContainer} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Nom du club</label>
              <Input {...register("name")} placeholder="Les Coureurs du Dimanche" />
              {errors.name && <p className="text-xs text-[var(--destructive)] mt-1">{errors.name.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Description</label>
              <textarea
                {...register("description")}
                rows={4}
                placeholder="Décris ton club, son ambiance, ses objectifs..."
                className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-[10px] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50"
              />
              {errors.description && <p className="text-xs text-[var(--destructive)] mt-1">{errors.description.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-2 block">Sport principal</label>
              <div className="grid grid-cols-2 gap-2">
                {SPORTS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setValue("sport", s.value)}
                    className={cn(
                      "px-3 py-2 rounded-[10px] text-sm font-medium text-left transition-colors border",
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
              <label className="text-sm font-medium mb-1.5 block">
                <MapPin className="h-3.5 w-3.5 inline mr-1" />
                Ville (optionnel)
              </label>
              <Input {...register("city")} placeholder="Paris" />
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-2 block">Visibilité</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsPrivate(false)}
                  className={cn(
                    "flex items-center gap-2 p-3 rounded-[10px] border transition-colors",
                    !isPrivate ? "border-[var(--primary)] bg-[var(--primary)]/5" : "border-[var(--border)] bg-[var(--surface)]"
                  )}
                >
                  <Globe className="h-4 w-4 text-[var(--primary)]" />
                  <div className="text-left">
                    <p className="text-xs font-semibold">Public</p>
                    <p className="text-[10px] text-[var(--muted)]">Tout le monde peut rejoindre</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPrivate(true)}
                  className={cn(
                    "flex items-center gap-2 p-3 rounded-[10px] border transition-colors",
                    isPrivate ? "border-[var(--primary)] bg-[var(--primary)]/5" : "border-[var(--border)] bg-[var(--surface)]"
                  )}
                >
                  <Lock className="h-4 w-4 text-[var(--primary)]" />
                  <div className="text-left">
                    <p className="text-xs font-semibold">Privé</p>
                    <p className="text-[10px] text-[var(--muted)]">Sur invitation uniquement</p>
                  </div>
                </button>
              </div>
            </motion.div>

            <motion.div variants={staggerItem}>
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? "Création en cours..." : "Créer le club"}
              </Button>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>
    </div>
  );
}
