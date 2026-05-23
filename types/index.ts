// ─── User ─────────────────────────────────────────────────────────────────────

export type UserPlan = "free" | "premium" | "club_pro";

export type Sport =
  | "running"
  | "cycling"
  | "swimming"
  | "hiking"
  | "triathlon"
  | "crossfit"
  | "yoga"
  | "football"
  | "basketball"
  | "tennis"
  | "climbing"
  | "skiing"
  | "rowing"
  | "other";

export type SportLevel = "beginner" | "intermediate" | "advanced" | "elite";

export interface UserProfile {
  firstName: string;
  lastName: string;
  username: string;
  bio?: string;
  photoURL?: string;
  city?: string;
  sports: { sport: Sport; level: SportLevel }[];
}

export interface UserStats {
  totalActivities: number;
  totalDistance: number; // metres
  totalElevation: number; // metres
  totalDuration: number; // seconds
}

export interface UserCredits {
  balance: number;
  totalEarned: number;
  totalSpent: number;
}

export interface UserStravaConnection {
  accessToken: string;
  refreshToken: string;
  athleteId: number;
  expiresAt: number;
  connectedAt: Date;
}

export interface UserSettings {
  privacy: "public" | "friends" | "private";
  notifications: {
    push: boolean;
    email: boolean;
    kudos: boolean;
    comments: boolean;
    events: boolean;
    challenges: boolean;
  };
  theme: "dark" | "light";
  reducedMotion: boolean;
}

export interface UserSubscription {
  stripeId: string;
  status: "active" | "trialing" | "past_due" | "cancelled" | "incomplete" | "unpaid";
  priceId?: string;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd?: boolean;
}

export interface User {
  uid: string;
  email: string;
  emailVerified: boolean;
  plan: UserPlan;
  profile: UserProfile;
  stats: UserStats;
  credits: UserCredits;
  strava?: UserStravaConnection;
  subscription?: UserSubscription;
  settings: UserSettings;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Activity ─────────────────────────────────────────────────────────────────

export type ActivityType =
  | "Run"
  | "Ride"
  | "Swim"
  | "Hike"
  | "Walk"
  | "Workout"
  | "Yoga"
  | "Other";

export type ActivitySource = "strava" | "manual" | "event";
export type ActivityVisibility = "public" | "friends" | "private";

export interface ActivityComment {
  id: string;
  userId: string;
  userDisplayName: string;
  userPhotoURL?: string;
  text: string;
  createdAt: Date;
}

export interface Activity {
  id: string;
  userId: string;
  stravaId?: number;
  source: ActivitySource;
  type: ActivityType;
  name: string;
  description?: string;
  date: Date;
  distance?: number; // metres
  duration?: number; // seconds
  elevation?: number; // metres
  avgPace?: number; // seconds/km
  avgHeartRate?: number;
  calories?: number;
  polyline?: string; // encoded polyline
  startLatLng?: [number, number];
  endLatLng?: [number, number];
  visibility: ActivityVisibility;
  kudos: string[]; // userIds
  comments: ActivityComment[];
  createdAt: Date;
}

// ─── Event ────────────────────────────────────────────────────────────────────

export type EventStatus = "draft" | "published" | "cancelled" | "completed";
export type EventType = "group_run" | "race" | "workshop" | "social" | "other";
export type DifficultyLevel = "easy" | "moderate" | "hard" | "expert";
export type RegistrationType = "free" | "credit" | "paid";
export type RegistrationStatus =
  | "registered"
  | "waitlisted"
  | "cancelled"
  | "attended";

export interface EventLocation {
  address: string;
  lat: number;
  lng: number;
  instructions?: string;
}

export interface EventContribution {
  type: "none" | "optional" | "required";
  amount?: number;
  description?: string;
}

export interface EventRecurrence {
  enabled: boolean;
  frequency?: "daily" | "weekly" | "biweekly" | "monthly";
  endDate?: Date;
}

export interface EventRegistration {
  userId: string;
  status: RegistrationStatus;
  registeredAt: Date;
  paymentId?: string;
}

export interface AthlrEvent {
  id: string;
  organizerId: string;
  clubId?: string;
  title: string;
  description: string;
  coverURL?: string;
  tags: string[];
  sport: Sport;
  type: EventType;
  difficultyLevel: DifficultyLevel;
  startDate: Date;
  endDate: Date;
  location: EventLocation;
  maxParticipants?: number;
  currentParticipants: number;
  visibility: "public" | "private" | "club_only";
  registrationType: RegistrationType;
  waitingList: { enabled: boolean; maxCount?: number };
  contribution: EventContribution;
  options: {
    allowGuests: boolean;
    requirePhone: boolean;
    requireEmergency: boolean;
    autoApprove: boolean;
  };
  policies: {
    cancellation: "flexible" | "moderate" | "strict";
    refundDeadlineHours: number;
  };
  recurrence: EventRecurrence;
  status: EventStatus;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Feed ─────────────────────────────────────────────────────────────────────

export type FeedItemType =
  | "activity"
  | "event_created"
  | "challenge_started"
  | "personal_record"
  | "goal_reached"
  | "club_joined";

export interface FeedItem {
  id: string;
  type: FeedItemType;
  userId: string;
  userDisplayName: string;
  userPhotoURL?: string;
  activity?: Activity;
  event?: AthlrEvent;
  createdAt: Date;
}

// ─── Notification ─────────────────────────────────────────────────────────────

export type NotificationType =
  | "kudos"
  | "comment"
  | "follow"
  | "event_reminder"
  | "event_update"
  | "challenge_invite"
  | "credit_earned";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  imageURL?: string;
  data?: { targetType: string; targetId: string };
  read: boolean;
  createdAt: Date;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

// ─── API responses ────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  nextCursor?: string;
  hasMore: boolean;
}
