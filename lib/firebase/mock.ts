import type { User } from "@/types";

export const IS_DEV_MOCK =
  process.env.NODE_ENV === "development" &&
  (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY === "placeholder");

export const MOCK_USER: User = {
  uid: "dev-user-001",
  email: "dev@athlr.app",
  emailVerified: true,
  plan: "premium",
  profile: {
    firstName: "Dev",
    lastName: "Athlr",
    username: "dev_athlr",
    bio: "Mode développement 🛠️",
    city: "Paris",
    sports: [
      { sport: "running", level: "advanced" },
      { sport: "cycling", level: "intermediate" },
    ],
  },
  stats: {
    totalActivities: 42,
    totalDistance: 350_000,
    totalElevation: 4200,
    totalDuration: 120_600,
  },
  credits: { balance: 10, totalEarned: 15, totalSpent: 5 },
  settings: {
    privacy: "public",
    notifications: {
      push: true,
      email: true,
      kudos: true,
      comments: true,
      events: true,
      challenges: true,
    },
    theme: "dark",
    reducedMotion: false,
  },
  createdAt: new Date("2024-01-01"),
  updatedAt: new Date(),
};
