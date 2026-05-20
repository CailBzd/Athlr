import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";

interface Params { params: Promise<{ id: string }> }

export async function GET(_: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const snap = await adminFirestore.doc(`challenges/${id}`).get();
    if (!snap.exists) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const data = snap.data()!;
    return NextResponse.json({
      id: snap.id, ...data,
      startDate: data.startDate?.toDate?.()?.toISOString(),
      endDate: data.endDate?.toDate?.()?.toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
