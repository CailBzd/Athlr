"use client";

import { useState } from "react";
import { ActivityChart } from "@/components/stats/ActivityChart";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import { formatDistance, formatDuration, sportEmoji, activityTypeLabel } from "@/lib/utils/format";
import { useUserStats } from "@/lib/hooks/useUserContent";

const METRICS = [
  { id: "distance", label: "Distance" },
  { id: "duration", label: "Durée" },
  { id: "activities", label: "Activités" },
] as const;

type MetricId = (typeof METRICS)[number]["id"];

interface ProfileStatsProps {
  uid: string;
}

export function ProfileStats({ uid }: ProfileStatsProps) {
  const [metric, setMetric] = useState<MetricId>("distance");
  const { data, isLoading } = useUserStats(uid);

  if (isLoading) {
    return (
      <div className="mt-4 space-y-4">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!data || data.totals.activities === 0) {
    return (
      <div className="mt-4 text-center py-12 text-[var(--muted)] text-sm">
        <div className="text-3xl mb-2">📊</div>
        Pas encore assez d&apos;activités pour des statistiques.
      </div>
    );
  }

  const byType = Object.entries(data.byType).sort((a, b) => b[1] - a[1]).slice(0, 6);

  return (
    <div className="mt-4 space-y-5">
      {/* Totals card */}
      <div className="grid grid-cols-3 gap-2">
        <SummaryCell value={formatDistance(data.totals.distance)} label="distance" />
        <SummaryCell value={formatDuration(data.totals.duration)} label="durée" />
        <SummaryCell value={`+${Math.round(data.totals.elevation)} m`} label="dénivelé" />
      </div>

      {/* Metric pills */}
      <div className="flex gap-1.5">
        {METRICS.map((m) => (
          <button
            key={m.id}
            onClick={() => setMetric(m.id)}
            className={cn(
              "flex-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
              metric === m.id
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-[var(--surface)] rounded-[14px] p-3 border border-[var(--border)]">
        <ActivityChart
          data={data.weekly.map((w) => ({
            date: new Date(w.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" }),
            distance: w.distance,
            duration: w.duration,
            activities: w.activities,
          }))}
          metric={metric}
          type="area"
        />
      </div>

      {/* By type */}
      {byType.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-2">Par type d&apos;activité</h4>
          <div className="grid grid-cols-2 gap-2">
            {byType.map(([type, count]) => (
              <div
                key={type}
                className="flex items-center gap-2 bg-[var(--surface)] rounded-[10px] p-2.5 border border-[var(--border)]"
              >
                <span className="text-xl">{sportEmoji[type.toLowerCase()] ?? "🏆"}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {activityTypeLabel[type] ?? type}
                  </p>
                  <p className="text-xs text-[var(--muted)]">{count} activités</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCell({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-[var(--surface)] rounded-[10px] p-3 text-center border border-[var(--border)]">
      <p className="text-base font-bold leading-tight">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-[var(--muted)] mt-0.5">{label}</p>
    </div>
  );
}
