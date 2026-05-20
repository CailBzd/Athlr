# Athlr — Checklist de Déploiement

> Statut : ⬜ = À faire · ✅ = Fait · 🔄 = En cours

---

## 1. Firebase

### Projet Firebase
- [ ] Créer un projet sur [console.firebase.google.com](https://console.firebase.google.com)
- [ ] Activer **Authentication** → Email/Password, Google, Apple
- [ ] Activer **Cloud Firestore** (mode Production, région `europe-west1`)
- [ ] Activer **Cloud Storage** (région `europe-west1`)
- [ ] Activer **Cloud Messaging** (FCM)

### Clés & credentials
- [ ] Copier les clés de config web dans `.env.local` :
  ```
  NEXT_PUBLIC_FIREBASE_API_KEY=
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
  NEXT_PUBLIC_FIREBASE_PROJECT_ID=
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
  NEXT_PUBLIC_FIREBASE_APP_ID=
  ```
- [ ] Générer un **Service Account** (Paramètres projet → Comptes de service → Générer une nouvelle clé privée)
- [ ] Encoder en base64 : `base64 -i service-account.json`
- [ ] Ajouter dans les variables Vercel : `FIREBASE_SERVICE_ACCOUNT_BASE64=<valeur>`

### Règles Firestore
```js
// Règles de sécurité Firestore (firestore.rules)
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Utilisateurs — lecture publique des profils, écriture uniquement par soi-même
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;

      match /creditTransactions/{txId} {
        allow read: if request.auth.uid == userId;
        allow write: if false; // uniquement via Cloud Functions / Admin SDK
      }
    }

    // Activités — lecture par followers, écriture par propriétaire
    match /activities/{activityId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }

    // Événements — lecture publique, création authentifiée
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.organizerId;
    }

    // Clubs
    match /clubs/{clubId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.ownerId;

      match /members/{memberId} {
        allow read: if request.auth != null;
        allow write: if request.auth.uid == memberId;
      }
    }

    // Challenges
    match /challenges/{challengeId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.creatorId;

      match /participants/{participantId} {
        allow read: if request.auth != null;
        allow write: if request.auth.uid == participantId;
      }
    }

    // Notifications — lecture/écriture uniquement par propriétaire
    match /notifications/{userId}/items/{notifId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

### Index Firestore
Créer dans `firestore.indexes.json` ou via console :
- `activities` : `userId ASC, createdAt DESC`
- `activities` : `visibility ASC, createdAt DESC`
- `events` : `date ASC, status ASC`
- `clubs` : `sport ASC, memberCount DESC`
- `challenges` : `status ASC, endDate ASC`

---

## 2. Strava

- [ ] Créer une app sur [strava.com/settings/api](https://strava.com/settings/api)
- [ ] Renseigner **Authorization Callback Domain** : `athlr.app` (ou `<votre-projet>.vercel.app` en test)
- [ ] Copier le **Client ID** dans `.env.local` : `STRAVA_CLIENT_ID=`
- [ ] Le **Client Secret** est déjà renseigné : `STRAVA_CLIENT_SECRET=43a14ace6c2436ea664cbc35c3ceb01918430d71`
- [ ] Configurer le **Webhook Strava** (après déploiement) :
  ```bash
  curl -X POST https://www.strava.com/api/v3/push_subscriptions \
    -F client_id=VOTRE_CLIENT_ID \
    -F client_secret=VOTRE_CLIENT_SECRET \
    -F callback_url=https://athlr.app/api/strava/webhook \
    -F verify_token=VOTRE_STRAVA_WEBHOOK_VERIFY_TOKEN
  ```
- [ ] Ajouter `STRAVA_WEBHOOK_VERIFY_TOKEN` dans `.env.local` et Vercel

---

## 3. Stripe

### Configuration
- [ ] Créer un compte sur [dashboard.stripe.com](https://dashboard.stripe.com)
- [ ] Copier les clés dans `.env.local` :
  ```
  STRIPE_SECRET_KEY=sk_live_...
  STRIPE_PUBLISHABLE_KEY=pk_live_...
  ```
- [ ] Utiliser les clés **test** (`sk_test_...`) pendant le développement

### Produits & Prix à créer dans Stripe Dashboard

**Crédits (paiement unique) :**
| Produit | Prix | ID à utiliser |
|---------|------|---------------|
| 10 crédits | 1,99 € | `price_credits_10` |
| 50 crédits | 7,99 € | `price_credits_50` |
| 120 crédits | 14,99 € | `price_credits_120` |

> Ajouter dans les métadonnées du produit : `credits: 10` / `50` / `120`

**Abonnements (récurrents mensuels) :**
| Produit | Prix | ID à utiliser |
|---------|------|---------------|
| Premium | 4,99 €/mois | `price_premium_monthly` |
| Club Pro | 14,99 €/mois | `price_club_pro_monthly` |

> ⚠️ Les IDs de prix dans Stripe doivent correspondre exactement à ceux dans `PLAN_MAP` du webhook.

### Webhook Stripe
- [ ] Dans Stripe Dashboard → Développeurs → Webhooks → Ajouter un endpoint
- [ ] URL : `https://athlr.app/api/stripe/webhook`
- [ ] Événements à écouter :
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
- [ ] Copier le **Signing Secret** dans `.env.local` : `STRIPE_WEBHOOK_SECRET=whsec_...`

### Test webhook en local
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

---

## 4. Vercel

### Déploiement initial
- [ ] `npm install -g vercel` puis `vercel login`
- [ ] Dans le dossier du projet : `vercel` (lier au projet)
- [ ] Ou connecter le repo GitHub depuis le dashboard Vercel

### Variables d'environnement
Toutes les variables de `.env.example` doivent être définies dans **Vercel Dashboard → Settings → Environment Variables** :

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
FIREBASE_SERVICE_ACCOUNT_BASE64
STRAVA_CLIENT_ID
STRAVA_CLIENT_SECRET
STRAVA_WEBHOOK_VERIFY_TOKEN
STRIPE_SECRET_KEY
STRIPE_PUBLISHABLE_KEY
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_MAPBOX_TOKEN
NEXT_PUBLIC_APP_URL
```

### Configuration Vercel (`vercel.json`)
```json
{
  "rewrites": [
    { "source": "/sw.js", "destination": "/sw.js" }
  ],
  "headers": [
    {
      "source": "/sw.js",
      "headers": [{ "key": "Service-Worker-Allowed", "value": "/" }]
    }
  ]
}
```

### Domaine personnalisé
- [ ] Dans Vercel Dashboard → Domains → Ajouter `athlr.app`
- [ ] Configurer les DNS chez votre registrar :
  ```
  A     @       76.76.21.21
  CNAME www     cname.vercel-dns.com
  ```
- [ ] Attendre propagation DNS (15 min – 48h)
- [ ] Vérifier HTTPS automatique via Let's Encrypt

---

## 5. Mapbox

- [ ] Créer un compte sur [mapbox.com](https://www.mapbox.com)
- [ ] Créer un token d'accès public
- [ ] Ajouter dans `.env.local` : `NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1...`
- [ ] Restreindre le token aux URLs autorisées (athlr.app)

---

## 6. Nom de domaine

- [ ] Enregistrer `athlr.app` (ou `athlr.fr`) sur OVH / Namecheap / Google Domains
- [ ] Configurer DNS vers Vercel (voir section Vercel)
- [ ] Configurer les redirections : `www.athlr.app` → `athlr.app`
- [ ] Mettre à jour `NEXT_PUBLIC_APP_URL=https://athlr.app` dans Vercel

---

## 7. Apple Sign-In (App Store obligatoire si Google SSO)

- [ ] Créer un compte [Apple Developer](https://developer.apple.com) (99 $/an)
- [ ] Créer un **Service ID** : `app.athlr.web`
- [ ] Configurer les domaines autorisés : `athlr.app`
- [ ] Créer une clé privée (type Sign In with Apple)
- [ ] Renseigner dans Firebase Authentication → Sign-in method → Apple

---

## 8. Légalité & Conformité

### Documents obligatoires (déjà créés dans l'app)
- [ ] CGU accessibles sur `/cgu`
- [ ] Politique de confidentialité sur `/confidentialite`
- [ ] Mentions légales sur `/mentions-legales`
- [ ] Politique de cookies sur `/cookies`

### Avant mise en production
- [ ] Remplir les placeholders `[NOM SOCIÉTÉ]`, `[ADRESSE]`, `[SIRET]` dans les pages légales
- [ ] Faire relire les CGU par un juriste si commercial
- [ ] Implémenter le bandeau cookie (consentement RGPD)
- [ ] Enregistrer le traitement de données à la CNIL (déclaration obligatoire si DPO requis)
- [ ] Vérifier la conformité PCI-DSS (Stripe gère cela automatiquement — ne jamais stocker de données CB)
- [ ] Vérifier les mentions de prix TTC (TVA française 20%)
- [ ] Ajouter conditions de remboursement pour les crédits (14 jours légaux pour les achats en ligne)

### RGPD — Actions techniques
- [ ] Implémenter endpoint de suppression de compte (`DELETE /api/me`)
- [ ] Implémenter endpoint d'export des données (`GET /api/me/export`) — obligatoire RGPD Art.20
- [ ] Journaliser les consentements cookies
- [ ] Durée de conservation : configurer TTL Firestore ou Cloud Functions de nettoyage
- [ ] Chiffrement au repos : activé par défaut sur Firebase Firestore ✅

---

## 9. Monitoring & Observabilité

- [ ] Activer **Vercel Analytics** (Web Vitals)
- [ ] Activer **Vercel Speed Insights**
- [ ] Configurer **Sentry** pour le suivi des erreurs :
  ```bash
  npm install @sentry/nextjs
  npx @sentry/wizard@latest -i nextjs
  ```
  Variables : `SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`
- [ ] Configurer des alertes Firebase (quotas, erreurs Auth)
- [ ] Configurer des alertes Stripe (paiements échoués, litiges)

---

## 10. PWA & Mobile

- [ ] Vérifier que `manifest.json` est accessible à `/manifest.json`
- [ ] Vérifier que `sw.js` est accessible à `/sw.js`
- [ ] Tester l'installation PWA sur Android (Chrome) et iOS (Safari)
- [ ] Générer les icônes PWA complètes (72, 96, 128, 144, 152, 192, 384, 512px) depuis `athlr.jpg`
  - Outil : [pwa-asset-generator](https://github.com/elegantapp/pwa-asset-generator)
  ```bash
  npx pwa-asset-generator public/athlr.jpg public/icons --manifest public/manifest.json
  ```
- [ ] Tester les notifications push sur mobile
- [ ] Vérifier le mode offline (`/offline.html`)

---

## 11. SEO & Performance

- [ ] Vérifier les meta tags OpenGraph (titre, description, image)
- [ ] Ajouter `robots.txt` :
  ```
  User-agent: *
  Allow: /
  Disallow: /api/
  Disallow: /onboarding
  Sitemap: https://athlr.app/sitemap.xml
  ```
- [ ] Générer un `sitemap.xml` (pages publiques)
- [ ] Passer Lighthouse : viser 90+ sur Performance, Accessibility, Best Practices, SEO
- [ ] Configurer les images avec `next/image` (domaines Strava, Firebase Storage)

---

## 12. Tests pré-lancement

- [ ] **Auth flow** : inscription email, Google, Apple, mot de passe oublié
- [ ] **Strava** : connexion OAuth, sync activités, webhook
- [ ] **Feed** : scroll infini, kudos, filtres
- [ ] **Événements** : créer, rejoindre, carte MapBox
- [ ] **Clubs** : créer, rejoindre, quitter
- [ ] **Défis** : créer, rejoindre, leaderboard
- [ ] **Paiements Stripe** : achat crédits (test card 4242...), abonnement, annulation
- [ ] **Webhook Stripe** : vérifier que les crédits/plans sont bien mis à jour en Firestore
- [ ] **Notifications push** : envoi depuis l'app, réception sur mobile
- [ ] **PWA** : installation, mode offline, navigation
- [ ] **RGPD** : suppression de compte, export de données
- [ ] **Responsive** : mobile (375px), tablette (768px), desktop (1280px)

---

## Récapitulatif des variables d'environnement

| Variable | Source | Obligatoire |
|----------|--------|-------------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Console | ✅ |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Console | ✅ |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase Console | ✅ |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Console | ✅ |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Console | ✅ |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase Console | ✅ |
| `FIREBASE_SERVICE_ACCOUNT_BASE64` | Firebase Console | ✅ (serveur) |
| `STRAVA_CLIENT_ID` | strava.com/settings/api | ✅ |
| `STRAVA_CLIENT_SECRET` | strava.com/settings/api | ✅ |
| `STRAVA_WEBHOOK_VERIFY_TOKEN` | Générer (ex: `openssl rand -hex 32`) | ✅ |
| `STRIPE_SECRET_KEY` | Stripe Dashboard | ✅ |
| `STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard | ✅ (public) |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard (Webhooks) | ✅ |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | mapbox.com | ✅ |
| `NEXT_PUBLIC_APP_URL` | Votre domaine | ✅ |

---

*Dernière mise à jour : 2026-03-27*
