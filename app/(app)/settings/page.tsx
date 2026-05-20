"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { User, Shield, Bell, Palette, Trash2, Save, Plus, X } from "lucide-react";
import type { Sport } from "@/types";
import { useCurrentUser } from "@/lib/hooks/useAuth";
import { getIdToken } from "@/lib/firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { staggerContainer, staggerItem, fadeIn } from "@/lib/motion/variants";

const profileSchema = z.object({
  firstName: z.string().min(1, "Prénom requis"),
  lastName: z.string().min(1, "Nom requis"),
  username: z.string().min(3, "3 caractères minimum").regex(/^[a-z0-9_]+$/, "Lettres minuscules, chiffres et _ uniquement"),
  bio: z.string().max(160, "160 caractères maximum").optional(),
  city: z.string().optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

const SPORTS: Sport[] = ["running", "cycling", "swimming", "hiking", "triathlon", "rowing", "skiing", "yoga", "crossfit", "other"];
const LEVELS = ["beginner", "intermediate", "advanced", "elite"] as const;
const LEVEL_LABELS: Record<string, string> = { beginner: "Débutant", intermediate: "Intermédiaire", advanced: "Avancé", elite: "Élite" };
const SPORT_LABELS: Record<string, string> = { running: "Course", cycling: "Vélo", swimming: "Natation", hiking: "Randonnée", triathlon: "Triathlon", trail: "Trail", rowing: "Aviron", skiing: "Ski", yoga: "Yoga", crossfit: "CrossFit" };

export default function SettingsPage() {
  const user = useCurrentUser();
  const [activeTab, setActiveTab] = useState<"profile" | "sports" | "privacy" | "notifications" | "appearance" | "account">("profile");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [sports, setSports] = useState(user?.profile?.sports ?? []);
  const [privacy, setPrivacy] = useState(user?.settings?.privacy ?? "public");
  const [notifs, setNotifs] = useState(user?.settings?.notifications ?? { push: true, email: true, kudos: true, comments: true, events: true, challenges: true });
  const [theme, setTheme] = useState(user?.settings?.theme ?? "dark");

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      firstName: user?.profile?.firstName ?? "",
      lastName: user?.profile?.lastName ?? "",
      username: user?.profile?.username ?? "",
      bio: user?.profile?.bio ?? "",
      city: user?.profile?.city ?? "",
    },
  });

  if (!user) return <div className="flex items-center justify-center min-h-screen"><div className="h-8 w-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" /></div>;

  async function save(data: Record<string, unknown>) {
    setSaving(true);
    setSaveError(null);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setSaveError(json.error ?? "Une erreur est survenue");
        return;
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  const tabs = [
    { id: "profile", label: "Profil", icon: User },
    { id: "sports", label: "Sports", icon: User },
    { id: "privacy", label: "Confidentialité", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Apparence", icon: Palette },
    { id: "account", label: "Compte", icon: Trash2 },
  ] as const;

  return (
    <div className="min-h-screen bg-[var(--background)] pb-24 lg:pb-8">
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <motion.h1
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="text-2xl font-bold mb-6"
        >
          Paramètres
        </motion.h1>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                activeTab === tab.id
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              )}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <motion.form
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit((data) => save({ profile: data }))}
            className="space-y-4"
          >
            <motion.div variants={staggerItem} className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Prénom</label>
                <Input {...register("firstName")} placeholder="Jean" />
                {errors.firstName && <p className="text-xs text-[var(--destructive)] mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Nom</label>
                <Input {...register("lastName")} placeholder="Dupont" />
                {errors.lastName && <p className="text-xs text-[var(--destructive)] mt-1">{errors.lastName.message}</p>}
              </div>
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Nom d&apos;utilisateur</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">@</span>
                <Input {...register("username")} className="pl-7" placeholder="jean_dupont" />
              </div>
              {errors.username && <p className="text-xs text-[var(--destructive)] mt-1">{errors.username.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Bio</label>
              <textarea
                {...register("bio")}
                rows={3}
                placeholder="Parle de toi en quelques mots..."
                className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-[10px] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50"
              />
              {errors.bio && <p className="text-xs text-[var(--destructive)] mt-1">{errors.bio.message}</p>}
            </motion.div>

            <motion.div variants={staggerItem}>
              <label className="text-sm font-medium mb-1.5 block">Ville</label>
              <Input {...register("city")} placeholder="Paris" />
            </motion.div>

            <motion.div variants={staggerItem} className="space-y-2">
              {saveError && <p className="text-xs text-[var(--destructive)] text-center">{saveError}</p>}
              <Button type="submit" disabled={saving} className="w-full">
                {saving ? "Enregistrement..." : saved ? "✓ Enregistré !" : <><Save className="h-4 w-4 mr-2" />Enregistrer</>}
              </Button>
            </motion.div>
          </motion.form>
        )}

        {/* Sports Tab */}
        {activeTab === "sports" && (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            <motion.p variants={staggerItem} className="text-sm text-[var(--muted)]">
              Sélectionne jusqu&apos;à 5 sports et ton niveau pour chacun.
            </motion.p>

            <motion.div variants={staggerItem} className="space-y-2">
              {sports.map((s, i) => (
                <div key={i} className="flex items-center gap-2 bg-[var(--surface)] rounded-[10px] p-3">
                  <span className="flex-1 text-sm font-medium">{SPORT_LABELS[s.sport] ?? s.sport}</span>
                  <select
                    value={s.level}
                    onChange={(e) => {
                      const updated = [...sports];
                      updated[i] = { ...updated[i], level: e.target.value as typeof LEVELS[number] };
                      setSports(updated);
                    }}
                    className="bg-[var(--background)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs"
                  >
                    {LEVELS.map((l) => <option key={l} value={l}>{LEVEL_LABELS[l]}</option>)}
                  </select>
                  <button onClick={() => setSports(sports.filter((_, j) => j !== i))} className="text-[var(--muted)] hover:text-[var(--destructive)]">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </motion.div>

            {sports.length < 5 && (
              <motion.div variants={staggerItem} className="grid grid-cols-3 gap-2">
                {SPORTS.filter((s) => !sports.find((sp) => sp.sport === s)).map((sport) => (
                  <button
                    key={sport}
                    onClick={() => setSports([...sports, { sport, level: "intermediate" }])}
                    className="flex items-center gap-1.5 px-3 py-2 bg-[var(--surface)] rounded-[10px] text-xs font-medium hover:bg-[var(--surface-high)] transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                    {SPORT_LABELS[sport]}
                  </button>
                ))}
              </motion.div>
            )}

            <motion.div variants={staggerItem}>
              <Button onClick={() => save({ profile: { sports } })} disabled={saving} className="w-full">
                {saving ? "Enregistrement..." : saved ? "✓ Enregistré !" : <><Save className="h-4 w-4 mr-2" />Enregistrer</>}
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Privacy Tab */}
        {activeTab === "privacy" && (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            <motion.div variants={staggerItem} className="space-y-2">
              {[
                { value: "public", label: "Public", desc: "Tout le monde peut voir ton profil et tes activités" },
                { value: "friends", label: "Amis seulement", desc: "Seuls tes abonnés peuvent voir tes activités" },
                { value: "private", label: "Privé", desc: "Ton profil n'est visible que par toi" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPrivacy(opt.value as typeof privacy)}
                  className={cn(
                    "w-full flex items-start gap-3 p-4 rounded-[12px] border text-left transition-colors",
                    privacy === opt.value
                      ? "border-[var(--primary)] bg-[var(--primary)]/5"
                      : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-high)]"
                  )}
                >
                  <div className={cn("mt-0.5 h-4 w-4 rounded-full border-2 shrink-0", privacy === opt.value ? "border-[var(--primary)] bg-[var(--primary)]" : "border-[var(--muted)]")} />
                  <div>
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </motion.div>

            <motion.div variants={staggerItem}>
              <Button onClick={() => save({ settings: { privacy } })} disabled={saving} className="w-full">
                {saving ? "Enregistrement..." : saved ? "✓ Enregistré !" : <><Save className="h-4 w-4 mr-2" />Enregistrer</>}
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Notifications Tab */}
        {activeTab === "notifications" && (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
            {[
              { key: "push", label: "Notifications push", desc: "Reçois des alertes sur ton téléphone" },
              { key: "email", label: "Emails", desc: "Récapitulatifs et alertes importantes" },
              { key: "kudos", label: "Kudos", desc: "Quand quelqu'un donne un kudos à ton activité" },
              { key: "comments", label: "Commentaires", desc: "Nouveaux commentaires sur tes activités" },
              { key: "events", label: "Événements", desc: "Rappels et mises à jour d'événements" },
              { key: "challenges", label: "Défis", desc: "Progression et classements" },
            ].map((item) => (
              <motion.div key={item.key} variants={staggerItem}>
                <button
                  onClick={() => setNotifs({ ...notifs, [item.key]: !notifs[item.key as keyof typeof notifs] })}
                  className="w-full flex items-center justify-between p-4 bg-[var(--surface)] rounded-[12px] border border-[var(--border)]"
                >
                  <div className="text-left">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{item.desc}</p>
                  </div>
                  <div className={cn("relative h-6 w-11 rounded-full transition-colors", notifs[item.key as keyof typeof notifs] ? "bg-[var(--primary)]" : "bg-[var(--muted)]")}>
                    <div className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", notifs[item.key as keyof typeof notifs] ? "translate-x-5" : "translate-x-0.5")} />
                  </div>
                </button>
              </motion.div>
            ))}

            <motion.div variants={staggerItem}>
              <Button onClick={() => save({ settings: { notifications: notifs } })} disabled={saving} className="w-full">
                {saving ? "Enregistrement..." : saved ? "✓ Enregistré !" : <><Save className="h-4 w-4 mr-2" />Enregistrer</>}
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Appearance Tab */}
        {activeTab === "appearance" && (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            <motion.div variants={staggerItem} className="space-y-2">
              {[
                { value: "dark", label: "Sombre", desc: "Interface sombre, idéale pour la nuit" },
                { value: "light", label: "Clair", desc: "Interface claire et lumineuse" },
                { value: "system", label: "Système", desc: "Suit les préférences de ton appareil" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value as typeof theme)}
                  className={cn(
                    "w-full flex items-start gap-3 p-4 rounded-[12px] border text-left transition-colors",
                    theme === opt.value
                      ? "border-[var(--primary)] bg-[var(--primary)]/5"
                      : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-high)]"
                  )}
                >
                  <div className={cn("mt-0.5 h-4 w-4 rounded-full border-2 shrink-0", theme === opt.value ? "border-[var(--primary)] bg-[var(--primary)]" : "border-[var(--muted)]")} />
                  <div>
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </motion.div>

            <motion.div variants={staggerItem}>
              <Button onClick={() => save({ settings: { theme } })} disabled={saving} className="w-full">
                {saving ? "Enregistrement..." : saved ? "✓ Enregistré !" : <><Save className="h-4 w-4 mr-2" />Enregistrer</>}
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Account Tab */}
        {activeTab === "account" && (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            <motion.div variants={staggerItem} className="p-4 bg-[var(--surface)] rounded-[12px] border border-[var(--border)]">
              <h3 className="text-sm font-semibold mb-1">Exporter mes données</h3>
              <p className="text-xs text-[var(--muted)] mb-3">Télécharge toutes tes données (activités, profil, etc.) au format JSON — conformément au RGPD.</p>
              <Button variant="outline" size="sm">Demander l&apos;export</Button>
            </motion.div>

            <motion.div variants={staggerItem} className="p-4 bg-[var(--destructive)]/5 rounded-[12px] border border-[var(--destructive)]/20">
              <h3 className="text-sm font-semibold text-[var(--destructive)] mb-1">Supprimer mon compte</h3>
              <p className="text-xs text-[var(--muted)] mb-3">Cette action est irréversible. Toutes tes données seront supprimées définitivement.</p>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  if (confirm("Es-tu sûr de vouloir supprimer ton compte ? Cette action est irréversible.")) {
                    getIdToken().then((token) => {
                      if (!token) return;
                      fetch("/api/me", { method: "DELETE", headers: { Authorization: `Bearer ${token}` } })
                        .then(() => window.location.href = "/login");
                    });
                  }
                }}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Supprimer mon compte
              </Button>
            </motion.div>

            <motion.div variants={staggerItem} className="p-4 bg-[var(--surface)] rounded-[12px] border border-[var(--border)]">
              <h3 className="text-sm font-semibold mb-1">Documents légaux</h3>
              <div className="space-y-1 mt-2">
                {[
                  { label: "Conditions Générales d'Utilisation", href: "/cgu" },
                  { label: "Politique de confidentialité", href: "/confidentialite" },
                  { label: "Mentions légales", href: "/mentions-legales" },
                  { label: "Politique de cookies", href: "/cookies" },
                ].map((link) => (
                  <a key={link.href} href={link.href} className="block text-xs text-[var(--primary)] hover:underline py-0.5">
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
