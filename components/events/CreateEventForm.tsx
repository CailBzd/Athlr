"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCreateEvent } from "@/lib/hooks/useEvents";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { sportEmoji } from "@/lib/utils/format";
import { toast } from "sonner";
import type { Sport, DifficultyLevel } from "@/types";

const schema = z.object({
  title: z.string().min(3, "Titre trop court").max(80),
  description: z.string().min(10, "Description trop courte").max(1000),
  sport: z.string(),
  difficultyLevel: z.enum(["easy", "moderate", "hard", "expert"]),
  startDate: z.string().min(1, "Date requise"),
  startTime: z.string().min(1, "Heure requise"),
  address: z.string().min(5, "Adresse requise"),
  maxParticipants: z.coerce.number().min(2).max(10000).optional(),
});

type FormData = z.infer<typeof schema>;

const SPORTS: { value: Sport; label: string }[] = [
  { value: "running", label: "Course" },
  { value: "cycling", label: "Vélo" },
  { value: "swimming", label: "Natation" },
  { value: "hiking", label: "Rando" },
  { value: "other", label: "Autre" },
];

const DIFFICULTIES: { value: DifficultyLevel; label: string }[] = [
  { value: "easy", label: "Facile" },
  { value: "moderate", label: "Modéré" },
  { value: "hard", label: "Difficile" },
  { value: "expert", label: "Expert" },
];

export function CreateEventForm() {
  const router = useRouter();
  const { mutateAsync: createEvent, isPending } = useCreateEvent();

  const { register, handleSubmit, control, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      sport: "running",
      difficultyLevel: "moderate",
    },
  });

  async function onSubmit(data: FormData) {
    try {
      const startDate = new Date(`${data.startDate}T${data.startTime}`);
      const event = await createEvent({
        title: data.title,
        description: data.description,
        sport: data.sport as Sport,
        difficultyLevel: data.difficultyLevel,
        startDate,
        endDate: startDate,
        location: { address: data.address, lat: 0, lng: 0 },
        maxParticipants: data.maxParticipants,
        currentParticipants: 0,
        status: "published",
        visibility: "public",
        registrationType: "free",
        tags: [],
        type: "group_run",
        waitingList: { enabled: false },
        contribution: { type: "none" },
        options: { allowGuests: false, requirePhone: false, requireEmergency: false, autoApprove: true },
        policies: { cancellation: "flexible", refundDeadlineHours: 24 },
        recurrence: { enabled: false },
      });
      toast.success("Événement créé !");
      router.push(`/events/${event.id}`);
    } catch {
      toast.error("Erreur lors de la création");
    }
  }

  return (
    <motion.form
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <motion.div variants={staggerItem}>
        <label className="text-sm font-medium mb-1.5 block">Titre</label>
        <Input
          {...register("title")}
          placeholder="Nom de l'événement"
          leftIcon={<FileText className="h-4 w-4" />}
          error={errors.title?.message}
        />
      </motion.div>

      <motion.div variants={staggerItem}>
        <label className="text-sm font-medium mb-1.5 block">Description</label>
        <textarea
          {...register("description")}
          placeholder="Décrivez votre événement..."
          rows={4}
          className="w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] resize-none"
        />
        {errors.description && <p className="mt-1 text-xs text-[var(--destructive)]">{errors.description.message}</p>}
      </motion.div>

      <motion.div variants={staggerItem}>
        <label className="text-sm font-medium mb-1.5 block">Sport</label>
        <Controller
          name="sport"
          control={control}
          render={({ field }) => (
            <div className="flex gap-2 flex-wrap">
              {SPORTS.map((s) => (
                <motion.button
                  key={s.value}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => field.onChange(s.value)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-[10px] text-sm border transition-colors ${
                    field.value === s.value
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "border-[var(--border)] bg-[var(--surface)]"
                  }`}
                >
                  <span>{sportEmoji[s.value]}</span>
                  {s.label}
                </motion.button>
              ))}
            </div>
          )}
        />
      </motion.div>

      <motion.div variants={staggerItem}>
        <label className="text-sm font-medium mb-1.5 block">Niveau</label>
        <Controller
          name="difficultyLevel"
          control={control}
          render={({ field }) => (
            <div className="flex gap-2">
              {DIFFICULTIES.map((d) => (
                <motion.button
                  key={d.value}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => field.onChange(d.value)}
                  className={`flex-1 py-2 rounded-[10px] text-xs border transition-colors ${
                    field.value === d.value
                      ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]"
                  }`}
                >
                  {d.label}
                </motion.button>
              ))}
            </div>
          )}
        />
      </motion.div>

      <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium mb-1.5 block flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> Date
          </label>
          <Input {...register("startDate")} type="date" error={errors.startDate?.message} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Heure</label>
          <Input {...register("startTime")} type="time" error={errors.startTime?.message} />
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <label className="text-sm font-medium mb-1.5 block">Lieu</label>
        <Input
          {...register("address")}
          placeholder="Adresse de départ"
          leftIcon={<MapPin className="h-4 w-4" />}
          error={errors.address?.message}
        />
      </motion.div>

      <motion.div variants={staggerItem}>
        <label className="text-sm font-medium mb-1.5 block flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5" /> Participants max (optionnel)
        </label>
        <Input
          {...register("maxParticipants")}
          type="number"
          placeholder="Illimité"
          min={2}
        />
      </motion.div>

      <motion.div variants={staggerItem} className="pt-2">
        <Button type="submit" className="w-full h-12" disabled={isPending}>
          {isPending ? (
            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Publier l'événement"
          )}
        </Button>
      </motion.div>
    </motion.form>
  );
}
