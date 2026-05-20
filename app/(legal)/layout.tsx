import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="sticky top-0 z-10 bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/feed" className="flex items-center gap-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Retour</span>
          </Link>
          <div className="flex items-center gap-2 ml-auto">
            <div className="h-6 w-6 rounded-md gradient-brand flex items-center justify-center">
              <Zap className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-[var(--primary)]">Athlr</span>
          </div>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-10">
        {children}
      </main>
      <footer className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--muted)]">
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/cgu" className="hover:text-[var(--foreground)] transition-colors">CGU</Link>
          <Link href="/confidentialite" className="hover:text-[var(--foreground)] transition-colors">Confidentialité</Link>
          <Link href="/mentions-legales" className="hover:text-[var(--foreground)] transition-colors">Mentions légales</Link>
          <Link href="/cookies" className="hover:text-[var(--foreground)] transition-colors">Cookies</Link>
        </div>
        <p className="mt-3">© {new Date().getFullYear()} Athlr. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
