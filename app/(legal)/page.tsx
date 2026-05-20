import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Shield, Info, Cookie } from "lucide-react";

export const metadata: Metadata = {
  title: "Documents légaux — Athlr",
};

const docs = [
  {
    href: "/cgu",
    icon: FileText,
    title: "Conditions Générales d'Utilisation",
    desc: "Règles d'utilisation de la plateforme Athlr, droits et obligations des utilisateurs.",
  },
  {
    href: "/confidentialite",
    icon: Shield,
    title: "Politique de confidentialité",
    desc: "Comment nous collectons, utilisons et protégeons vos données personnelles (RGPD).",
  },
  {
    href: "/mentions-legales",
    icon: Info,
    title: "Mentions légales",
    desc: "Informations légales sur l'éditeur, l'hébergeur et la propriété intellectuelle.",
  },
  {
    href: "/cookies",
    icon: Cookie,
    title: "Politique de cookies",
    desc: "Utilisation des cookies et traceurs sur la plateforme Athlr.",
  },
];

export default function LegalIndexPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Documents légaux</h1>
      <p className="text-[var(--muted)] mb-8">
        Retrouvez ici tous les documents légaux relatifs à l&apos;utilisation de la plateforme Athlr.
      </p>

      <div className="grid gap-4">
        {docs.map((doc) => (
          <Link
            key={doc.href}
            href={doc.href}
            className="flex items-start gap-4 p-5 bg-[var(--surface)] border border-[var(--border)] rounded-[14px] hover:border-[var(--primary)]/50 hover:bg-[var(--surface-high)] transition-colors group"
          >
            <div className="h-10 w-10 rounded-[10px] bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
              <doc.icon className="h-5 w-5 text-[var(--primary)]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold group-hover:text-[var(--primary)] transition-colors">
                {doc.title}
              </h2>
              <p className="text-xs text-[var(--muted)] mt-1">{doc.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <p className="text-xs text-[var(--muted)] mt-8 text-center">
        Pour toute question : <a href="mailto:contact@athlr.app" className="text-[var(--primary)] hover:underline">contact@athlr.app</a>
      </p>
    </div>
  );
}
