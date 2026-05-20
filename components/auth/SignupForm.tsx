"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, AtSign } from "lucide-react";
import { signUpWithEmail, sendVerificationEmail } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialAuthButtons } from "./SocialAuthButtons";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { toast } from "sonner";

const schema = z.object({
  firstName: z.string().min(2, "Prénom requis"),
  lastName: z.string().min(2, "Nom requis"),
  username: z
    .string()
    .min(3, "Pseudo trop court")
    .max(20, "Pseudo trop long")
    .regex(/^[a-z0-9_]+$/, "Lettres minuscules, chiffres et _ uniquement"),
  email: z.string().email("Email invalide"),
  password: z
    .string()
    .min(8, "8 caractères minimum")
    .regex(/[A-Z]/, "1 majuscule requise")
    .regex(/[0-9]/, "1 chiffre requis"),
});

type FormData = z.infer<typeof schema>;

export function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      const { user } = await signUpWithEmail(data.email, data.password);

      // Create user document
      await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user.uid,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          username: data.username,
        }),
      });

      // Envoyer le mail de vérification
      await sendVerificationEmail(user);

      router.push("/verify-email");
    } catch {
      toast.error("Erreur lors de l'inscription. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <SocialAuthButtons mode="signup" />

      <div className="relative flex items-center">
        <div className="flex-1 border-t border-[var(--border)]" />
        <span className="px-4 text-xs text-[var(--muted)]">ou par email</span>
        <div className="flex-1 border-t border-[var(--border)]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
          <Input {...register("firstName")} placeholder="Prénom" leftIcon={<User className="h-4 w-4" />} error={errors.firstName?.message} />
          <Input {...register("lastName")} placeholder="Nom" error={errors.lastName?.message} />
        </motion.div>

        <motion.div variants={staggerItem}>
          <Input {...register("username")} placeholder="pseudo" leftIcon={<AtSign className="h-4 w-4" />} error={errors.username?.message} />
        </motion.div>

        <motion.div variants={staggerItem}>
          <Input {...register("email")} type="email" placeholder="Email" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} autoComplete="email" />
        </motion.div>

        <motion.div variants={staggerItem}>
          <Input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            leftIcon={<Lock className="h-4 w-4" />}
            rightIcon={
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-[var(--muted)]">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            error={errors.password?.message}
            autoComplete="new-password"
          />
        </motion.div>

        <motion.div variants={staggerItem}>
          <Button type="submit" className="w-full h-12" disabled={loading}>
            {loading ? (
              <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Créer mon compte"
            )}
          </Button>
        </motion.div>
      </form>

      <motion.p variants={staggerItem} className="text-center text-sm text-[var(--muted)]">
        Déjà un compte ?{" "}
        <Link href="/login" className="text-[var(--primary)] hover:underline font-medium">
          Se connecter
        </Link>
      </motion.p>
    </motion.div>
  );
}
