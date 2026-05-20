"use client";

import { use } from "react";
import { ArrowLeft, Trophy } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/motion/ProgressRing";
import { Leaderboard } from "@/components/challenges/Leaderboard";
import { FadeIn } from "@/components/motion/FadeIn";
import { useChallenge, useLeaderboard, useJoinChallenge } from "@/lib/hooks/useChallenges";
import { formatDate, sportEmoji } from "@/lib/utils/format";
import { toast } from "sonner";

interface Props { params: Promise<{ id: string }> }

const metricLabel: Record<string, string> = {
  distance: "km", duration: "h", elevation: "m D+", count: "activités",
};

export default function ChallengeDetailPage({ params }: Props) {
  const { id } = use(params);
  const { data: challenge, isLoading } = useChallenge(id);
  const { data: leaderboard, isLoading: lbLoading } = useLeaderboard(id);
  const { mutateAsync: joinChallenge, isPending } = useJoinChallenge();

  async function handleJoin() {
    try {
      await joinChallenge(id);
      toast.success("Tu as rejoint le défi !");
    } catch {
      toast.error("Erreur lors de l'inscription");
    }
  }

  if (isLoading || !challenge) {
    return <div className="max-w-xl mx-auto p-8 text-center text-[var(--muted)]">Chargement...</div>;
  }

  const unit = metricLabel[challenge.metric] ?? "";

  return (
    <FadeIn className="max-w-xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3 flex items-center gap-3">
        <Link href="/challenges">
          <div className="p-1.5 rounded-full hover:bg-[var(--surface)]"><ArrowLeft className="h-5 w-5" /></div>
        </Link>
        <h1 className="text-base font-semibold line-clamp-1 flex-1">{challenge.title}</h1>
      </div>

      <div className="p-4 space-y-5">
        {/* Header card */}
        <div className="bg-[var(--surface)] rounded-[18px] p-5 border border-[var(--border)]">
          <div className="flex gap-4 items-center mb-4">
            <div className="text-5xl">{sportEmoji[challenge.sport]}</div>
            <div className="flex-1">
              <div className="flex gap-2 mb-1 flex-wrap">
                <Badge variant={challenge.status === "active" ? "success" : "secondary"}>
                  {challenge.status === "active" ? "En cours" : challenge.status}
                </Badge>
              </div>
              <h2 className="font-bold text-lg leading-tight">{challenge.title}</h2>
              <p className="text-sm text-[var(--muted)] mt-0.5">
                {formatDate(challenge.startDate, "d MMM")} → {formatDate(challenge.endDate, "d MMM yyyy")}
              </p>
            </div>
          </div>

          <p className="text-sm text-[var(--muted-foreground)] mb-4">{challenge.description}</p>

          <div className="flex items-center gap-4">
            <ProgressRing value={0} size={72} strokeWidth={6}>
              <Trophy className="h-6 w-6 text-[var(--accent)]" />
            </ProgressRing>
            <div>
              <p className="text-2xl font-bold">{challenge.goal} <span className="text-base font-normal text-[var(--muted)]">{unit}</span></p>
              <p className="text-xs text-[var(--muted)]">{challenge.participantCount} participants</p>
            </div>
          </div>

          <Button onClick={handleJoin} className="w-full mt-4 h-11" disabled={isPending}>
            {isPending ? <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Rejoindre le défi"}
          </Button>
        </div>

        {/* Leaderboard */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Trophy className="h-4 w-4 text-[var(--accent)]" /> Classement
          </h3>
          <Leaderboard
            entries={leaderboard ?? []}
            isLoading={lbLoading}
            unit={unit}
            goal={challenge.goal}
          />
        </div>
      </div>
    </FadeIn>
  );
}
