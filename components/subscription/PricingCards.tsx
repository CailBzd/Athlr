"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { toast } from "sonner";

const plans = [
  {
    id: "free",
    name: "Gratuit",
    price: 0,
    description: "Pour découvrir Athlr",
    stripePriceId: null,
    features: [
      "Sync Strava illimitée",
      "10 participations/mois",
      "50 amis, 3 clubs",
      "5 défis rejoints",
      "Stats 30 derniers jours",
      "Notifications push",
    ],
    unavailable: [
      "Créer des événements",
      "Statistiques complètes",
      "Export CSV/GPX",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 6.99,
    description: "Pour les athlètes actifs",
    stripePriceId: "price_premium_monthly",
    popular: true,
    features: [
      "Tout du gratuit",
      "Participations illimitées",
      "5 crédits création/mois",
      "Amis, clubs, défis illimités",
      "Historique complet",
      "Graphiques de progression",
      "Segments Strava importés",
      "Événements récurrents",
      "Export CSV / GPX",
      "Badge Premium animé",
      "Support prioritaire",
    ],
    unavailable: [],
  },
  {
    id: "club_pro",
    name: "Club Pro",
    price: 19.99,
    description: "Pour les clubs et organisations",
    stripePriceId: "price_club_pro_monthly",
    features: [
      "Tout du Premium",
      "Crédits illimités",
      "Caisse commune club",
      "Dashboard admin club",
      "Communication de masse",
      "Page club vérifiée",
      "Classements avancés",
      "Export comptable CSV",
      "Support dédié",
    ],
    unavailable: [],
  },
];

interface PricingCardsProps {
  currentPlan?: string;
}

export function PricingCards({ currentPlan = "free" }: PricingCardsProps) {
  const [loading, setLoading] = useState<string | null>(null);

  async function handleSubscribe(planId: string, stripePriceId: string | null) {
    if (!stripePriceId || planId === currentPlan) return;
    setLoading(planId);
    try {
      const res = await fetch("/api/stripe/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: stripePriceId }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else toast.error("Erreur lors de la création de l'abonnement");
    } catch {
      toast.error("Erreur. Réessaie dans un instant.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid gap-4 md:grid-cols-3"
    >
      {plans.map((plan) => {
        const isCurrent = plan.id === currentPlan;

        return (
          <motion.div
            key={plan.id}
            variants={staggerItem}
            className={`relative bg-[var(--surface)] border rounded-[18px] p-5 flex flex-col ${
              plan.popular
                ? "border-[var(--primary)] shadow-[var(--shadow-glow)]"
                : "border-[var(--border)]"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="shadow-md">Recommandé</Badge>
              </div>
            )}

            <div className="mb-4">
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <p className="text-xs text-[var(--muted)] mt-0.5">{plan.description}</p>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-3xl font-bold">{plan.price === 0 ? "Gratuit" : `${plan.price}€`}</span>
                {plan.price > 0 && <span className="text-sm text-[var(--muted)] mb-1">/mois</span>}
              </div>
            </div>

            <ul className="space-y-2 flex-1 mb-5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-[var(--success)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
              {plan.unavailable.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--muted)] line-through">
                  <span className="h-4 w-4 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => handleSubscribe(plan.id, plan.stripePriceId)}
              disabled={isCurrent || Boolean(loading) || plan.price === 0}
              variant={plan.popular ? "default" : "outline"}
              className="w-full"
            >
              {loading === plan.id ? (
                <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : isCurrent ? (
                "Plan actuel"
              ) : plan.price === 0 ? (
                "Gratuit"
              ) : (
                `Passer à ${plan.name}`
              )}
            </Button>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
