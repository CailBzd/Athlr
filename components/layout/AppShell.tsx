"use client";

import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { PageTransition } from "@/components/motion/PageTransition";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh flex">
      <Sidebar />
      <main className="flex-1 lg:ml-60 min-h-dvh">
        <PageTransition>
          <div className="mb-nav lg:mb-0">{children}</div>
        </PageTransition>
      </main>
      <BottomNav />
    </div>
  );
}
