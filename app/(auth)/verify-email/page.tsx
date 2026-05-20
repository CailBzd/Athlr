"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, RefreshCw, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { slideUp, staggerContainer, staggerItem } from "@/lib/motion/variants";
import { sendVerificationEmail, signOutUser, waitForCurrentUser } from "@/lib/firebase/auth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function VerifyEmailPage() {
  const [resending, setResending] = useState(false);
  const [checking, setChecking] = useState(false);
  const router = useRouter();

  async function resend() {
    setResending(true);
    try {
      const user = await waitForCurrentUser();
      if (!user) { router.push("/login"); return; }
      await sendVerificationEmail(user);
      toast.success("Email renvoyé !");
    } catch {
      toast.error("Impossible d'envoyer l'email. Réessaie dans quelques secondes.");
    } finally {
      setResending(false);
    }
  }

  async function checkVerified() {
    setChecking(true);
    try {
      const user = await waitForCurrentUser();
      if (!user) { router.push("/login"); return; }
      await user.reload();
      if (user.emailVerified) {
        router.push("/onboarding");
      } else {
        toast.info("Email pas encore vérifié. Clique sur le lien dans ta boîte mail.");
      }
    } finally {
      setChecking(false);
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6 text-center"
    >
      <motion.div variants={slideUp} className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
          <Mail className="h-10 w-10 text-[var(--primary)]" />
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-2">
        <h2 className="text-xl font-bold">Vérifie ton email</h2>
        <p className="text-sm text-[var(--muted)]">
          On t&apos;a envoyé un lien de confirmation. Clique dessus pour activer ton compte.
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-3">
        <Button onClick={checkVerified} disabled={checking} className="w-full">
          {checking ? (
            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "J'ai vérifié mon email"
          )}
        </Button>

        <Button
          variant="ghost"
          onClick={resend}
          disabled={resending}
          className="w-full text-[var(--muted)]"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          {resending ? "Envoi..." : "Renvoyer l'email"}
        </Button>
      </motion.div>

      <motion.div variants={staggerItem}>
        <button
          onClick={() => signOutUser().then(() => router.push("/login"))}
          className="flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--foreground)] mx-auto transition-colors"
        >
          <LogOut className="h-3 w-3" />
          Changer de compte
        </button>
      </motion.div>
    </motion.div>
  );
}
