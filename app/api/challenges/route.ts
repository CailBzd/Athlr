import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

export async function GET() {
  try {
    const snap = await adminFirestore
      .collection("challenges")
      .where("visibility", "==", "public")
      .orderBy("startDate", "desc")
      .limit(30)
      .get();

    const challenges = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      startDate: doc.data().startDate?.toDate?.()?.toISOString(),
      endDate: doc.data().endDate?.toDate?.()?.toISOString(),
    }));

    return NextResponse.json(challenges);
  } catch (err) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");
    if (!idToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(idToken);
    const body = await req.json();

    const data = {
      ...body,
      creatorId: decoded.uid,
      participantCount: 0,
      status: "upcoming",
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    const ref = await adminFirestore.collection("challenges").add(data);
    return NextResponse.json({ id: ref.id, ...data });
  } catch (err) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
