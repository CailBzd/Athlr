import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { adminFirestore } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";
import { rateLimit, ipFromRequest } from "@/lib/api/rateLimit";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY ?? "", { apiVersion: "2025-02-24.acacia" });
}

const PLAN_MAP: Record<string, string> = {
  price_premium_monthly: "premium",
  price_club_pro_monthly: "club_pro",
};

async function alreadyProcessed(eventId: string): Promise<boolean> {
  const ref = adminFirestore.doc(`stripeEvents/${eventId}`);
  const snap = await ref.get();
  if (snap.exists) return true;
  await ref.set({ processedAt: FieldValue.serverTimestamp() });
  return false;
}

export async function POST(req: NextRequest) {
  const rl = rateLimit(`stripe-webhook:${ipFromRequest(req)}`, { limit: 120, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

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

  if (await alreadyProcessed(event.id)) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        if (!userId) break;

        if (session.mode === "payment") {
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
                stripeSessionId: session.id,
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
        const currentPeriodEnd = new Date(
          (sub as unknown as { current_period_end: number }).current_period_end * 1000
        );

        await adminFirestore.doc(`users/${userId}`).update({
          plan,
          subscription: {
            stripeId: sub.id,
            status: sub.status,
            priceId: priceId ?? null,
            currentPeriodEnd,
            cancelAtPeriodEnd: sub.cancel_at_period_end ?? false,
          },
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

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const userId = (invoice as unknown as { subscription_details?: { metadata?: { userId?: string } } })
          .subscription_details?.metadata?.userId;
        if (!userId) break;

        await adminFirestore.doc(`users/${userId}`).update({
          "subscription.status": "past_due",
          updatedAt: FieldValue.serverTimestamp(),
        });
        break;
      }
    }
  } catch (err) {
    console.error("[stripe/webhook] Handler error", err);
    return NextResponse.json({ error: "Handler error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
