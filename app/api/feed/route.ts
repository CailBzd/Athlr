import { NextRequest, NextResponse } from "next/server";
import { adminFirestore, adminAuth } from "@/lib/firebase/admin";

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");

    let userId: string | null = null;
    if (idToken) {
      const decoded = await adminAuth.verifyIdToken(idToken).catch(() => null);
      userId = decoded?.uid ?? null;
    }

    const { searchParams } = new URL(req.url);
    const filter = searchParams.get("filter") ?? "all";
    const cursor = searchParams.get("cursor");
    const batchSize = 10;

    let query = adminFirestore
      .collection("activities")
      .orderBy("date", "desc")
      .limit(batchSize);

    if (filter === "private") {
      query = query.where("visibility", "==", "private");
    } else if (filter !== "all") {
      query = query.where("visibility", "==", "public");
    } else {
      query = query.where("visibility", "==", "public");
    }

    if (cursor) {
      const cursorDoc = await adminFirestore.doc(`activities/${cursor}`).get();
      if (cursorDoc.exists) {
        query = query.startAfter(cursorDoc);
      }
    }

    const snap = await query.get();
    const items = snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        type: "activity",
        userId: data.userId,
        userDisplayName: "Athlète",
        activity: { id: doc.id, ...data },
        createdAt: data.date?.toDate?.() ?? new Date(),
      };
    });

    const lastDoc = snap.docs[snap.docs.length - 1];
    const nextCursor = snap.docs.length === batchSize ? lastDoc?.id : undefined;

    return NextResponse.json({ items, nextCursor, hasMore: Boolean(nextCursor) });
  } catch (err) {
    console.error("[feed]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
