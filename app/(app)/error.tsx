"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Athlr] Page error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-8 text-center">
      <p className="text-4xl">⚠️</p>
      <h2 className="text-lg font-semibold">Une erreur s&apos;est produite</h2>
      <p className="text-sm text-[var(--muted)] max-w-sm">{error.message}</p>
      <Button onClick={reset} variant="outline" size="sm">
        Réessayer
      </Button>
    </div>
  );
}
