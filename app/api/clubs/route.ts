import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

export async function GET() {
  try {
    const snap = await adminFirestore
      .collection("clubs")
      .where("privacy", "==", "public")
      .orderBy("memberCount", "desc")
      .limit(40)
      .get();

    const clubs = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString(),
    }));

    return NextResponse.json(clubs);
  } catch (err) {
    console.error("[clubs GET]", err);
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

    const clubData = {
      ...body,
      ownerId: decoded.uid,
      memberCount: 1,
      plan: "free",
      treasury: { balance: 0, currency: "EUR" },
      stats: { totalEvents: 0, totalActivities: 0, totalDistance: 0 },
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    const ref = await adminFirestore.collection("clubs").add(clubData);

    // Add owner as member
    await adminFirestore
      .doc(`clubs/${ref.id}/members/${decoded.uid}`)
      .set({ userId: decoded.uid, role: "owner", joinedAt: FieldValue.serverTimestamp() });

    return NextResponse.json({ id: ref.id, ...clubData });
  } catch (err) {
    console.error("[clubs POST]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
