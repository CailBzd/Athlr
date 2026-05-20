import { Zap } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-6 bg-[var(--background)]">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-10">
        <div className="h-14 w-14 rounded-2xl gradient-brand flex items-center justify-center shadow-glow">
          <Zap className="h-7 w-7 text-white" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--primary)]">Athlr</h1>
          <p className="text-xs text-[var(--muted)]">Come On, Let&apos;s Move Together!</p>
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}
