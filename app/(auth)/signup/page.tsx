import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = { title: "Inscription" };

export default function SignupPage() {
  return (
    <div>
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold">Crée ton compte</h2>
        <p className="text-sm text-[var(--muted)] mt-1">Rejoins la communauté sportive</p>
      </div>
      <SignupForm />
    </div>
  );
}
