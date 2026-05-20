"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Calendar,
  Users,
  Trophy,
  BarChart2,
  Coins,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useCurrentUser } from "@/lib/hooks/useAuth";
import { UserAvatar } from "@/components/ui/avatar";
import { signOutUser } from "@/lib/firebase/auth";
import { useRouter } from "next/navigation";

const navItems = [
  { href: "/feed", icon: Home, label: "Fil d'actualité" },
  { href: "/events", icon: Calendar, label: "Événements" },
  { href: "/clubs", icon: Users, label: "Clubs" },
  { href: "/challenges", icon: Trophy, label: "Défis" },
  { href: "/stats", icon: BarChart2, label: "Statistiques" },
  { href: "/credits", icon: Coins, label: "Crédits" },
  { href: "/notifications", icon: Bell, label: "Notifications" },
  { href: "/settings", icon: Settings, label: "Paramètres" },
];

export function Sidebar() {
  const pathname = usePathname();
  const user = useCurrentUser();
  const router = useRouter();

  async function handleSignOut() {
    await signOutUser();
    router.push("/login");
  }

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-60 bg-[var(--surface)] border-r border-[var(--border)] z-40 p-4">
      {/* Logo */}
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="h-8 w-8 rounded-lg gradient-brand flex items-center justify-center">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold">
          <span className="text-[var(--primary)]">Athlr</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface-high)] hover:text-[var(--foreground)]"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.5 : 2} />
                {item.label}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="border-t border-[var(--border)] pt-4 mt-4 space-y-1">
          {/* Avatar → profil */}
          <Link href="/profile">
            <div className="flex items-center gap-3 px-2 py-2 rounded-[10px] hover:bg-[var(--surface-high)] transition-colors cursor-pointer">
              <UserAvatar
                src={user.profile.photoURL}
                name={`${user.profile.firstName} ${user.profile.lastName}`}
                className="h-8 w-8"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.profile.firstName} {user.profile.lastName}
                </p>
                <p className="text-xs text-[var(--muted)] truncate">
                  @{user.profile.username}
                </p>
              </div>
            </div>
          </Link>

          {/* Abonnement */}
          <Link href="/subscribe">
            <div className="flex items-center gap-3 px-3 py-2 rounded-[10px] hover:bg-[var(--surface-high)] transition-colors cursor-pointer">
              <CreditCard className="h-4 w-4 text-[var(--muted-foreground)]" />
              <span className="text-sm text-[var(--muted-foreground)]">Abonnement</span>
              {user.plan === "free" && (
                <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                  Upgrade
                </span>
              )}
            </div>
          </Link>

          {/* Déconnexion */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-[10px] text-sm text-[var(--muted-foreground)] hover:bg-[var(--surface-high)] hover:text-[var(--destructive)] transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Se déconnecter
          </button>
        </div>
      )}
    </aside>
  );
}
