import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";
import { getUidFromRequest } from "@/lib/api/auth";

interface Params {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const uid = await getUidFromRequest(req);
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const read = Boolean(body?.read ?? true);

  await adminFirestore.doc(`notifications/${uid}/items/${id}`).update({ read });
  return NextResponse.json({ success: true });
}
