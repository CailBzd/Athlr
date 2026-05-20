import type { Sport } from "./index";

export type ChallengeMetric = "distance" | "duration" | "elevation" | "count";
export type ChallengeStatus = "upcoming" | "active" | "completed" | "cancelled";
export type ChallengeVisibility = "public" | "friends" | "club";

export interface ChallengeParticipant {
  userId: string;
  displayName: string;
  photoURL?: string;
  progress: number;
  completedAt?: Date;
  activities: string[];
}

export interface Challenge {
  id: string;
  creatorId: string;
  clubId?: string;
  title: string;
  description: string;
  sport: Sport;
  badgeURL?: string;
  metric: ChallengeMetric;
  goal: number;
  unit: string;
  startDate: Date;
  endDate: Date;
  visibility: ChallengeVisibility;
  status: ChallengeStatus;
  participantCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  photoURL?: string;
  progress: number;
  completed: boolean;
}
