import type { Sport } from "./index";

export type ClubRole = "member" | "moderator" | "admin" | "owner";
export type ClubPlan = "free" | "pro";
export type ClubPrivacy = "public" | "private";

export interface ClubMember {
  userId: string;
  role: ClubRole;
  joinedAt: Date;
  displayName?: string;
  photoURL?: string;
}

export interface ClubTreasury {
  balance: number;
  currency: "EUR";
}

export interface ClubStats {
  totalEvents: number;
  totalActivities: number;
  totalDistance: number;
}

export interface Club {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  sport: Sport;
  city: string;
  logoURL?: string;
  coverURL?: string;
  privacy: ClubPrivacy;
  stravaClubId?: number;
  plan: ClubPlan;
  treasury: ClubTreasury;
  memberCount: number;
  stats: ClubStats;
  createdAt: Date;
  updatedAt: Date;
}
