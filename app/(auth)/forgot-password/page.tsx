"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import { resetPassword } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { slideUp } from "@/lib/motion/variants";

const schema = z.object({ email: z.string().email("Email invalide") });
type FormData = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    try {
      await resetPassword(data.email);
      setSent(true);
    } catch {
      toast.error("Erreur. Vérifiez l'email saisi.");
    }
  }

  if (sent) {
    return (
      <motion.div variants={slideUp} initial="hidden" animate="visible" className="text-center space-y-4">
        <CheckCircle className="h-16 w-16 text-[var(--success)] mx-auto" />
        <h2 className="text-xl font-bold">Email envoyé !</h2>
        <p className="text-sm text-[var(--muted)]">
          Consulte ta boîte mail et suis les instructions pour réinitialiser ton mot de passe.
        </p>
        <Link href="/login">
          <Button variant="outline" className="w-full">
            Retour à la connexion
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold">Mot de passe oublié ?</h2>
        <p className="text-sm text-[var(--muted)] mt-1">
          Entre ton email et on t&apos;envoie un lien de réinitialisation.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          {...register("email")}
          type="email"
          placeholder="Email"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          autoComplete="email"
        />
        <Button type="submit" className="w-full h-12" disabled={isSubmitting}>
          {isSubmitting ? (
            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "Envoyer le lien"
          )}
        </Button>
      </form>

      <Link href="/login" className="flex items-center justify-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
        <ArrowLeft className="h-4 w-4" />
        Retour à la connexion
      </Link>
    </div>
  );
}
