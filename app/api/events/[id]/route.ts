import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const snap = await adminFirestore.doc(`events/${id}`).get();

    if (!snap.exists) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    const data = snap.data()!;
    return NextResponse.json({
      id: snap.id,
      ...data,
      startDate: data.startDate?.toDate?.()?.toISOString(),
      endDate: data.endDate?.toDate?.()?.toISOString(),
    });
  } catch (err) {
    console.error("[events/:id GET]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");
    if (!idToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(idToken);
    const { id } = await params;

    const snap = await adminFirestore.doc(`events/${id}`).get();
    if (!snap.exists) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (snap.data()?.organizerId !== decoded.uid) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await adminFirestore.doc(`events/${id}`).update({
      status: "cancelled",
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[events/:id DELETE]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
