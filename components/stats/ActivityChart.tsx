"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { formatDate } from "@/lib/utils/format";

interface WeeklyData {
  date: string;
  distance: number;
  duration: number;
  activities: number;
}

interface ActivityChartProps {
  data: WeeklyData[];
  metric?: "distance" | "duration" | "activities";
  type?: "area" | "bar";
}

const metricConfig = {
  distance: { label: "Distance (km)", color: "#FF6B35", formatter: (v: number) => `${(v / 1000).toFixed(1)} km` },
  duration: { label: "Durée (h)", color: "#1E3A8A", formatter: (v: number) => `${Math.round(v / 3600)}h` },
  activities: { label: "Activités", color: "#10B981", formatter: (v: number) => `${v}` },
};

const customTooltipStyle = {
  backgroundColor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  color: "var(--foreground)",
  fontSize: "12px",
};

export function ActivityChart({ data, metric = "distance", type = "area" }: ActivityChartProps) {
  const config = metricConfig[metric];

  const chartData = data.map((d) => ({
    ...d,
    value: metric === "distance" ? d.distance / 1000 : metric === "duration" ? d.duration / 3600 : d.activities,
    label: d.date,
  }));

  return (
    <ResponsiveContainer width="100%" height={180}>
      {type === "area" ? (
        <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad_${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={config.color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={config.color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={customTooltipStyle} formatter={(v: number) => [config.formatter(v * (metric === "distance" ? 1000 : metric === "duration" ? 3600 : 1)), config.label]} />
          <Area type="monotone" dataKey="value" stroke={config.color} strokeWidth={2} fill={`url(#grad_${metric})`} dot={false} activeDot={{ r: 4 }} />
        </AreaChart>
      ) : (
        <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "var(--muted)" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={customTooltipStyle} />
          <Bar dataKey="value" fill={config.color} radius={[4, 4, 0, 0]} />
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}
