import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { adminAuth } from "@/lib/firebase/admin";
import { CREDIT_PACKS } from "@/types/credits";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY ?? "", { apiVersion: "2025-02-24.acacia" });
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const idToken = authHeader?.replace("Bearer ", "");
    if (!idToken) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decoded = await adminAuth.verifyIdToken(idToken);
    const { packId } = await req.json();

    const pack = CREDIT_PACKS.find((p) => p.id === packId);
    if (!pack) return NextResponse.json({ error: "Invalid pack" }, { status: 400 });

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: `${pack.credits + (pack.bonus ?? 0)} crédits Athlr`,
              description: pack.bonus ? `${pack.credits} crédits + ${pack.bonus} bonus` : undefined,
            },
            unit_amount: Math.round(pack.price * 100),
          },
          quantity: 1,
        },
      ],
      metadata: { userId: decoded.uid, packId, credits: String(pack.credits + (pack.bonus ?? 0)) },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/credits?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/credits`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[stripe/checkout]", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
