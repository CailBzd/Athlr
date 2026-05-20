"use client";

export const dynamic = "force-dynamic";

import { Suspense } from "react";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import { slideUp } from "@/lib/motion/variants";
import { Button } from "@/components/ui/button";
import { waitForCurrentUser } from "@/lib/firebase/auth";

function StravaCallbackContent() {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error || !code) {
      setStatus("error");
      return;
    }

    waitForCurrentUser().then((user) =>
      user ? user.getIdToken() : Promise.resolve(null)
    ).then((idToken) =>
      fetch("/api/strava/callback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        body: JSON.stringify({ code }),
      })
    )
      .then((res) => {
        if (!res.ok) throw new Error();
        setStatus("success");
        setTimeout(() => router.push("/feed"), 1500);
      })
      .catch(() => setStatus("error"));
  }, [searchParams, router]);

  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate="visible"
      className="text-center space-y-4"
    >
      {status === "loading" && (
        <>
          <div className="h-16 w-16 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="text-lg font-semibold">Connexion à Strava...</h2>
          <p className="text-sm text-[var(--muted)]">Synchronisation de tes activités en cours</p>
        </>
      )}
      {status === "success" && (
        <>
          <CheckCircle className="h-16 w-16 text-[var(--success)] mx-auto" />
          <h2 className="text-lg font-semibold">Strava connecté !</h2>
          <p className="text-sm text-[var(--muted)]">Tes activités sont en cours d&apos;import.</p>
        </>
      )}
      {status === "error" && (
        <>
          <XCircle className="h-16 w-16 text-[var(--destructive)] mx-auto" />
          <h2 className="text-lg font-semibold">Connexion annulée</h2>
          <p className="text-sm text-[var(--muted)]">Tu peux connecter Strava plus tard dans les paramètres.</p>
          <Button onClick={() => router.push("/feed")}>Continuer</Button>
        </>
      )}
    </motion.div>
  );
}

export default function StravaCallbackPage() {
  return (
    <Suspense fallback={
      <div className="text-center">
        <div className="h-16 w-16 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    }>
      <StravaCallbackContent />
    </Suspense>
  );
}
