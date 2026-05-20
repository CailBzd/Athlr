import { NextRequest, NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase/admin";
import type { User } from "@/types";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;

  const snapshot = await adminFirestore
    .collection("users")
    .where("profile.username", "==", username)
    .limit(1)
    .get();

  if (snapshot.empty) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const data = snapshot.docs[0].data() as User;

  // Return only public fields
  const publicProfile = {
    uid: data.uid,
    plan: data.plan,
    profile: {
      firstName: data.profile.firstName,
      lastName: data.profile.lastName,
      username: data.profile.username,
      bio: data.profile.bio,
      photoURL: data.profile.photoURL,
      city: data.profile.city,
      sports: data.profile.sports,
    },
    stats: data.stats,
    createdAt: data.createdAt,
  };

  // Hide private data if privacy is set
  if (data.settings?.privacy === "private") {
    return NextResponse.json({ error: "Private profile" }, { status: 403 });
  }

  return NextResponse.json(publicProfile);
}
