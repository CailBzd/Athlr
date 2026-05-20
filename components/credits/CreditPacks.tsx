"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { CREDIT_PACKS } from "@/types/credits";
import { toast } from "sonner";

export function CreditPacks() {
  const [loading, setLoading] = useState<string | null>(null);

  async function handleBuy(packId: string) {
    setLoading(packId);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else toast.error("Erreur lors de la création du paiement");
    } catch {
      toast.error("Erreur. Réessaie dans un instant.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
      {CREDIT_PACKS.map((pack) => (
        <motion.div
          key={pack.id}
          variants={staggerItem}
          className={`relative bg-[var(--surface)] border rounded-[14px] p-4 flex items-center gap-4 ${
            pack.popular ? "border-[var(--primary)]" : "border-[var(--border)]"
          }`}
        >
          {pack.popular && (
            <div className="absolute -top-2.5 left-4">
              <Badge className="text-[10px]">Populaire</Badge>
            </div>
          )}

          <div className="h-12 w-12 rounded-[12px] gradient-fire flex flex-col items-center justify-center shrink-0">
            <Zap className="h-4 w-4 text-white" />
            <span className="text-white text-xs font-bold">{pack.credits + (pack.bonus ?? 0)}</span>
          </div>

          <div className="flex-1">
            <p className="font-semibold">
              {pack.credits} crédits
              {pack.bonus && (
                <span className="text-[var(--success)] ml-1.5 text-sm">+{pack.bonus} bonus</span>
              )}
            </p>
            <p className="text-xs text-[var(--muted)]">
              {((pack.price / (pack.credits + (pack.bonus ?? 0))) * 100).toFixed(0)} cts/crédit
            </p>
          </div>

          <div className="text-right shrink-0">
            <Button
              size="sm"
              onClick={() => handleBuy(pack.id)}
              disabled={Boolean(loading)}
              variant={pack.popular ? "default" : "outline"}
            >
              {loading === pack.id ? (
                <div className="h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                `${pack.price.toFixed(2)} €`
              )}
            </Button>
          </div>
        </motion.div>
      ))}

      <p className="text-xs text-center text-[var(--muted)] pt-2">
        Paiement sécurisé par Stripe · Les crédits n'expirent pas
      </p>
    </motion.div>
  );
}
