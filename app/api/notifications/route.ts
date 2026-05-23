import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";
import { getUidFromRequest } from "@/lib/api/auth";

export async function GET(req: NextRequest) {
  try {
    const uid = await getUidFromRequest(req);
    if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const snap = await adminFirestore
      .collection(`notifications/${uid}/items`)
      .orderBy("createdAt", "desc")
      .limit(50)
      .get();

    const notifications = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString(),
    }));

    return NextResponse.json(notifications);
  } catch (err) {
    console.error("[notifications GET]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const uid = await getUidFromRequest(req);
    if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    if (body?.action !== "mark-all-read") {
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }

    const snap = await adminFirestore
      .collection(`notifications/${uid}/items`)
      .where("read", "==", false)
      .limit(200)
      .get();

    if (snap.empty) return NextResponse.json({ updated: 0 });

    const batch = adminFirestore.batch();
    snap.docs.forEach((doc) => batch.update(doc.ref, { read: true }));
    await batch.commit();

    return NextResponse.json({ updated: snap.size });
  } catch (err) {
    console.error("[notifications POST]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
