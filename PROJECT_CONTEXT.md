# Athlr — Contexte Projet

> Réseau social sportif PWA · "Come On, Let's Move Together!"

---

## Vision produit

Athlr est un **réseau social sportif** positionné comme complément à Strava : là où Strava excelle sur le tracking individuel (GPS, segments, performances), Athlr apporte la **dimension sociale et collective** — événements, défis entre amis, clubs locaux, classements, système de crédits/récompenses.

**Tagline :** Le réseau social du sport en France.
**URL cible :** athlr.app

---

## Modèle économique

| Formule | Prix | Accès principal |
|---------|------|-----------------|
| Gratuit | €0/mois | 10 participations/mois, 50 amis, 3 clubs |
| Premium | €6.99/mois | Illimité, 5 crédits création, stats complètes |
| Club Pro | €19.99/mois | Tout Premium + caisse commune + dashboard admin |

Paiement via **Stripe** (abonnements récurrents + achats de crédits ponctuels).

---

## Architecture technique

### Stack confirmée

| Couche | Choix | Version |
|--------|-------|---------|
| Framework | Next.js App Router | 15 |
| Langage | TypeScript strict | 5 |
| Package manager | Yarn Berry | v4 |
| UI primitives | shadcn/ui | latest |
| Styling | Tailwind CSS | v4 |
| Animations | Framer Motion | 12 |
| Gestures | @use-gesture/react | latest |
| Icons | Lucide React | latest |
| Auth | Firebase Auth | 10 |
| Database | Firestore (NoSQL temps réel) | latest |
| Storage | Firebase Storage | latest |
| Functions | Firebase Cloud Functions | latest |
| Push notifications | Firebase Cloud Messaging | latest |
| State global | Zustand | 5 |
| Data fetching | TanStack Query | v5 |
| Cartes | MapBox GL + react-map-gl | latest |
| Graphiques | Recharts | latest |
| Formulaires | React Hook Form + Zod | latest |
| Paiement | Stripe | latest |
| Strava | API Strava v3 OAuth2 | — |
| PWA | next-pwa (Service Worker + manifest) | latest |
| Analytics | Firebase Analytics | latest |
| Hébergement | Firebase Hosting (CDN global) | — |

### Structure dossiers principale

```
athlr/
├── app/
│   ├── (auth)/          login, signup, forgot-password, strava-callback
│   ├── (app)/           feed, events, clubs, challenges, profile, stats, credits
│   └── api/             auth, strava (connect/callback/webhook), events, clubs, challenges, credits, stripe
├── components/
│   ├── ui/              shadcn primitives
│   ├── motion/          FadeIn, SlideUp, StaggerList, PageTransition, NumberTicker, ProgressRing, GestureCard
│   ├── feed/ events/ clubs/ profile/ stats/ layout/
│   └── layout/          BottomNav, Sidebar, AppShell
├── lib/
│   ├── firebase/        client.ts, admin.ts, auth.ts, firestore.ts, storage.ts
│   ├── strava/          client.ts, sync.ts, types.ts
│   ├── motion/          variants.ts, transitions.ts, gestures.ts
│   ├── hooks/
│   ├── stores/          Zustand
│   └── utils/
├── types/
└── public/              manifest.json, sw.js, icons/
```

---

## Modèle de données Firestore

```
users/{userId}           profile, stats, credits, strava tokens, settings
activities/{activityId}  type, distance, durée, polyline GPS, kudos, comments
events/{eventId}         organisateur, club, lieu, participants, paiement, récurrence
clubs/{clubId}           membres (roles), caisse commune, stats, privacy
challenges/{challengeId} métrique, objectif, participants, progression
notifications/{userId}/items/{notifId}
```

---

## Intégration Strava

- OAuth2 redirect flow
- Webhook temps réel pour sync auto des nouvelles activités
- Kudos Athlr synchronisés avec Strava
- Import activités des 30 derniers jours à la première connexion

Flux :
```
Montre/GPS → Strava → webhook → Athlr ← activités manuelles directes
```

---

## PWA — Spécifications

- **Display :** standalone (plein écran, sans barre navigateur)
- **Theme color :** #FF6B35 (orange Athlr)
- **Background color :** #0f0f0f (dark par défaut)
- **Orientation :** portrait-primary
- **Shortcuts :** Feed, Événements, Créer
- **Service Worker :** cache offline partiel
- **Push :** Web Push API via FCM + VAPID
- **Mise à jour :** auto en arrière-plan + bannière "Nouvelle version disponible"

---

## Design system

