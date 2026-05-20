import { adminFirestore } from "@/lib/firebase/admin";
import { getStravaActivities, getStravaActivity, refreshStravaToken } from "./client";
import type { StravaActivity } from "./types";
import type { Activity, ActivityType } from "@/types";
import { FieldValue } from "firebase-admin/firestore";

function stravaTypeToAthlr(stravaType: string): ActivityType {
  const map: Record<string, ActivityType> = {
    Run: "Run",
    Ride: "Ride",
    Swim: "Swim",
    Hike: "Hike",
    Walk: "Walk",
    Workout: "Workout",
    Yoga: "Yoga",
  };
  return map[stravaType] ?? "Other";
}

function stravaVisibilityToAthlr(
  visibility: StravaActivity["visibility"]
): Activity["visibility"] {
  const map: Record<string, Activity["visibility"]> = {
    everyone: "public",
    followers_only: "friends",
    only_me: "private",
  };
  return map[visibility] ?? "public";
}

export function stravaActivityToAthlr(
  stravaActivity: StravaActivity,
  userId: string
): Omit<Activity, "id"> {
  return {
    userId,
    stravaId: stravaActivity.id,
    source: "strava",
    type: stravaTypeToAthlr(stravaActivity.sport_type || stravaActivity.type),
    name: stravaActivity.name,
    date: new Date(stravaActivity.start_date),
    distance: stravaActivity.distance,
    duration: stravaActivity.moving_time,
    elevation: stravaActivity.total_elevation_gain,
    avgHeartRate: stravaActivity.average_heartrate,
    calories: stravaActivity.calories,
    polyline: stravaActivity.map?.summary_polyline,
    startLatLng: stravaActivity.start_latlng,
    endLatLng: stravaActivity.end_latlng,
    visibility: stravaVisibilityToAthlr(stravaActivity.visibility),
    kudos: [],
    comments: [],
    createdAt: new Date(),
  };
}

export async function ensureFreshToken(userId: string): Promise<string | null> {
  const userRef = adminFirestore.doc(`users/${userId}`);
  const userSnap = await userRef.get();
  if (!userSnap.exists) return null;

  const strava = userSnap.data()?.strava;
  if (!strava) return null;

  const now = Math.floor(Date.now() / 1000);
  if (strava.expiresAt > now + 300) return strava.accessToken;

  const refreshed = await refreshStravaToken(strava.refreshToken);
  await userRef.update({
    "strava.accessToken": refreshed.access_token,
    "strava.refreshToken": refreshed.refresh_token,
    "strava.expiresAt": refreshed.expires_at,
  });
  return refreshed.access_token;
}

export async function syncRecentActivities(userId: string): Promise<number> {
  const accessToken = await ensureFreshToken(userId);
  if (!accessToken) return 0;

  const thirtyDaysAgo = Math.floor((Date.now() - 30 * 24 * 3600 * 1000) / 1000);
  const stravaActivities = await getStravaActivities(accessToken, {
    perPage: 50,
    after: thirtyDaysAgo,
  });

  const batch = adminFirestore.batch();
  let count = 0;

  for (const sa of stravaActivities) {
    const activityId = `strava_${sa.id}`;
    const ref = adminFirestore.doc(`activities/${activityId}`);
    const existing = await ref.get();
    if (existing.exists) continue;

    batch.set(ref, {
      id: activityId,
      ...stravaActivityToAthlr(sa, userId),
      createdAt: FieldValue.serverTimestamp(),
    });
    count++;
  }

  await batch.commit();
  return count;
}

export async function syncSingleActivity(
  userId: string,
  stravaActivityId: number
): Promise<void> {
  const accessToken = await ensureFreshToken(userId);
  if (!accessToken) return;

  const sa = await getStravaActivity(accessToken, stravaActivityId);
  const activityId = `strava_${sa.id}`;
  const ref = adminFirestore.doc(`activities/${activityId}`);

  await ref.set(
    {
      id: activityId,
      ...stravaActivityToAthlr(sa, userId),
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
}
