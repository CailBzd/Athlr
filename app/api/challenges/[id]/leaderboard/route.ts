import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";

interface Params { params: Promise<{ id: string }> }

export async function GET(_: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    const snap = await adminFirestore
      .collection(`challenges/${id}/participants`)
      .orderBy("progress", "desc")
      .limit(50)
      .get();

    const entries = snap.docs.map((doc, index) => ({
      rank: index + 1,
      userId: doc.id,
      displayName: doc.data().displayName ?? "Athlète",
      photoURL: doc.data().photoURL,
      progress: doc.data().progress ?? 0,
      completed: Boolean(doc.data().completedAt),
    }));

    return NextResponse.json(entries);
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
