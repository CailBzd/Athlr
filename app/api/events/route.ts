import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get("limit") ?? 20);

    const snap = await adminFirestore
      .collection("events")
      .where("status", "==", "published")
      .where("visibility", "==", "public")
      .orderBy("startDate", "asc")
      .limit(limit)
      .get();

    const events = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      startDate: doc.data().startDate?.toDate?.()?.toISOString(),
      endDate: doc.data().endDate?.toDate?.()?.toISOString(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString(),
      updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString(),
    }));

    return NextResponse.json(events);
  } catch (err) {
    console.error("[events GET]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");

    if (!idToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(idToken);
    const userId = decoded.uid;

    const body = await req.json();

    const eventData = {
      ...body,
      organizerId: userId,
      currentParticipants: 0,
      status: "published",
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate ?? body.startDate),
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    const ref = await adminFirestore.collection("events").add(eventData);

    return NextResponse.json({ id: ref.id, ...eventData });
  } catch (err) {
    console.error("[events POST]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
