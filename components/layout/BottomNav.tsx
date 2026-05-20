"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Calendar, Plus, User, Users } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/feed", icon: Home, label: "Accueil" },
  { href: "/events", icon: Calendar, label: "Événements" },
  { href: "/events/create", icon: Plus, label: "Créer", highlight: true },
  { href: "/clubs", icon: Users, label: "Clubs" },
  { href: "/profile", icon: User, label: "Profil" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--border)] pb-safe lg:hidden">
      <ul className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          if (item.highlight) {
            return (
              <li key={item.href}>
                <Link href={item.href} aria-label={item.label}>
                  <motion.div
                    whileTap={{ scale: 0.85 }}
                    className="flex items-center justify-center h-12 w-12 rounded-full gradient-brand shadow-glow"
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2.5} />
                  </motion.div>
                </Link>
              </li>
            );
          }

          return (
            <li key={item.href} className="relative">
              <Link href={item.href} aria-label={item.label}>
                <motion.div
                  whileTap={{ scale: 0.85 }}
                  className={cn(
                    "flex flex-col items-center gap-1 px-3 py-1 rounded-[10px] transition-colors",
                    isActive
                      ? "text-[var(--primary)]"
                      : "text-[var(--muted)]"
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="bottomNavIndicator"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full bg-[var(--primary)]"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
