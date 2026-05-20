import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { adminFirestore } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY ?? "", { apiVersion: "2025-02-24.acacia" });
}

const PLAN_MAP: Record<string, string> = {
  price_premium_monthly: "premium",
  price_club_pro_monthly: "club_pro",
};

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("[stripe/webhook] Invalid signature", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        if (!userId) break;

        if (session.mode === "payment") {
          // Credit purchase
          const credits = Number(session.metadata?.credits ?? 0);
          if (credits > 0) {
            const userRef = adminFirestore.doc(`users/${userId}`);
            await Promise.all([
              userRef.update({
                "credits.balance": FieldValue.increment(credits),
                "credits.totalEarned": FieldValue.increment(credits),
              }),
              adminFirestore.collection(`users/${userId}/creditTransactions`).add({
                type: "purchased",
                amount: credits,
                description: `Achat de ${credits} crédits`,
                createdAt: FieldValue.serverTimestamp(),
              }),
            ]);
          }
        }
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const userId = sub.metadata?.userId;
        if (!userId) break;

        const priceId = sub.items.data[0]?.price.id;
        const plan = PLAN_MAP[priceId ?? ""] ?? "free";

        await adminFirestore.doc(`users/${userId}`).update({
          plan,
          "subscription.stripeId": sub.id,
          "subscription.status": sub.status,
          "subscription.currentPeriodEnd": new Date((sub as unknown as { current_period_end: number }).current_period_end * 1000),
          updatedAt: FieldValue.serverTimestamp(),
        });
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        const userId = sub.metadata?.userId;
        if (!userId) break;

        await adminFirestore.doc(`users/${userId}`).update({
          plan: "free",
          "subscription.status": "cancelled",
          updatedAt: FieldValue.serverTimestamp(),
        });
        break;
      }
    }
  } catch (err) {
    console.error("[stripe/webhook] Handler error", err);
  }

  return NextResponse.json({ received: true });
}
