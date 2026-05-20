import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";
import type { User } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { uid, email, firstName, lastName, username } = await req.json();

    if (!uid || !email || !firstName || !lastName || !username) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check username uniqueness
    const usernameQuery = await adminFirestore
      .collection("users")
      .where("profile.username", "==", username)
      .limit(1)
      .get();

    if (!usernameQuery.empty) {
      return NextResponse.json({ error: "Username already taken" }, { status: 409 });
    }

    const now = FieldValue.serverTimestamp();

    const userData: Omit<User, "uid"> = {
      email,
      emailVerified: false,
      plan: "free",
      profile: {
        firstName,
        lastName,
        username,
        sports: [],
      },
      stats: {
        totalActivities: 0,
        totalDistance: 0,
        totalElevation: 0,
        totalDuration: 0,
      },
      credits: { balance: 0, totalEarned: 0, totalSpent: 0 },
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
      createdAt: now as unknown as Date,
      updatedAt: now as unknown as Date,
    };

    await adminFirestore.doc(`users/${uid}`).set(userData);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[auth/register]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
