import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

interface Params { params: Promise<{ id: string }> }

export async function POST(req: NextRequest, { params }: Params) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");
    if (!idToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(idToken);
    const { id } = await params;

    const participantRef = adminFirestore.doc(`challenges/${id}/participants/${decoded.uid}`);
    const snap = await participantRef.get();
    if (snap.exists) return NextResponse.json({ error: "Already joined" }, { status: 409 });

    await Promise.all([
      participantRef.set({ userId: decoded.uid, progress: 0, activities: [], joinedAt: FieldValue.serverTimestamp() }),
      adminFirestore.doc(`challenges/${id}`).update({ participantCount: FieldValue.increment(1) }),
    ]);

    return NextResponse.json({ status: "joined" });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
