import { NextRequest, NextResponse } from "next/server";
import { getStravaAuthUrl } from "@/lib/strava/client";

export async function GET(req: NextRequest) {
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/strava-callback`;
  const url = getStravaAuthUrl(redirectUri);
  return NextResponse.redirect(url);
}
