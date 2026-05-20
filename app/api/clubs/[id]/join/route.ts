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
    const { id: clubId } = await params;

    const clubRef = adminFirestore.doc(`clubs/${clubId}`);
    const memberRef = adminFirestore.doc(`clubs/${clubId}/members/${decoded.uid}`);

    const [clubSnap, memberSnap] = await Promise.all([clubRef.get(), memberRef.get()]);
    if (!clubSnap.exists) return NextResponse.json({ error: "Club not found" }, { status: 404 });
    if (memberSnap.exists) return NextResponse.json({ error: "Already a member" }, { status: 409 });

    await Promise.all([
      memberRef.set({ userId: decoded.uid, role: "member", joinedAt: FieldValue.serverTimestamp() }),
      clubRef.update({ memberCount: FieldValue.increment(1) }),
    ]);

    return NextResponse.json({ status: "joined" });
  } catch (err) {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
