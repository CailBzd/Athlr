import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <div>
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold">Content de te revoir !</h2>
        <p className="text-sm text-[var(--muted)] mt-1">Connecte-toi à ton compte Athlr</p>
      </div>
      <LoginForm />
    </div>
  );
}
