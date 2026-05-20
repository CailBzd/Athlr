import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminFirestore } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

async function getUserIdFromRequest(req: NextRequest): Promise<string | null> {
  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  try {
    const decoded = await adminAuth.verifyIdToken(auth.slice(7));
    return decoded.uid;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const uid = await getUserIdFromRequest(req);
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const doc = await adminFirestore.doc(`users/${uid}`).get();
  if (!doc.exists) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(doc.data());
}

export async function PATCH(req: NextRequest) {
  const uid = await getUserIdFromRequest(req);
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  // Vérification d'unicité du pseudo
  if (body.profile?.username) {
    const username = body.profile.username as string;
    if (!/^[a-z0-9_]{3,30}$/.test(username)) {
      return NextResponse.json({ error: "Format de pseudo invalide" }, { status: 400 });
    }
    const existing = await adminFirestore
      .collection("users")
      .where("profile.username", "==", username)
      .limit(1)
      .get();
    if (!existing.empty && existing.docs[0].id !== uid) {
      return NextResponse.json({ error: "Ce pseudo est déjà pris" }, { status: 409 });
    }
  }

  // Whitelist updatable fields
  const allowed = ["profile", "settings"];
  const update: Record<string, unknown> = { updatedAt: FieldValue.serverTimestamp() };

  for (const key of allowed) {
    if (body[key] !== undefined) {
      if (typeof body[key] === "object" && !Array.isArray(body[key])) {
        for (const [subKey, val] of Object.entries(body[key])) {
          update[`${key}.${subKey}`] = val;
        }
      } else {
        update[key] = body[key];
      }
    }
  }

  await adminFirestore.doc(`users/${uid}`).update(update);
  const updated = await adminFirestore.doc(`users/${uid}`).get();
  return NextResponse.json(updated.data());
}

export async function DELETE(req: NextRequest) {
  const uid = await getUserIdFromRequest(req);
  if (!uid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Delete user data
  await adminFirestore.doc(`users/${uid}`).delete();
  await adminAuth.deleteUser(uid);

  return NextResponse.json({ success: true });
}
