import { NextRequest, NextResponse } from "next/server";
import { exchangeStravaCode } from "@/lib/strava/client";
import { syncRecentActivities } from "@/lib/strava/sync";
import { adminFirestore } from "@/lib/firebase/admin";
import { adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();

    // Verify auth token
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");

    if (!idToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(idToken);
    const userId = decoded.uid;

    // Exchange code for tokens
    const tokenData = await exchangeStravaCode(code);

    // Store Strava connection
    await adminFirestore.doc(`users/${userId}`).update({
      strava: {
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token,
        athleteId: tokenData.athlete.id,
        expiresAt: tokenData.expires_at,
        connectedAt: FieldValue.serverTimestamp(),
      },
      updatedAt: FieldValue.serverTimestamp(),
    });

    // Sync recent activities (non-blocking)
    syncRecentActivities(userId).catch(console.error);

    return NextResponse.json({ success: true, athlete: tokenData.athlete });
  } catch (err) {
    console.error("[strava/callback]", err);
    return NextResponse.json({ error: "Failed to connect Strava" }, { status: 500 });
  }
}
