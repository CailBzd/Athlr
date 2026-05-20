import type { Metadata } from "next";
import { PricingCards } from "@/components/subscription/PricingCards";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = { title: "Abonnements" };

export default function SubscribePage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-xl font-bold">Abonnements</h1>
      </div>
      <div className="p-4">
        <FadeIn>
          <p className="text-[var(--muted-foreground)] text-sm mb-6 text-center">
            Choisis la formule qui correspond à ta pratique sportive.
          </p>
          <PricingCards />
          <p className="text-xs text-center text-[var(--muted)] mt-6">
            Sans engagement · Résiliation à tout moment · Paiement sécurisé Stripe
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
