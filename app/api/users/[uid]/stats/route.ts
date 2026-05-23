import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";
import { getUidFromRequest } from "@/lib/api/auth";

interface Params {
  params: Promise<{ uid: string }>;
}

interface WeeklyBucket {
  date: string;
  distance: number;
  duration: number;
  elevation: number;
  activities: number;
}

function startOfWeek(d: Date): Date {
  const x = new Date(d);
  const day = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - day);
  x.setHours(0, 0, 0, 0);
  return x;
}

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const { uid: targetUid } = await params;
    const viewerUid = await getUidFromRequest(req);
    const isSelf = viewerUid === targetUid;

    const since = new Date();
    since.setDate(since.getDate() - 12 * 7);

    let query = adminFirestore
      .collection("activities")
      .where("userId", "==", targetUid)
      .where("date", ">=", since)
      .orderBy("date", "asc");

    if (!isSelf) {
      query = query.where("visibility", "==", "public");
    }

    const snap = await query.get();

    const weeks = new Map<string, WeeklyBucket>();
    for (let i = 11; i >= 0; i -= 1) {
      const ref = new Date();
      ref.setDate(ref.getDate() - i * 7);
      const key = startOfWeek(ref).toISOString().slice(0, 10);
      weeks.set(key, { date: key, distance: 0, duration: 0, elevation: 0, activities: 0 });
    }

    let byType: Record<string, number> = {};
    let totalDistance = 0;
    let totalDuration = 0;
    let totalElevation = 0;

    for (const doc of snap.docs) {
      const data = doc.data() as Record<string, unknown>;
      const rawDate = data.date as { toDate?: () => Date } | Date | undefined;
      const date =
        rawDate instanceof Date
          ? rawDate
          : rawDate?.toDate?.() ?? new Date();
      const key = startOfWeek(date).toISOString().slice(0, 10);
      const bucket = weeks.get(key);
      const distance = (data.distance as number | undefined) ?? 0;
      const duration = (data.duration as number | undefined) ?? 0;
      const elevation = (data.elevation as number | undefined) ?? 0;
      const type = (data.type as string | undefined) ?? "Other";
      if (bucket) {
        bucket.distance += distance;
        bucket.duration += duration;
        bucket.elevation += elevation;
        bucket.activities += 1;
      }
      byType[type] = (byType[type] ?? 0) + 1;
      totalDistance += distance;
      totalDuration += duration;
      totalElevation += elevation;
    }

    return NextResponse.json({
      weekly: Array.from(weeks.values()),
      byType,
      totals: {
        distance: totalDistance,
        duration: totalDuration,
        elevation: totalElevation,
        activities: snap.size,
      },
    });
  } catch (err) {
    console.error("[users/:uid/stats]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
