import type { NextRequest } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";

export async function getUidFromRequest(req: NextRequest): Promise<string | null> {
  const header = req.headers.get("authorization") ?? req.headers.get("Authorization");
  if (!header?.startsWith("Bearer ")) return null;
  try {
    const decoded = await adminAuth.verifyIdToken(header.slice(7));
    return decoded.uid;
  } catch {
    return null;
  }
}
