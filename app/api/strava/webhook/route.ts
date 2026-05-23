import { NextRequest, NextResponse } from "next/server";
import { syncSingleActivity } from "@/lib/strava/sync";
import { adminFirestore } from "@/lib/firebase/admin";
import { rateLimit, ipFromRequest } from "@/lib/api/rateLimit";
import type { StravaWebhookEvent } from "@/lib/strava/types";

// Strava webhook verification (GET)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.STRAVA_VERIFY_TOKEN) {
    return NextResponse.json({ "hub.challenge": challenge });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

// Receive Strava activity events (POST)
export async function POST(req: NextRequest) {
  const rl = rateLimit(`strava-webhook:${ipFromRequest(req)}`, { limit: 120, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const event: StravaWebhookEvent = await req.json();

    if (event.object_type !== "activity") {
      return NextResponse.json({ received: true });
    }

    // Find user by Strava athlete ID
    const usersSnap = await adminFirestore
      .collection("users")
      .where("strava.athleteId", "==", event.owner_id)
      .limit(1)
      .get();

    if (usersSnap.empty) {
      return NextResponse.json({ received: true });
    }

    const userId = usersSnap.docs[0].id;

    if (event.aspect_type === "create" || event.aspect_type === "update") {
      await syncSingleActivity(userId, event.object_id);
    }

    if (event.aspect_type === "delete") {
      await adminFirestore.doc(`activities/strava_${event.object_id}`).delete();
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("[strava/webhook]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
