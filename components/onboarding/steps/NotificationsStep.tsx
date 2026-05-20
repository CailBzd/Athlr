"use client";

import { motion } from "framer-motion";
import { Bell, Calendar, Heart, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { requestNotificationPermission } from "@/lib/firebase/messaging";
import { useAppStore } from "@/lib/stores/appStore";

export function NotificationsStep({ onFinish }: { onFinish: () => void }) {
  const setFcmToken = useAppStore((s) => s.setFcmToken);

  async function enableNotifications() {
    const token = await requestNotificationPermission();
    if (token) setFcmToken(token);
    onFinish();
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-col flex-1 items-center justify-center gap-6 text-center"
    >
      <motion.div
        variants={staggerItem}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
        className="h-20 w-20 rounded-2xl gradient-brand flex items-center justify-center shadow-glow"
      >
        <Bell className="h-10 w-10 text-white" />
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-2">
        <h2 className="text-2xl font-bold">Reste dans la boucle</h2>
        <p className="text-[var(--muted-foreground)] text-sm leading-relaxed max-w-xs">
          Reçois des notifications pour ne jamais rater un événement ou les kudos de tes amis.
        </p>
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs space-y-3">
        {[
          { icon: Heart, label: "Kudos et commentaires" },
          { icon: Calendar, label: "Rappels d'événements" },
          { icon: Trophy, label: "Tes défis et classements" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-left">
            <div className="h-9 w-9 rounded-[10px] bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
              <Icon className="h-4 w-4 text-[var(--primary)]" />
            </div>
            <span className="text-sm text-[var(--foreground)]">{label}</span>
          </div>
        ))}
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-xs space-y-3">
        <Button onClick={enableNotifications} className="w-full h-12">
          Activer les notifications
        </Button>
        <Button variant="ghost" onClick={onFinish} className="w-full h-12 text-[var(--muted)]">
          Non merci
        </Button>
      </motion.div>
    </motion.div>
  );
}
