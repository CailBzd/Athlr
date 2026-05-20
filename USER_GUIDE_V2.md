# Athlr — Guide Utilisateur & Vision Produit

> **Le réseau social du sport en France**
> *Come On, Let's Move Together!*
>
> Athlr est une **Progressive Web App** — une seule application web, installable sur tous les appareils, sans app store. Motion design soigné, fluidité native, réseau social sportif complet en complément de Strava.

---

## Table des matières

### Prise en main
1. [Vision produit V2](#1-vision-produit-v2)
2. [Stack technique](#2-stack-technique)
3. [Design system & Motion design](#3-design-system--motion-design)
4. [Accès et installation PWA](#4-accès-et-installation-pwa)
5. [Créer un compte](#5-créer-un-compte)
6. [Connexion et sécurité](#6-connexion-et-sécurité)
7. [Abonnements](#7-abonnements)

### Fonctionnalités sociales
8. [Le fil d'actualité](#8-le-fil-dactualité)
9. [Profil athlète](#9-profil-athlète)
10. [Connexion Strava](#10-connexion-strava)
11. [Amis et abonnements](#11-amis-et-abonnements)
12. [Clubs sportifs](#12-clubs-sportifs)

### Activités et performances
13. [Mes activités](#13-mes-activités)
14. [Défis et challenges](#14-défis-et-challenges)
15. [Classements et leaderboards](#15-classements-et-leaderboards)
16. [Statistiques et progression](#16-statistiques-et-progression)

### Événements
17. [Découvrir des événements](#17-découvrir-des-événements)
18. [Rejoindre un événement](#18-rejoindre-un-événement)
19. [Créer un événement](#19-créer-un-événement)
20. [Gérer mes événements](#20-gérer-mes-événements)

### Crédits et économie
21. [Le système de crédits](#21-le-système-de-crédits)
22. [Acheter des crédits](#22-acheter-des-crédits)

### Paramètres
23. [Notifications](#23-notifications)
24. [Confidentialité](#24-confidentialité)
25. [FAQ](#25-faq)

---

## 1. Vision produit V2

### Athlr, c'est quoi maintenant ?

Athlr est un **réseau social sportif PWA** conçu pour compléter et enrichir l'expérience Strava. Là où Strava excelle pour le **tracking individuel** (GPS, performances, segments), Athlr se positionne sur la **dimension sociale et collective** :

| Ce que Strava fait bien | Ce que Athlr apporte en plus |
|-------------------------|------------------------------|
| Suivi GPS des activités | Organisation d'événements collectifs |
| Segments et records | Défis entre amis et clubs locaux |
| Historique personnel | Réseau social sportif local |
| Kudos | Système de crédits et récompenses |
| Clubs basiques | Clubs avec événements, classements, caisses communes |
| Exploration de routes | Carte des événements et groupes autour de moi |

### L'intégration Strava

Athlr se connecte directement à votre compte Strava via l'API officielle OAuth2. Toutes vos activités Strava s'affichent dans Athlr automatiquement. Vous continuez à vous entraîner avec votre montre et vos applications habituelles — Athlr agrège tout et y ajoute la couche sociale et communautaire.

```
Garmin / Apple Watch / Polar
        ↓
      Strava
        ↓  (sync automatique OAuth2 + webhook)
      Athlr ← Activités manuelles directes
        ↓
  Réseau social + Événements + Clubs + Défis
```

### Une seule app, tous les écrans

Athlr est **PWA uniquement** — pas d'app store, pas de React Native, pas de codebase séparée. Une seule application Next.js, responsive, installable partout :

- Même code sur desktop, tablette, mobile
- Mise à jour instantanée sans intervention de l'utilisateur
- Expérience fluide grâce au motion design
- Notifications push natives via Web Push API
- Accès hors-ligne partiel (Service Worker + cache Firebase)

### Philosophie du produit

- **Motion-first** — chaque transition, chaque interaction est animée avec intention
- **Local d'abord** — mis en relation avec des sportifs de votre ville
- **Sport pour tous** — du débutant à l'expert
- **Zéro friction** — 30 secondes pour configurer si vous avez déjà Strava
- **Collectif** — organiser, participer, créer une communauté

---

## 2. Stack technique

> Section destinée aux développeurs et contributeurs.

### Architecture générale

Athlr est une **application full Next.js 15** avec Firebase comme backend. PWA uniquement — aucun projet React Native ou Expo.

```
athlr/
├── app/                          # Next.js 15 App Router
│   ├── (auth)/                   # Groupe routes auth
│   │   ├── login/
│   │   ├── signup/
│   │   ├── forgot-password/
│   │   └── strava-callback/      # OAuth2 callback Strava
│   ├── (app)/                    # Groupe routes authentifiées
│   │   ├── feed/                 # Fil d'actualité
│   │   ├── events/
│   │   │   ├── page.tsx          # Liste + carte
│   │   │   ├── [id]/             # Détail événement
│   │   │   ├── create/           # Formulaire création
│   │   │   └── mine/             # Mes événements
│   │   ├── clubs/
│   │   │   ├── page.tsx          # Explorer les clubs
│   │   │   ├── [id]/             # Page club
│   │   │   └── create/
│   │   ├── challenges/
│   │   ├── profile/
│   │   │   ├── page.tsx          # Mon profil
│   │   │   └── [username]/       # Profil public
│   │   ├── stats/
│   │   └── credits/
│   ├── api/                      # API Routes (Edge + Node)
│   │   ├── auth/
│   │   ├── strava/
│   │   │   ├── connect/          # Init OAuth Strava
│   │   │   ├── callback/         # Échange token
│   │   │   └── webhook/          # Réception activités temps réel
│   │   ├── events/
│   │   ├── clubs/
│   │   ├── challenges/
│   │   ├── credits/
│   │   └── stripe/
│   │       └── webhook/
│   └── layout.tsx
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   ├── motion/                   # Composants animés réutilisables
│   │   ├── FadeIn.tsx
│   │   ├── SlideUp.tsx
│   │   ├── StaggerList.tsx
│   │   ├── PageTransition.tsx
│   │   ├── NumberTicker.tsx
│   │   ├── ProgressRing.tsx
│   │   └── GestureCard.tsx
│   ├── feed/
│   ├── events/
│   ├── clubs/
│   ├── profile/
│   ├── stats/
│   └── layout/
│       ├── BottomNav.tsx         # Navigation mobile (PWA)
│       ├── Sidebar.tsx           # Navigation desktop
│       └── AppShell.tsx
├── lib/
│   ├── firebase/
│   │   ├── client.ts             # Config Firebase côté client
│   │   ├── admin.ts              # Firebase Admin SDK (server)
│   │   ├── auth.ts
│   │   ├── firestore.ts
│   │   └── storage.ts
│   ├── strava/
│   │   ├── client.ts             # Wrapper API Strava v3
│   │   ├── sync.ts               # Logique de synchronisation
│   │   └── types.ts
│   ├── motion/
│   │   ├── variants.ts           # Variants Framer Motion réutilisables
│   │   ├── transitions.ts        # Transitions globales
│   │   └── gestures.ts           # Configurations gesture
│   ├── hooks/
│   ├── stores/                   # Zustand
│   └── utils/
├── types/
├── public/
│   ├── manifest.json             # PWA manifest
│   ├── sw.js                     # Service Worker
│   └── icons/                    # Icônes PWA (toutes tailles)
├── package.json
└── yarn.lock
```

### Technologies

| Couche | Technologie | Version | Rôle |
|--------|------------|---------|------|
| **Framework** | Next.js | 15 (App Router) | Frontend + API routes SSR/RSC/Edge |
| **Package manager** | Yarn Berry | v4 | Gestion des dépendances |
| **Langage** | TypeScript | 5 strict | Typage statique |
| **UI** | shadcn/ui | latest | Composants accessibles |
| **CSS** | Tailwind CSS | v4 | Utility-first styling |
| **Animations** | Framer Motion | 12 | Motion design principal |
| **Animations CSS** | tailwindcss-animate | latest | Animations utilitaires |
| **Gestures** | @use-gesture/react | latest | Swipe, drag, pinch |
| **Icônes** | Lucide React | latest | Icônes cohérentes |
| **Auth** | Firebase Auth | 10 | Email, Google, Apple, Strava OAuth |
| **Base de données** | Firestore | latest | Données temps réel NoSQL |
| **Stockage** | Firebase Storage | latest | Photos, fichiers |
| **Fonctions** | Firebase Cloud Functions | latest | Webhooks, jobs async |
| **Push** | Firebase Cloud Messaging | latest | Notifications push (PWA) |
| **State** | Zustand | 5 | État global client |
| **Data fetching** | TanStack Query | v5 | Cache + requêtes serveur |
| **Cartes** | MapBox GL + react-map-gl | latest | Carte des événements |
| **Graphiques** | Recharts | latest | Stats et progression |
| **Formulaires** | React Hook Form + Zod | latest | Formulaires typés |
| **Paiement** | Stripe | latest | Abonnements + crédits |
| **Strava** | API Strava v3 | — | Sync activités OAuth2 |
| **PWA** | next-pwa | latest | Service Worker + manifest |
| **Analytics** | Firebase Analytics | latest | Suivi d'usage |
| **Hébergement** | Firebase Hosting | — | CDN global |

### Commandes Yarn

```bash
# Installation
yarn install

# Développement
yarn dev                    # http://localhost:3000
yarn dev:https              # HTTPS local (obligatoire pour PWA + Strava OAuth)

# Qualité
yarn lint                   # ESLint
yarn type-check             # tsc --noEmit
yarn test                   # Vitest
yarn test:e2e               # Playwright

# Build et déploiement
yarn build
yarn start
yarn deploy                 # Firebase Hosting

# Outillage Firebase
yarn firebase:emulators     # Dev local (Auth, Firestore, Functions, Storage)
yarn firebase:deploy:rules  # Déployer les règles Firestore
yarn firebase:deploy:functions

# shadcn/ui — ajouter un composant
yarn dlx shadcn@latest add button
yarn dlx shadcn@latest add card
```

### Modèle de données Firestore

```
users/{userId}
  ├── profile: { firstName, lastName, username, bio, photoURL, city, sports[] }
  ├── stats: { totalActivities, totalDistance, totalElevation, totalDuration }
  ├── credits: { balance, totalEarned, totalSpent }
  ├── strava: { accessToken, refreshToken, athleteId, connectedAt }
  └── settings: { privacy, notifications, theme, reducedMotion }

activities/{activityId}
  ├── userId, stravaId (optionnel), source: 'strava' | 'manual' | 'event'
  ├── type, name, description, date
  ├── distance, duration, elevation, avgPace, avgHeartRate, calories
  ├── polyline (tracé GPS encodé), startLatLng, endLatLng
  ├── visibility: 'public' | 'friends' | 'private'
  └── kudos: [userId], comments: [{userId, text, createdAt}]

events/{eventId}
  ├── organizerId, clubId (optionnel)
  ├── title, description, coverURL, tags[]
  ├── sport, type, difficultyLevel
  ├── startDate, endDate
  ├── location: { address, lat, lng, instructions }
  ├── maxParticipants, visibility, registrationType
  ├── waitingList: { enabled, maxCount }
  ├── contribution: { type, amount, description }
  ├── options: { allowGuests, requirePhone, requireEmergency, autoApprove }
  ├── policies: { cancellation, refund, refundDeadlineHours }
  ├── recurrence: { enabled, frequency, endDate }
  ├── status: 'draft' | 'published' | 'cancelled' | 'completed'
  └── registrations/{userId}: { status, registeredAt, paymentId }

clubs/{clubId}
  ├── ownerId, name, description, sport, city
  ├── logoURL, coverURL, privacy: 'public' | 'private'
  ├── stravaClubId (optionnel, pour sync)
  ├── plan: 'free' | 'pro'
  ├── treasury: { balance, currency }
  ├── members/{userId}: { role: 'member'|'moderator'|'admin'|'owner', joinedAt }
  └── stats: { totalEvents, totalActivities, totalDistance }

challenges/{challengeId}
  ├── creatorId, clubId (optionnel)
  ├── title, description, sport, badgeURL
  ├── metric: 'distance' | 'duration' | 'elevation' | 'count'
  ├── goal, unit, startDate, endDate
  ├── visibility, status
  └── participants/{userId}: { progress, completedAt, activities[] }

notifications/{userId}/items/{notifId}
  ├── type, title, body, imageURL
  ├── data: { targetType, targetId }
  ├── read: boolean
  └── createdAt
```

### Variables d'environnement

```bash
# Firebase (public)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=      # Pour les push notifications PWA

# Firebase Admin (serveur uniquement)
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=

# Strava
STRAVA_CLIENT_ID=
STRAVA_CLIENT_SECRET=
STRAVA_VERIFY_TOKEN=                 # Pour valider le webhook
NEXT_PUBLIC_STRAVA_CLIENT_ID=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# MapBox
NEXT_PUBLIC_MAPBOX_TOKEN=

# App
NEXT_PUBLIC_APP_URL=https://athlr.app
```

### PWA — manifest.json

```json
{
  "name": "Athlr — Réseau social sportif",
  "short_name": "Athlr",
  "description": "Come On, Let's Move Together!",
  "start_url": "/feed",
  "display": "standalone",
  "orientation": "portrait-primary",
  "theme_color": "#FF6B35",
  "background_color": "#0f0f0f",
  "categories": ["sports", "social", "health"],
  "icons": [
    { "src": "/icons/icon-72.png",   "sizes": "72x72",   "type": "image/png" },
    { "src": "/icons/icon-96.png",   "sizes": "96x96",   "type": "image/png" },
    { "src": "/icons/icon-128.png",  "sizes": "128x128", "type": "image/png" },
    { "src": "/icons/icon-144.png",  "sizes": "144x144", "type": "image/png" },
    { "src": "/icons/icon-152.png",  "sizes": "152x152", "type": "image/png" },
    { "src": "/icons/icon-192.png",  "sizes": "192x192", "type": "image/png", "purpose": "maskable" },
    { "src": "/icons/icon-384.png",  "sizes": "384x384", "type": "image/png" },
    { "src": "/icons/icon-512.png",  "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "shortcuts": [
    { "name": "Fil d'actualité", "url": "/feed",          "icons": [{ "src": "/icons/shortcut-feed.png",   "sizes": "96x96" }] },
    { "name": "Événements",      "url": "/events",        "icons": [{ "src": "/icons/shortcut-events.png", "sizes": "96x96" }] },
    { "name": "Créer",           "url": "/events/create", "icons": [{ "src": "/icons/shortcut-create.png", "sizes": "96x96" }] }
  ]
}
```

---

## 3. Design system & Motion design

> Section destinée aux designers et développeurs front-end.

### Principes de motion design

Athlr suit **5 principes** pour toutes ses animations :

| Principe | Description |
|----------|-------------|
| **Intentionnel** | Chaque animation a un but : guider l'attention, confirmer une action, indiquer une transition |
| **Rapide** | Les micro-interactions ne dépassent jamais 300ms. Les transitions de page : 400ms max |
| **Naturel** | Easing `spring` pour les éléments physiques (cartes, modals), `ease-out` pour les entrées |
| **Hiérarchique** | Les éléments importants animent en premier (stagger), les secondaires suivent |
| **Respectueux** | `prefers-reduced-motion` toujours respecté — animations désactivées si demandé |

### Tokens de durée

```ts
// lib/motion/transitions.ts
export const duration = {
  instant:    0.08,   // Feedback immédiat (ripple, focus)
  fast:       0.15,   // Micro-interactions (hover, toggle)
  normal:     0.25,   // Apparitions, disparitions
  slow:       0.4,    // Transitions de page, modals
  verySlow:   0.6,    // Onboarding, célébrations
}

export const ease = {
  out:        [0.0, 0.0, 0.2, 1],      // Entrée rapide, sortie douce
  in:         [0.4, 0.0, 1,   1],      // Sortie (éléments qui partent)
  inOut:      [0.4, 0.0, 0.2, 1],      // Repositionnement
  spring:     { type: 'spring', stiffness: 400, damping: 30 },
  bouncySpring: { type: 'spring', stiffness: 600, damping: 20 },
}
```

### Variants réutilisables

```ts
// lib/motion/variants.ts

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.normal, ease: ease.out } },
  exit:   { opacity: 0, transition: { duration: duration.fast,   ease: ease.in  } },
}

export const slideUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
  exit:    { opacity: 0, y: -12, transition: { duration: duration.fast } },
}

export const slideInRight = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.slow, ease: ease.out } },
  exit:    { opacity: 0, x: -40, transition: { duration: duration.fast } },
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: ease.spring },
  exit:    { opacity: 0, scale: 0.95, transition: { duration: duration.fast } },
}

export const staggerChildren = {
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

export const staggerItem = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.normal, ease: ease.out } },
}
```

### Composants motion

#### `<PageTransition>`
Enveloppe chaque page — transition de slide horizontal entre les sections de navigation.

```
Feed → Events    : slide gauche → droite (ease.out, 350ms)
Events → Profile : slide gauche → droite
Retour arrière   : slide droite → gauche
Modal open       : scale + fade (scaleIn)
Modal close      : scale down + fade out
```

#### `<StaggerList>`
Liste d'items qui apparaissent en cascade (cards d'événements, membres d'un club, activités).

```
Délai entre items : 70ms
Animation item : slideUp (opacity 0→1, y 16→0)
Triggered : IntersectionObserver (apparition au scroll)
```

#### `<GestureCard>`
Carte swipeable sur mobile (événements, activités dans le feed).

```
Swipe droite (+80px) : Rejoindre / Kudos (action principale verte)
Swipe gauche (-80px) : Ignorer / Fermer (action secondaire rouge)
Lâcher sans seuil    : Snap back (spring)
Long press           : Context menu (scale 0.97, haptic feedback)
```

#### `<ProgressRing>`
Anneau SVG animé pour les objectifs, crédits, progression d'un défi.

```
Entrée : strokeDashoffset de 100% → valeur réelle (ease.out, 800ms)
Mise à jour : spring entre ancienne et nouvelle valeur
Couleur : gradient orange → vert selon le pourcentage
```

#### `<NumberTicker>`
Compteur animé pour les statistiques (distance totale, kudos, crédits).

```
Animation : de 0 → valeur finale (ease.out, 1000ms)
Format : séparateur milliers, décimales selon le type
Triggered : IntersectionObserver
```

#### `<FloatingActionButton>`
Bouton `+` principal en bas à droite sur mobile.

```
Entrée page     : scale 0 → 1 (bouncySpring, délai 300ms)
Scroll down     : translate y +80px + fade (masqué pendant scroll)
Scroll stop     : translate y 0 + fade in (après 500ms)
Press           : scale 0.9 (instant) → 1.05 → 1 (spring)
Menu expand     : stagger des sous-actions (arc en éventail)
```

#### `<Skeleton>`
Loading states animés pour toutes les cards.

```
Animation : shimmer (gradient qui se déplace de gauche à droite, 1.5s, infini)
Transition vers contenu : crossfade (opacity, 200ms)
```

#### `<Toast>`
Notifications in-app (confirmation d'inscription, crédit gagné…).

```
Entrée  : slideUp depuis le bas + fade (spring)
Sortie  : slide droite + fade (ease.in, 250ms)
Succès  : icône check avec animation de tracé SVG (stroke-dashoffset)
Erreur  : shake horizontal (4 oscillations, 400ms)
```

#### `<KudosButton>`
Bouton Kudos / Like avec animation de cœur.

```
Press    : scale 1.3 + rotation +15° (spring, 150ms)
Release  : scale 1.0 (spring)
Active   : particules orange qui explosent (6 particules, stagger 20ms)
Unpress  : fade des particules (200ms)
```

#### `<MapMarker>`
Marqueurs sur la carte MapBox.

```
Apparition (cluster dézoom) : scale 0 → 1 (bouncySpring)
Sélection                   : scale 1 → 1.3 + élévation z-index (spring)
Bounce idle                 : légère oscillation y (-3px, 2s, infini, ease.inOut)
```

### Transitions de navigation

| Transition | Animation |
|------------|-----------|
| Accueil → Page | Slide up (y +20 → 0, opacity 0 → 1) |
| Retour | Slide down (y 0 → 20, opacity 1 → 0) |
| Tab switch | Cross-fade + léger slide horizontal |
| Modal open | Scale + backdrop blur in (0 → 1, 300ms) |
| Modal close | Scale down + backdrop blur out |
| Bottom sheet open | Slide from bottom (spring) |
| Bottom sheet close | Slide to bottom (ease.in) |
| Drawer open | Slide from left/right (spring) |

### Design tokens

#### Couleurs

```ts
// Palette principale
primary:     '#FF6B35'   // Orange Athlr — CTA, accents forts
secondary:   '#1E3A8A'   // Bleu marine — secondaire, liens
accent:      '#F59E0B'   // Amber — badges, warnings
success:     '#10B981'   // Emerald — confirmations, kudos
error:       '#EF4444'   // Red — erreurs, annulations
info:        '#06B6D4'   // Cyan — informations

// Neutrals (dark mode par défaut)
bg:          '#0f0f0f'   // Fond principal
surface:     '#1a1a1a'   // Cards, modals
surfaceHigh: '#242424'   // Éléments surélevés
border:      '#2e2e2e'   // Bordures
muted:       '#71717a'   // Texte secondaire
foreground:  '#fafafa'   // Texte principal

// Gradients
gradientBrand:   'linear-gradient(135deg, #FF6B35 0%, #1E3A8A 100%)'
gradientSuccess: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)'
gradientFire:    'linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%)'
```

#### Typographie

```ts
fontFamily: 'Geist Variable, system-ui, sans-serif'   // Corps
fontMono:   'Geist Mono Variable, monospace'           // Données, code

// Échelle
text-xs:   '0.75rem'   // 12px — metadata, labels
text-sm:   '0.875rem'  // 14px — corps secondaire
text-base: '1rem'      // 16px — corps principal
text-lg:   '1.125rem'  // 18px — sous-titres
text-xl:   '1.25rem'   // 20px — titres section
text-2xl:  '1.5rem'    // 24px — titres page
text-3xl:  '1.875rem'  // 30px — hero mobile
text-4xl:  '2.25rem'   // 36px — hero desktop
```

#### Ombres et élévations

```ts
shadow-sm:  '0 1px 3px rgba(0,0,0,0.4)'          // Cards au repos
shadow-md:  '0 4px 12px rgba(0,0,0,0.5)'          // Cards hover / actives
shadow-lg:  '0 8px 24px rgba(0,0,0,0.6)'          // Modals, drawers
shadow-glow:'0 0 20px rgba(255,107,53,0.3)'        // Boutons CTA (orange glow)
```

#### Rayons et espacements

```ts
rounded-sm:  '6px'    // Badges, chips
rounded-md:  '10px'   // Boutons
rounded-lg:  '14px'   // Cards
rounded-xl:  '18px'   // Modals, bottom sheets
rounded-full:'9999px' // Avatars, boutons ronds

// Espacements internes des cards
p-card:  '16px'        // Mobile
p-card:  '20px'        // Desktop (md:)
gap:     '12px / 16px' // Grille
```

### Mode sombre (défaut) et mode clair

Athlr est **dark mode par défaut**. Le mode clair est disponible depuis les paramètres. La transition entre les deux modes est animée (300ms, cross-fade des tokens couleur via CSS custom properties).

### Responsive et navigation adaptative

| Breakpoint | Navigation | Mise en page |
|------------|------------|-------------|
| `< 640px` (mobile) | Bottom navigation bar (5 onglets, fixed) | Colonne unique |
| `640–1024px` (tablette) | Bottom nav ou sidebar compacte | 2 colonnes |
| `> 1024px` (desktop) | Sidebar fixe à gauche (240px) | 3 colonnes (feed + contenu + panneau droit) |

La **bottom navigation** sur mobile est animée :
- Changement d'onglet : indicateur qui glisse (spring) sous l'icône active
- Appui : scale 0.85 → 1.1 → 1 (spring, 200ms) + haptic

---

## 4. Accès et installation PWA

Athlr est une **Progressive Web App** — une seule application web installable sur tous les appareils sans passer par un app store.

### Accès direct

Ouvrez **athlr.app** dans votre navigateur préféré. L'application est immédiatement utilisable, même sans installation.

### Installer la PWA

#### Sur iPhone / iPad (iOS 16.4+)
1. Ouvrez **athlr.app** dans **Safari**
2. Appuyez sur l'icône **Partager** (rectangle avec flèche vers le haut)
3. Faites défiler et appuyez sur **Ajouter à l'écran d'accueil**
4. Donnez un nom (Athlr) → **Ajouter**
5. L'icône Athlr apparaît sur votre écran d'accueil
6. L'application s'ouvre en mode plein écran, sans barre Safari

#### Sur Android (Chrome)
1. Ouvrez **athlr.app** dans **Chrome**
2. Une bannière *"Ajouter Athlr à l'écran d'accueil"* apparaît automatiquement
3. Appuyez sur **Installer** — ou via le menu (⋮) → **Ajouter à l'écran d'accueil**
4. L'icône Athlr apparaît sur votre écran d'accueil

#### Sur Desktop (Chrome / Edge / Brave)
1. Ouvrez **athlr.app**
2. Une icône d'installation apparaît dans la barre d'adresse (ordinateur avec flèche)
3. Cliquez → **Installer**
4. Athlr s'ouvre dans sa propre fenêtre sans interface de navigateur

### Fonctionnalités natives débloquées après installation

| Fonctionnalité | Disponible |
|----------------|-----------|
| Notifications push | Oui (demande de permission requise) |
| Plein écran (sans barre navigateur) | Oui |
| Raccourcis écran d'accueil (Créer, Feed, Events) | Oui |
| Accès hors-ligne partiel | Oui (cache Service Worker) |
| Thème de barre de statut (couleur Athlr) | Oui |
| Partage natif (Web Share API) | Oui |
| Géolocalisation en arrière-plan | Limité (selon OS) |

### Mises à jour

Athlr se met à jour **automatiquement** en arrière-plan dès qu'une nouvelle version est déployée. Une bannière discrète apparaît en bas de l'écran : *"Nouvelle version disponible"* → appuyez sur **Mettre à jour** pour recharger.

---

## 5. Créer un compte

### Option 1 — Connexion rapide avec Strava (recommandée)

1. Appuyez sur **Continuer avec Strava**
2. Animation de chargement → redirection vers Strava
3. Autorisez Athlr à lire vos activités et votre profil
4. Retour sur Athlr — votre compte est créé avec vos données Strava
5. Vos activités des 30 derniers jours sont importées
6. Choisissez votre formule d'abonnement → animation d'onboarding

### Option 2 — Connexion avec Google ou Apple

1. Appuyez sur **Continuer avec Google** ou **Continuer avec Apple**
2. Authentification via popup
3. Complétez votre profil sportif (sports, niveau, ville)

### Option 3 — Inscription par email

| Champ | Obligatoire | Notes |
|-------|:-----------:|-------|
| Pseudo | Oui | Unique, visible publiquement |
| Prénom | Oui | |
| Nom | Oui | |
| Email | Oui | |
| Date de naissance | Oui | Minimum 13 ans |
| Mot de passe | Oui | Min. 8 caractères, 1 majuscule, 1 chiffre |
| Sports pratiqués | Recommandé | Jusqu'à 5 sports |
| Niveau | Recommandé | Par sport |
| Ville | Recommandé | Pour les recommandations locales |

### Onboarding animé

Après inscription, un onboarding en **5 étapes animées** guide l'utilisateur :

1. **Bienvenue** — animation du logo Athlr, présentation de la plateforme
2. **Vos sports** — sélection des sports (chips animées, spring au tap)
3. **Votre niveau** — slider animé par sport
4. **Connecter Strava** — optionnel, avec aperçu de ce qui sera synchronisé
5. **Notifications** — demande de permission avec explication (pas de permission sans contexte)

Chaque étape entre avec un `slideUp` et sort avec un `slideUp` inversé.

---

## 6. Connexion et sécurité

### Méthodes de connexion
- Email + mot de passe (Firebase Auth)
- Google (SSO popup)
- Apple (SSO popup)
- Strava (OAuth2 — redirect)

### Authentification à deux facteurs (2FA)
**Paramètres → Sécurité → 2FA** — application TOTP ou SMS.

### Mot de passe oublié
1. Lien **Mot de passe oublié ?** sur l'écran de connexion
2. Saisissez votre email
3. Email de réinitialisation envoyé (lien valable 1 heure)

### Sessions actives
**Paramètres → Sécurité → Sessions** — liste et révocation des sessions.

---

## 7. Abonnements

### Formule Gratuite — €0/mois

| Fonctionnalité | Limite |
|----------------|--------|
| Sync Strava — activités | Illimitée |
| Participation aux événements | 10/mois |
| Crédits de création/mois | 0 |
| Participants max/événement créé | 30 |
| Amis | 50 |
| Clubs | 3 |
| Défis rejoints | 5 |
| Statistiques | 30 derniers jours |
| Fil d'actualité | Inclus |
| Notifications push | Incluses |

### Formule Premium — €6.99/mois *(Recommandée)*

| Fonctionnalité | Valeur |
|----------------|--------|
| Tout le Gratuit | Inclus |
| Participations/mois | Illimitées |
| Crédits création/mois | 5 |
| Participants max/événement | Illimité |
| Amis + Clubs + Défis | Illimités |
| Statistiques | Historique complet |
| Graphiques de progression | Inclus |
| Segments Strava importés | Inclus |
| Événements récurrents | Inclus |
| Export CSV / GPX | Inclus |
| Badge Premium animé | Visible sur le profil |
| Support | Prioritaire |

### Formule Club Pro — €19.99/mois

| Fonctionnalité | Valeur |
|----------------|--------|
| Tout le Premium | Inclus |
| Crédits/mois | Illimités |
| Caisse commune club | Incluse |
| Dashboard admin club | Inclus |
| Communication de masse | Email + Push |
| Page club publique vérifiée | Incluse |
| Classements club avancés | Inclus |
| Export comptable | CSV |
| Support | Dédié |

---

## 8. Le fil d'actualité

La page principale de Athlr. Agrège en temps réel tout ce qui se passe dans votre réseau sportif.

### Types de publications

| Type | Description |
|------|-------------|
| Activité Strava | Course, vélo, natation, randonnée — avec tracé GPS |
| Activité manuelle | Activité saisie directement dans Athlr |
| Événement créé | Un ami ou club organise un événement |
| Défi lancé | Un ami lance un défi |
| Record personnel | Un ami bat son record |
| Objectif atteint | Celebration animée |
| Nouveau membre club | Un ami rejoint un club |

### Interactions

| Action | Animation |
|--------|-----------|
| **Kudos** | Cœur animé + explosion de particules (orange) — synchronisé avec Strava |
| **Commentaire** | Bottom sheet avec input, send button animé |
| **Partager** | Web Share API natif |
| **Défier** | Bottom sheet de création de défi |
| **Swipe pour Kudos** | Swipe droite → Kudos instantané (GestureCard) |

### Filtres

| Filtre | Contenu |
|--------|---------|
| Tout | Toutes les publications |
| Amis | Uniquement vos amis |
| Clubs | Vos clubs |
| Local | Activités dans votre zone |
| Événements | Actualités événements |

### Chargement et scroll infini

- Chargement initial : **Skeleton** animés (shimmer) → fade-in du contenu
- Scroll infini : nouvelles publications chargées automatiquement par batch de 10
- Pull-to-refresh : indicateur de chargement animé en haut, spring de relâchement

---

## 9. Profil athlète

### En-tête

- Photo de profil (synchronisée Strava ou téléchargée)
- Nom, pseudo, ville, sports principaux
- Badge d'abonnement animé (Premium / Club Pro)
- Indicateur de connexion Strava
- Actions : **Suivre**, **Message**, **Défier**

### Statistiques clés

Affichées avec l'animation **NumberTicker** au chargement :

| Stat | Description |
|------|-------------|
| Activités | Total |
| Distance | km cumulés (tous sports) |
| Dénivelé | Mètres totaux |
| Temps d'entraînement | Heures totales |

### Onglets

- **Activités** — liste avec tracé GPS miniature MapBox
- **Événements** — organisés, participations passées, à venir
- **Défis** — en cours et remportés (avec badges)
- **Clubs** — liste avec rôle

### Modifier son profil

| Section | Champs |
|---------|--------|
| Identité | Prénom, Nom, Pseudo, Photo, Bio sportive |
| Localisation | Ville |
| Sports | Sélection + niveau par sport |
| Objectifs | Distance annuelle, fréquence hebdo |
| Matériel | Chaussures, vélos (suivi d'usure) |
| Réseaux | Strava, Instagram, site web |

---

## 10. Connexion Strava

### Lier son compte

1. **Paramètres → Connexions → Connecter Strava**
2. Redirection OAuth2 vers Strava
3. Autorisation des permissions (lecture activités, profil, segments)
4. Retour Athlr — synchronisation démarrée — animation de progression

### Ce qui est synchronisé

| Donnée | Sync | Fréquence |
|--------|------|-----------|
| Activités | Oui | Temps réel (webhook, ~30s) |
| Kudos reçus | Oui | Toutes les heures |
| Profil et photo | Oui | À la connexion |
| Segments et PRs | Premium | Quotidienne |
| Followers Strava | Suggestions | À la connexion |
| Clubs Strava | Suggestions | À la connexion |

### Kudos croisés

Kudos donné sur Athlr → répercuté automatiquement sur Strava, et vice versa.

### Confidentialité respectée

La visibilité des activités Strava (publique / abonnés / privée) est respectée dans Athlr.

---

## 11. Amis et abonnements

### Trouver des amis

| Méthode | Description |
|---------|-------------|
| Import Strava | Vos followers/following Strava suggérés en priorité |
| Import contacts | Recherche dans la base Athlr |
| Recherche pseudo | Recherche directe |
| Recommandations locales | Sportifs actifs dans votre ville |
| Participants communs | Personnes aux mêmes événements |

### Types de relation

| Relation | Description |
|----------|-------------|
| Suivre | Publications dans votre fil (asymétrique) |
| Ami | Relation mutuelle — accès contenus amis |
| Proche | Sous-groupe avec visibilité maximale |

---

## 12. Clubs sportifs

### Rejoindre un club

**Onglet Clubs → Explorer** — recherche par nom, sport, ville, rayon.

- **Club public** → Rejoindre immédiatement
- **Club privé** → Demande à l'admin

### Créer un club (1 crédit)

| Champ | Obligatoire |
|-------|:-----------:|
| Nom | Oui |
| Sport principal | Oui |
| Description | Oui |
| Ville / Région | Oui |
| Confidentialité | Oui |
| Logo + Photo de couverture | Non |
| Règlement | Non |

### Structure d'un club

| Onglet | Contenu |
|--------|---------|
| Accueil | Fil des membres avec animations |
| Événements | Événements du club |
| Membres | Liste et rôles |
| Classement | Leaderboard interne animé (ProgressRing par membre) |
| Défis | Défis du club |
| À propos | Description, règlement |

### Rôles

| Rôle | Permissions |
|------|-------------|
| Membre | Voir, participer |
| Modérateur | + Modérer, valider inscriptions |
| Administrateur | + Gérer membres, créer événements |
| Propriétaire | + Supprimer, transférer |

---

## 13. Mes activités

### Sources

| Source | Méthode |
|--------|---------|
| Strava | Webhook automatique (~30s) |
| Manuelle | Formulaire Athlr |
| Événement | Validé à la participation |

### Fiche activité

- Tracé GPS MapBox interactif (si disponible)
- Métriques animées (NumberTicker)
- Graphiques allure / altitude / FC (Recharts avec animation d'entrée)
- Comparaison vs activité précédente
- Kudos avec animation + commentaires

---

## 14. Défis et challenges

### Types

| Type | Exemple |
|------|---------|
| Distance | 100 km en janvier |
| Durée | 20h d'entraînement en février |
| Dénivelé | Escalader l'Everest virtuel (8848m) |
| Fréquence | 3 sorties/semaine pendant 1 mois |
| Événements | Participer à 5 événements en 2 mois |

### Rejoindre un défi

**Onglet Défis → Explorer** — défis officiels, clubs, amis, locaux.
La progression est suivie automatiquement depuis Strava + Athlr.

### Créer un défi

| Champ | Obligatoire |
|-------|:-----------:|
| Titre + Description | Oui |
| Sport + Métrique + Objectif | Oui |
| Dates début / fin | Oui |
| Visibilité | Oui |
| Badge personnalisé | Non |

Coût : **0 crédit** entre amis, **1 crédit** pour un défi public.

### Page d'un défi

- Barre de progression animée (ProgressRing)
- Classement des participants avec animation de mise à jour en temps réel
- Activités comptabilisées
- Compte à rebours animé

### Badges

Terminer un défi débloque un badge animé sur le profil (animation de déverrouillage au premier affichage).

---

## 15. Classements et leaderboards

### Classements globaux

Filtres : Période (semaine/mois/année/tout) × Sport × Zone (ville/région/France) × Métrique

### Classements de club

Top 3 en podium animé (scale + confettis) + tableau complet.

### Segments (Premium)

Import des segments Strava favoris — classement des membres du club sur ces segments.

---

## 16. Statistiques et progression

### Résumé de la semaine

Métriques animées (NumberTicker) + comparaison semaine précédente.

### Graphiques (Premium)

| Graphique | Type |
|-----------|------|
| Distance/semaine | Histogramme (Recharts, animation de croissance) |
| Allure moyenne | Courbe sur 6 mois |
| Fréquence | Heatmap calendrier (style GitHub) |
| Répartition sports | Donut chart animé |
| Charge d'entraînement | Barres empilées |

### Records personnels

Par sport et distance — animation de celebration (confettis) lors d'un nouveau record.

### Objectifs annuels

ProgressRing animé par objectif + alertes de motivation push au passage de paliers (25%, 50%, 75%, 100%).

---

## 17. Découvrir des événements

### Carte + liste

Carte MapBox avec marqueurs animés (GestureCard, bounce idle) + liste filtrée.

### Filtres

| Filtre | Options |
|--------|---------|
| Localisation | Géoloc auto / Ville |
| Rayon | 5 / 10 / 25 / 50 / 100 km |
| Sport | 20+ sports |
| Date | Aujourd'hui / Semaine / Mois / Calendrier |
| Prix | Gratuit / Payant / Tous |
| Niveau | Débutant → Expert |
| Places | Disponibles uniquement |
| Club | Mes clubs uniquement |

### Carte d'événement

- Titre, sport, date, lieu, distance, places, prix, niveau
- "*3 de vos amis participent*" (avec leurs avatars)
- Boutons **Rejoindre !** et **Détails** avec micro-animation au tap

---

## 18. Rejoindre un événement

### Page détail

- Photo de couverture avec parallax scroll
- Informations complètes + carte MapBox
- Liste des participants avec avatars (stagger animation)
- "*X de vos amis participent*"
- Avis post-événement

### Inscription

| Type | Processus |
|------|-----------|
| Automatique | Tap → animation de confirmation → notification |
| Sur approbation | Formulaire de demande → attente → notification résultat |
| Sur invitation | Notification d'invitation → Accepter / Refuser |

### Liste d'attente

Si complet : **Rejoindre la liste d'attente** → notification automatique si place disponible.

---

## 19. Créer un événement

Coût : **1 crédit**. Accès depuis le bouton flottant `+` ou depuis une page club.

### Formulaire multi-étapes animé

Le formulaire est découpé en **étapes** avec transitions `slideInRight` entre elles. Une barre de progression animée indique l'avancement.

| Étape | Sections |
|-------|---------|
| 1 | Titre, description, photo de couverture, tags |
| 2 | Date/heure début et fin, adresse, point GPS |
| 3 | Sport, type, niveau, participants max, prix |
| 4 | Visibilité, type d'inscription, liste d'attente, club associé |
| 5 | Contributions et paiement |
| 6 | Options avancées (invités, contacts, récurrence) |
| 7 | Politiques d'annulation et remboursement |
| Résumé | Aperçu complet avant confirmation |

### Récurrence (Premium)

Quotidien / Hebdomadaire (jours sélectionnables) / Mensuel — chaque occurrence consomme 1 crédit à sa publication.

---

## 20. Gérer mes événements

**Profil → Mes événements** ou depuis une page club.

### Vue organisateur

Statut, inscrits/places, liste d'attente, prochaine action suggérée.

### Gestion des inscriptions

| Action | Description |
|--------|-------------|
| Valider | Confirmer une demande |
| Refuser | Refuser avec message optionnel |
| Retirer | Retirer un participant |
| Promouvoir | Passer de liste d'attente à confirmé |
| Contacter | Message individuel ou collectif |

### Post-événement

- Taux de participation
- Note moyenne + avis
- Activités Strava associées
- Export CSV des participants

---

## 21. Le système de crédits

### Gagner des crédits

| Action | Crédits |
|--------|---------|
| 5 participations (Gratuit) | +1 |
| 3 participations (Premium) | +1 |
| Inviter un ami inscrit | +2 |
| Compléter un défi officiel | +1 à +5 |
| Crédits mensuels Premium | +5 |
| Crédits Club Pro | Illimités |

### Dépenser des crédits

| Action | Coût |
|--------|------|
| Créer un événement | 1 crédit |
| Créer un club | 1 crédit |
| Créer un défi public | 1 crédit |
| Événement récurrent (par occurrence) | 1 crédit |

### Onglet Crédits

- Solde avec ProgressRing animé
- Graphique d'évolution sur 3 mois
- Historique filtrable : Tout / Gains / Achats / Dépenses
- Animation NumberTicker sur le solde à l'ouverture

---

## 22. Acheter des crédits

| Pack | Prix | Prix unitaire | Économie |
|------|------|--------------|---------|
| 1 crédit | €1.99 | €1.99 | — |
| 5 crédits | €7.99 | €1.60 | -20% |
| 10 crédits | €12.99 | €1.30 | -35% *(Populaire)* |
| 25 crédits | €24.99 | €1.00 | -50% |
| 50 crédits | €39.99 | €0.80 | -60% |
| 100 crédits | €69.99 | €0.70 | -65% |

Paiement via Stripe — carte, Apple Pay, Google Pay. Crédits ajoutés instantanément avec animation de confettis + NumberTicker.

---

## 23. Notifications

### Types

| Catégorie | Exemples |
|-----------|---------|
| Social | Nouveau follower, Kudos, commentaire |
| Activités | Sync Strava, record personnel (célébration push) |
| Événements | Inscription confirmée, rappel J-1, modification |
| Défis | Invitation, palier atteint, fin de défi |
| Clubs | Nouveau membre, événement club |
| Crédits | Crédit gagné, solde faible |

### Gestion

**Paramètres → Notifications** — activation par catégorie, canal (Push / Email / Les deux), heure de silence.

---

## 24. Confidentialité

### Niveaux de visibilité

| Réglage | Public | Amis | Privé |
|---------|:------:|:----:|:-----:|
| Profil | Tous | Amis | Moi |
| Activités | Oui | Oui | Non |
| Statistiques | Oui | Oui | Non |
| Clubs | Oui | Oui | Non |

Chaque activité peut avoir sa propre visibilité, indépendamment du profil.

### RGPD

- Export données : **Paramètres → Confidentialité → Télécharger mes données**
- Suppression du compte : **Paramètres → Confidentialité → Supprimer mon compte**
- Révocation Strava : depuis Strava ou Athlr à tout moment

---

## 25. FAQ

**Q: Athlr remplace-t-il Strava ?**
Non. Athlr est complémentaire. Strava pour le tracking GPS, Athlr pour la couche sociale, les événements locaux, les clubs et les défis collectifs.

**Q: Mes données Strava sont-elles sécurisées ?**
Oui. OAuth2 officiel Strava — nous ne stockons jamais votre mot de passe Strava. Révocable à tout moment.

**Q: Mes activités Strava apparaissent-elles automatiquement ?**
Oui, via webhook. Dans les 30 secondes après la fin d'une activité.

**Q: Puis-je utiliser Athlr sans Strava ?**
Oui. Strava est recommandé mais facultatif. Vous pouvez saisir vos activités manuellement.

**Q: L'application fonctionne-t-elle sans connexion ?**
Partiellement. Les dernières données chargées sont disponibles hors-ligne grâce au Service Worker. Les nouvelles actions nécessitent une connexion.

**Q: Les crédits expirent-ils ?**
Non, jamais.

**Q: Puis-je désactiver les animations ?**
Oui. **Paramètres → Accessibilité → Réduire les animations**. Athlr respecte aussi automatiquement le réglage système `prefers-reduced-motion`.

**Q: La PWA est-elle aussi bien qu'une app native ?**
Sur Android Chrome et Safari iOS 16.4+, la PWA offre une expérience très proche du natif : plein écran, notifications push, icône d'écran d'accueil, gestures fluides.

**Q: Mon paiement est-il sécurisé ?**
Oui. Stripe PCI-DSS niveau 1. Athlr ne stocke aucune donnée bancaire.

**Q: Comment contacter le support ?**
**Paramètres → Aide → Contacter le support**. Support prioritaire pour les abonnés Premium et Club Pro.

---

## Annexe — Comparaison Athlr vs Strava

| Fonctionnalité | Strava | Athlr |
|----------------|:------:|:-----:|
| Tracking GPS | Natif | Via Strava |
| Segments | Oui | Import Strava (Premium) |
| Kudos | Oui | Oui (synchronisés) |
| Clubs | Basique | Avancé (événements, caisse, classements) |
| Événements locaux | Non | Oui |
| Création d'événements | Non | Oui |
| Défis collectifs | Oui (limité) | Oui (avancé) |
| Réseau social local | Non | Oui |
| Carte des événements | Non | Oui |
| Paiement intégré | Non | Oui (Stripe) |
| PWA installable | Non | Oui (Android, iOS, Desktop) |
| Motion design | Basique | Avancé (Framer Motion) |
| Mode hors-ligne | Non | Partiel (Service Worker) |
| Prix de base | Gratuit / €11.99/mois | Gratuit / €6.99/mois |

---

*Athlr — Guide Utilisateur & Vision Produit — Mars 2026*
*[athlr.app](https://athlr.app) — support@athlr.app*
