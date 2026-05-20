import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { adminAuth } from "@/lib/firebase/admin";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY ?? "", { apiVersion: "2025-02-24.acacia" });
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");
    if (!idToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(idToken);
    const { priceId } = await req.json();

    if (!priceId) return NextResponse.json({ error: "Price ID required" }, { status: 400 });

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      metadata: { userId: decoded.uid },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscribe?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`,
      subscription_data: { metadata: { userId: decoded.uid } },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[stripe/subscribe]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
