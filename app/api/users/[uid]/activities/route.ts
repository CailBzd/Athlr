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

    let query = adminFirestore
      .collection("activities")
      .where("userId", "==", targetUid)
      .orderBy("date", "desc")
      .limit(limit);

    if (!isSelf) {
      query = query.where("visibility", "==", "public");
    }

    const snap = await query.get();
    const items = snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        date: data.date?.toDate?.()?.toISOString(),
        createdAt: data.createdAt?.toDate?.()?.toISOString(),
      };
    });

    return NextResponse.json({ items });
  } catch (err) {
    console.error("[users/:uid/activities]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
