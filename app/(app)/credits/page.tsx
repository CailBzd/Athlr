"use client";

import { useState } from "react";
import { Zap, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { CreditBalance } from "@/components/credits/CreditBalance";
import { CreditPacks } from "@/components/credits/CreditPacks";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerList, StaggerItem } from "@/components/motion/StaggerList";
import { useCreditHistory } from "@/lib/hooks/useCredits";
import { useCurrentUser } from "@/lib/hooks/useAuth";
import { formatRelativeTime } from "@/lib/utils/format";

export default function CreditsPage() {
  const user = useCurrentUser();
  const { data: history } = useCreditHistory();
  const [buyOpen, setBuyOpen] = useState(false);

  return (
    <FadeIn className="max-w-xl mx-auto">
      <div className="sticky top-0 z-30 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)] px-4 py-3">
        <h1 className="text-xl font-bold">Crédits</h1>
      </div>

      <div className="p-4 space-y-5">
        <CreditBalance
          balance={user?.credits.balance ?? 0}
          totalEarned={user?.credits.totalEarned ?? 0}
          onBuy={() => setBuyOpen(true)}
        />

        {/* How to earn */}
        <div className="bg-[var(--surface)] rounded-[14px] p-4 border border-[var(--border)]">
          <h3 className="font-semibold mb-3 text-sm">Comment gagner des crédits</h3>
          <div className="space-y-2 text-sm text-[var(--muted-foreground)]">
            {[
              ["🏃", "Enregistrer une activité", "+1 crédit"],
              ["🏆", "Compléter un défi", "+3 crédits"],
              ["📅", "Participer à un événement", "+1 crédit"],
              ["👥", "Inviter un ami", "+5 crédits"],
            ].map(([emoji, label, reward]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="flex items-center gap-2">{emoji} {label}</span>
                <span className="text-[var(--success)] font-medium">{reward}</span>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div>
          <h3 className="font-semibold mb-3">Historique</h3>
          {!history?.length ? (
            <p className="text-sm text-[var(--muted)] text-center py-8">Aucune transaction</p>
          ) : (
            <StaggerList className="space-y-2">
              {history.map((tx) => (
                <StaggerItem key={tx.id}>
                  <div className="flex items-center gap-3 p-3 rounded-[12px] bg-[var(--surface)]">
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${tx.amount > 0 ? "bg-[var(--success)]/10" : "bg-[var(--destructive)]/10"}`}>
                      {tx.amount > 0
                        ? <ArrowDownLeft className="h-4 w-4 text-[var(--success)]" />
                        : <ArrowUpRight className="h-4 w-4 text-[var(--destructive)]" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{tx.description}</p>
                      <p className="text-xs text-[var(--muted)]">{formatRelativeTime(tx.createdAt)}</p>
                    </div>
                    <p className={`font-semibold ${tx.amount > 0 ? "text-[var(--success)]" : "text-[var(--destructive)]"}`}>
                      {tx.amount > 0 ? "+" : ""}{tx.amount}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerList>
          )}
        </div>
      </div>

      {/* Buy sheet */}
      <Sheet open={buyOpen} onOpenChange={setBuyOpen}>
        <SheetContent side="bottom" className="max-h-[85dvh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-[var(--primary)]" /> Acheter des crédits
            </SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-6 mt-4">
            <CreditPacks />
          </div>
        </SheetContent>
      </Sheet>
    </FadeIn>
  );
}
