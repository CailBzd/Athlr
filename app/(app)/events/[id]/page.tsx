"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Users, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EventMap } from "@/components/events/EventMap";
import { useEvent, useJoinEvent } from "@/lib/hooks/useEvents";
import { formatDate, formatDateTime, sportEmoji } from "@/lib/utils/format";
import { FadeIn } from "@/components/motion/FadeIn";
import { toast } from "sonner";

interface Props {
  params: Promise<{ id: string }>;
}

export default function EventDetailPage({ params }: Props) {
  const { id } = use(params);
  const { data: event, isLoading } = useEvent(id);
  const { mutateAsync: joinEvent, isPending } = useJoinEvent();

  async function handleJoin() {
    try {
      await joinEvent(id);
      toast.success("Tu es inscrit à l'événement !");
    } catch {
      toast.error("Erreur lors de l'inscription");
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-xl mx-auto p-4 space-y-4">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <p className="text-[var(--muted)]">Événement introuvable</p>
        <Link href="/events" className="text-[var(--primary)] text-sm mt-2 block">
          Voir tous les événements
        </Link>
      </div>
    );
  }

  const isFull = event.maxParticipants
    ? event.currentParticipants >= event.maxParticipants
    : false;

  return (
    <div className="max-w-xl mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3 flex items-center gap-3">
        <Link href="/events">
          <div className="p-1.5 rounded-full hover:bg-[var(--surface)]">
            <ArrowLeft className="h-5 w-5" />
          </div>
        </Link>
        <h1 className="text-base font-semibold line-clamp-1 flex-1">{event.title}</h1>
      </div>

      <FadeIn>
        {/* Cover */}
        <div className="relative h-48 bg-[var(--surface)]">
          {event.coverURL ? (
            <img src={event.coverURL} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full gradient-brand opacity-30 flex items-center justify-center">
              <span className="text-6xl">{sportEmoji[event.sport]}</span>
            </div>
          )}
        </div>

        <div className="p-4 space-y-5">
          {/* Title & badges */}
          <div className="space-y-2">
            <div className="flex gap-2 flex-wrap">
              <Badge variant="secondary">{event.sport}</Badge>
              <Badge variant={event.difficultyLevel === "easy" ? "success" : "warning"}>
                {event.difficultyLevel}
              </Badge>
              {isFull && <Badge variant="destructive">Complet</Badge>}
            </div>
            <h2 className="text-2xl font-bold">{event.title}</h2>
            <p className="text-[var(--muted-foreground)] text-sm leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Details */}
          <div className="space-y-3 bg-[var(--surface)] rounded-[14px] p-4">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-[var(--primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">{formatDateTime(event.startDate)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[var(--primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">{event.location.address}</p>
                {event.location.instructions && (
                  <p className="text-xs text-[var(--muted)] mt-0.5">{event.location.instructions}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-[var(--primary)] shrink-0" />
              <p className="text-sm">
                <span className="font-semibold">{event.currentParticipants}</span>
                {event.maxParticipants ? ` / ${event.maxParticipants}` : ""} participants
              </p>
            </div>
          </div>

          {/* Map */}
          {event.location.lat !== 0 && (
            <EventMap
              events={[event]}
              center={[event.location.lng, event.location.lat]}
              zoom={14}
              className="h-48"
            />
          )}

          {/* CTA */}
          <div className="pb-4">
            <Button
              onClick={handleJoin}
              className="w-full h-12"
              disabled={isPending || isFull}
            >
              {isPending ? (
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : isFull ? (
                "Événement complet"
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-1" />
                  S&apos;inscrire
                </>
              )}
            </Button>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
