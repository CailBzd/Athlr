import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

interface Params {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, { params }: Params) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");
    if (!idToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(idToken);
    const userId = decoded.uid;
    const { id: eventId } = await params;

    const eventRef = adminFirestore.doc(`events/${eventId}`);
    const eventSnap = await eventRef.get();

    if (!eventSnap.exists) return NextResponse.json({ error: "Event not found" }, { status: 404 });

    const eventData = eventSnap.data()!;

    // Check capacity
    if (eventData.maxParticipants && eventData.currentParticipants >= eventData.maxParticipants) {
      // Add to waitlist if enabled
      if (eventData.waitingList?.enabled) {
        await adminFirestore
          .doc(`events/${eventId}/registrations/${userId}`)
          .set({ userId, status: "waitlisted", registeredAt: FieldValue.serverTimestamp() });
        return NextResponse.json({ status: "waitlisted" });
      }
      return NextResponse.json({ error: "Event is full" }, { status: 409 });
    }

    // Register
    await Promise.all([
      adminFirestore
        .doc(`events/${eventId}/registrations/${userId}`)
        .set({ userId, status: "registered", registeredAt: FieldValue.serverTimestamp() }),
      eventRef.update({ currentParticipants: FieldValue.increment(1) }),
    ]);

    return NextResponse.json({ status: "registered" });
  } catch (err) {
    console.error("[events/:id/join]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
