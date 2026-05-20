"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { signInWithEmail } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialAuthButtons } from "./SocialAuthButtons";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { toast } from "sonner";

const schema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    try {
      await signInWithEmail(data.email, data.password);
      router.push("/feed");
    } catch {
      toast.error("Email ou mot de passe incorrect");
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
      <SocialAuthButtons mode="signin" />

      <div className="relative flex items-center">
        <div className="flex-1 border-t border-[var(--border)]" />
        <span className="px-4 text-xs text-[var(--muted)]">ou par email</span>
        <div className="flex-1 border-t border-[var(--border)]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <motion.div variants={staggerItem}>
          <Input
            {...register("email")}
            type="email"
            placeholder="Email"
            leftIcon={<Mail className="h-4 w-4" />}
            error={errors.email?.message}
            autoComplete="email"
          />
        </motion.div>

        <motion.div variants={staggerItem}>
          <Input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            leftIcon={<Lock className="h-4 w-4" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            error={errors.password?.message}
            autoComplete="current-password"
          />
        </motion.div>

        <motion.div variants={staggerItem} className="text-right">
          <Link
            href="/forgot-password"
            className="text-sm text-[var(--primary)] hover:underline"
          >
            Mot de passe oublié ?
          </Link>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Button type="submit" className="w-full h-12" disabled={loading}>
            {loading ? (
              <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Se connecter"
            )}
          </Button>
        </motion.div>
      </form>

      <motion.p variants={staggerItem} className="text-center text-sm text-[var(--muted)]">
        Pas encore de compte ?{" "}
        <Link href="/signup" className="text-[var(--primary)] hover:underline font-medium">
          S&apos;inscrire
        </Link>
      </motion.p>
    </motion.div>
  );
}