### Philosophie motion
- **Motion-first** — chaque interaction est animée avec intention
- Micro-interactions ≤ 300ms, transitions de page ≤ 400ms
- `prefers-reduced-motion` toujours respecté
- Easing spring pour éléments physiques, ease-out pour entrées

### Palette (dark mode par défaut)
```
primary:     #FF6B35   orange Athlr (CTA, accents)
secondary:   #1E3A8A   bleu marine
accent:      #F59E0B   amber (badges, warnings)
success:     #10B981   emerald
error:       #EF4444   red
bg:          #0f0f0f   fond
surface:     #1a1a1a   cards, modals
border:      #2e2e2e
foreground:  #fafafa
```

### Responsive
| Breakpoint | Navigation | Layout |
|------------|------------|--------|
| < 640px | Bottom nav (5 onglets, fixed) | 1 colonne |
| 640–1024px | Bottom nav ou sidebar compacte | 2 colonnes |
| > 1024px | Sidebar fixe (240px) | 3 colonnes |

### Typographie
- Corps : **Geist Variable, system-ui**
- Mono : **Geist Mono Variable**

---

## Fonctionnalités principales

### Fil d'actualité
- Agrège activités Strava + manuelles + événements + défis + records
- Filtres : Tout / Amis / Clubs / Local / Événements
- Scroll infini (batch de 10), pull-to-refresh, skeleton loading
- Interactions : Kudos (sync Strava), commentaires, partage Web Share API, défier

### Profil athlète
- Stats, activités, défis, classements, connexion Strava

### Événements
- Création avec carte MapBox, inscription, liste d'attente, contribution financière
- Récurrence, annulation avec remboursement, partage

### Clubs
- Membres avec rôles (member / moderator / admin / owner)
- Caisse commune (Club Pro), classements internes, événements club
- Sync optionnelle avec club Strava

### Défis
- Métriques : distance, durée, dénivelé, nombre d'activités
- Visibilité publique / amis / club
- Leaderboard en temps réel

### Système de crédits
- Gagnés via activités, défis, participation
- Dépensés pour créer des événements payants, accéder à fonctionnalités premium
- Achats ponctuels via Stripe

---

## Authentification

- Email + mot de passe (Firebase Auth)
- Google SSO (popup)
- Apple SSO (popup)
- Strava OAuth2 (redirect)
- 2FA TOTP ou SMS
- Gestion des sessions actives (liste + révocation)

---

## Sécurité & performance

- Firestore Security Rules (accès basé sur `userId`)
- Firebase App Check
- Rate limiting sur les API routes (webhook Strava, Stripe)
- HTTPS obligatoire (PWA + OAuth)
- TypeScript strict end-to-end
- Edge Runtime pour les routes critiques (latence réduite)
- TanStack Query pour le cache client côté données

---

## Variables d'environnement requises

```bash
# Firebase (public)
NEXT_PUBLIC_FIREBASE_API_KEY, AUTH_DOMAIN, PROJECT_ID, STORAGE_BUCKET,
MESSAGING_SENDER_ID, APP_ID, VAPID_KEY

# Firebase Admin (serveur)
FIREBASE_ADMIN_PROJECT_ID, CLIENT_EMAIL, PRIVATE_KEY

# Strava
STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_VERIFY_TOKEN
NEXT_PUBLIC_STRAVA_CLIENT_ID

# Stripe
STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, STRIPE_WEBHOOK_SECRET

# MapBox
NEXT_PUBLIC_MAPBOX_TOKEN

# App
NEXT_PUBLIC_APP_URL=https://athlr.app
```

---

## Commandes Yarn

```bash
yarn dev             # localhost:3000
yarn dev:https       # HTTPS local (obligatoire PWA + Strava OAuth)
yarn lint            # ESLint
yarn type-check      # tsc --noEmit
yarn test            # Vitest
yarn test:e2e        # Playwright
yarn build && yarn start
yarn deploy          # Firebase Hosting
yarn firebase:emulators   # Auth, Firestore, Functions, Storage en local
```

---

## Points d'attention architecture

1. **PWA uniquement** — pas de React Native, pas d'Expo, un seul codebase
2. **Firebase comme backend** — pas de backend Express/NestJS séparé ; logique serveur dans Next.js API routes + Cloud Functions
3. **App Router Next.js 15** — RSC, Edge Runtime, streaming
4. **Dark mode par défaut** — light mode optionnel, transition animée
5. **Ouverture future app native** — la logique métier dans `lib/` est framework-agnostique pour faciliter une future extraction vers React Native / Expo
