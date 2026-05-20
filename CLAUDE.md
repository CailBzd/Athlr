# Athlr — Guide Claude Code

Réseau social sportif PWA · Next.js 15 · Firebase · TypeScript strict

---

## Stack

| Couche | Choix |
|--------|-------|
| Framework | Next.js 15 App Router |
| Langage | TypeScript strict |
| Package manager | Yarn Berry v4 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion 12 |
| Auth / DB | Firebase Auth + Firestore |
| Admin SDK | Lazy init, Application Default Credentials (ADC) en local, WIF en prod |
| State | Zustand |
| Formulaires | React Hook Form + Zod |
| Paiement | Stripe |
| Activités | Strava OAuth2 + webhook |
| PWA | next-pwa (Service Worker + Web Push FCM) |

---

## Commandes

```bash
yarn dev           # Dev local (port 3000)
yarn build         # Build production
yarn type-check    # tsc --noEmit — toujours vérifier avant commit
yarn lint          # ESLint
```

---

## Architecture

```
app/
  (auth)/          # login, signup, verify-email, forgot-password, strava-callback
  (app)/           # feed, events, clubs, challenges, profile, stats, credits, settings
  (legal)/         # cgu, confidentialite, mentions-legales, cookies
  api/             # Routes serveur : auth, me, strava, events, notifications, stripe
components/
  ui/              # shadcn primitives (Button, Input, etc.)
  layout/          # AppShell, BottomNav, Sidebar
  auth/ feed/ profile/ onboarding/ subscription/
lib/
  firebase/        # client.ts, admin.ts, auth.ts, firestore.ts
  strava/          # client.ts, sync.ts, types.ts
  hooks/           # useAuth (useAuth, useAuthInit, useCurrentUser, useIsAuthenticated)
  stores/          # Zustand : authStore
  motion/          # variants.ts, transitions.ts
  utils/           # cn.ts, format.ts
types/
  index.ts         # User, Activity, AthlrEvent, Club, FeedItem, Notification…
  clubs.ts
  credits.ts
firestore.rules    # Règles de sécurité Firestore (déployées via firebase-tools)
firestore.indexes.json
firebase.json
```

---

## Conventions de code

- **Zéro commentaire** sauf si le *pourquoi* est non évident
- **TypeScript strict** — pas de `any`, pas de cast inutile
- **Imports** : `type` pour les types, alias `@/` pour tous les chemins internes
- **Composants** : `"use client"` uniquement si nécessaire (hooks, events)
- **Formulaires** : React Hook Form + Zod, `mode: "onChange"` pour validation live
- **Styles** : CSS variables `var(--primary)`, `var(--surface)`, `var(--muted)` etc.
- **Animations** : variants Framer Motion depuis `@/lib/motion/variants`

---

## Firebase Admin — authentification

**Local** : Application Default Credentials via `gcloud auth application-default login` (déjà configuré).

**Production (Vercel)** : Workload Identity Federation — pas de clé de service account.
- `GCP_WIF_CREDENTIALS_BASE64` : config WIF encodée en base64
- `VERCEL_OIDC_TOKEN` : injecté automatiquement par Vercel (activer dans Project Settings > OIDC)

La sélection se fait automatiquement dans `lib/firebase/admin.ts`.

---

## Firestore

Collections principales :
```
users/{userId}                     profil, stats, credits, strava, settings
users/{userId}/creditTransactions  lecture seule côté client
activities/{activityId}            sync Strava, lecture selon visibility
events/{eventId}                   organisateur, participants, lieu
clubs/{clubId}                     membres avec rôles, caisse commune
challenges/{challengeId}           métrique, objectif, leaderboard
notifications/{userId}/items/{id}  lecture + marquer comme lue côté client
```

Déployer les règles : `npx firebase-tools deploy --only firestore:rules --project athlr-284e2`

---

## Strava

Flow OAuth2 :
1. `GET /api/strava/connect` → redirige vers Strava
2. Strava → `GET /strava-callback?code=xxx`
3. Page callback appelle `POST /api/strava/callback` avec le code + token Firebase
4. Stockage dans `users/{uid}.strava`, sync des activités récentes

Variables requises : `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `NEXT_PUBLIC_STRAVA_CLIENT_ID`, `STRAVA_VERIFY_TOKEN`

---

## Auth utilisateur

- Email + mot de passe avec **vérification par lien email** obligatoire avant accès à l'app
- Google SSO
- Le layout `(app)/layout.tsx` redirige vers `/login` si non connecté, vers `/verify-email` si email non vérifié
- `useAuthInit()` à appeler dans le root layout pour initialiser l'état auth
- `waitForCurrentUser()` à utiliser dans les pages `(auth)` où `currentUser` peut être null au montage

---

## Variables d'environnement

| Variable | Requis prod | Description |
|----------|-------------|-------------|
| `NEXT_PUBLIC_FIREBASE_*` | ✅ | Config Firebase publique |
| `GCP_WIF_CREDENTIALS_BASE64` | ✅ | Config WIF pour Firebase Admin |
| `NEXT_PUBLIC_STRAVA_CLIENT_ID` | ✅ | Client ID Strava (public) |
| `STRAVA_CLIENT_ID` | ✅ | Client ID Strava (serveur) |
| `STRAVA_CLIENT_SECRET` | ✅ | Secret Strava |
| `STRAVA_VERIFY_TOKEN` | ✅ | Token vérification webhook |
| `NEXT_PUBLIC_APP_URL` | ✅ | URL de l'app (https://athlr.app en prod) |
| `STRIPE_SECRET_KEY` | ⏳ | Clé Stripe (à configurer) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | ⏳ | Clé publique Stripe |
| `STRIPE_WEBHOOK_SECRET` | ⏳ | Secret webhook Stripe |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | ⏳ | Token Mapbox (pour les cartes) |

---

## Société

**PITOU SOFTWARE** · Vallet, Loire-Atlantique (44)
Directeur : Pierre BIZARD (CEO)
Email : p.bizard@ecibat.com
