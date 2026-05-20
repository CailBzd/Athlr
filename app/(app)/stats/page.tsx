"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Zap, Clock, MapPin } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { ActivityChart } from "@/components/stats/ActivityChart";
import { FadeIn } from "@/components/motion/FadeIn";
import { useCurrentUser } from "@/lib/hooks/useAuth";
import { formatDistance, formatDuration } from "@/lib/utils/format";

// Mock weekly data for dev
const mockWeeklyData = Array.from({ length: 8 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (7 - i) * 7);
  return {
    date: date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
    distance: Math.random() * 50000 + 10000,
    duration: Math.random() * 18000 + 3600,
    activities: Math.floor(Math.random() * 6) + 1,
  };
});

export default function StatsPage() {
  const user = useCurrentUser();
  const [metric, setMetric] = useState<"distance" | "duration" | "activities">("distance");

  const stats = user?.stats ?? { totalActivities: 0, totalDistance: 0, totalElevation: 0, totalDuration: 0 };

  return (
    <FadeIn className="max-w-xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-xl font-bold">Statistiques</h1>
      </div>

      <div className="p-4 space-y-5">
        {/* KPI grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: MapPin, label: "Distance totale", value: Math.round(stats.totalDistance / 1000), suffix: " km", color: "text-[var(--primary)]" },
            { icon: Clock, label: "Temps total", value: Math.round(stats.totalDuration / 3600), suffix: " h", color: "text-[var(--secondary)]" },
            { icon: TrendingUp, label: "Dénivelé total", value: Math.round(stats.totalElevation), suffix: " m", color: "text-[var(--success)]" },
            { icon: Zap, label: "Activités", value: stats.totalActivities, suffix: "", color: "text-[var(--accent)]" },
          ].map(({ icon: Icon, label, value, suffix, color }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[var(--surface)] rounded-[14px] p-4 border border-[var(--border)]"
            >
              <Icon className={`h-4 w-4 ${color} mb-2`} />
              <NumberTicker
                value={value}
                suffix={suffix}
                className="text-2xl font-bold block"
              />
              <p className="text-xs text-[var(--muted)] mt-0.5">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <div className="bg-[var(--surface)] rounded-[14px] p-4 border border-[var(--border)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Progression</h3>
            <div className="flex gap-1 bg-[var(--surface-high)] rounded-[8px] p-1">
              {(["distance", "duration", "activities"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetric(m)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${metric === m ? "bg-white/10 text-[var(--foreground)]" : "text-[var(--muted)]"}`}
                >
                  {m === "distance" ? "Dist." : m === "duration" ? "Durée" : "Nbr."}
                </button>
              ))}
            </div>
          </div>
          <ActivityChart data={mockWeeklyData} metric={metric} type="area" />
        </div>

        {/* By sport */}
        <div className="bg-[var(--surface)] rounded-[14px] p-4 border border-[var(--border)]">
          <h3 className="font-semibold mb-3">Par sport</h3>
          {user?.profile.sports.map(({ sport, level }) => (
            <div key={sport} className="flex items-center gap-3 py-2 border-b border-[var(--border)] last:border-0">
              <span className="text-xl w-8">
                {sport === "running" ? "🏃" : sport === "cycling" ? "🚴" : "🏊"}
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium capitalize">{sport}</p>
                <p className="text-xs text-[var(--muted)] capitalize">{level}</p>
              </div>
              <p className="text-sm text-[var(--muted)]">—</p>
            </div>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}
