import { formatDistanceToNow, format } from "date-fns";
import { fr } from "date-fns/locale";

export function formatDistance(metres: number): string {
  if (metres < 1000) return `${Math.round(metres)} m`;
  return `${(metres / 1000).toFixed(1)} km`;
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h${m.toString().padStart(2, "0")}`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatPace(secondsPerKm: number): string {
  const m = Math.floor(secondsPerKm / 60);
  const s = Math.round(secondsPerKm % 60);
  return `${m}:${s.toString().padStart(2, "0")} /km`;
}

export function formatElevation(metres: number): string {
  return `${Math.round(metres)} m`;
}

export function formatRelativeTime(date: Date): string {
  return formatDistanceToNow(date, { addSuffix: true, locale: fr });
}

export function formatDate(date: Date, fmt = "d MMM yyyy"): string {
  return format(date, fmt, { locale: fr });
}

export function formatDateTime(date: Date): string {
  return format(date, "d MMM yyyy · HH:mm", { locale: fr });
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("fr-FR").format(n);
}

export function formatCredits(n: number): string {
  return `${n} crédit${n !== 1 ? "s" : ""}`;
}

export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const sportEmoji: Record<string, string> = {
  running: "🏃",
  cycling: "🚴",
  swimming: "🏊",
  hiking: "🥾",
  triathlon: "🏅",
  crossfit: "💪",
  yoga: "🧘",
  football: "⚽",
  basketball: "🏀",
  tennis: "🎾",
  climbing: "🧗",
  skiing: "⛷️",
  rowing: "🚣",
  other: "🏆",
};

export const activityTypeLabel: Record<string, string> = {
  Run: "Course",
  Ride: "Vélo",
  Swim: "Natation",
  Hike: "Randonnée",
  Walk: "Marche",
  Workout: "Entraînement",
  Yoga: "Yoga",
  Other: "Activité",
};
