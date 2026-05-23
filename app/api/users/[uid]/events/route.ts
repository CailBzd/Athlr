import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";
import { getUidFromRequest } from "@/lib/api/auth";

interface Params {
  params: Promise<{ uid: string }>;
}

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const { uid: targetUid } = await params;
    const viewerUid = await getUidFromRequest(req);
    const { searchParams } = new URL(req.url);
    const limit = Math.min(Number(searchParams.get("limit") ?? 20), 50);
    const isSelf = viewerUid === targetUid;

    const organizedSnap = await adminFirestore
      .collection("events")
      .where("organizerId", "==", targetUid)
      .orderBy("startDate", "desc")
      .limit(limit)
      .get();

    const organized = organizedSnap.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          role: "organizer" as const,
          startDate: data.startDate?.toDate?.()?.toISOString(),
          endDate: data.endDate?.toDate?.()?.toISOString(),
        };
      })
      .filter((e) =>
        isSelf ? true : (e as { visibility?: string }).visibility === "public"
      );

    return NextResponse.json({ items: organized });
  } catch (err) {
    console.error("[users/:uid/events]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
