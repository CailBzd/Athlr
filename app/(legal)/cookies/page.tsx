import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de cookies — Athlr",
  description: "Politique de cookies et traceurs de la plateforme Athlr.",
};

export default function CookiesPage() {
  return (
    <article className="prose-legal">
      <h1>Politique de cookies</h1>
      <p className="text-sm text-[var(--muted)]">Dernière mise à jour : 1er janvier 2024</p>

      <h2>1. Qu&apos;est-ce qu&apos;un cookie ?</h2>
      <p>
        Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, smartphone,
        tablette) lors de la visite d&apos;un site web. Il permet au site de mémoriser vos préférences
        et d&apos;améliorer votre expérience de navigation.
      </p>
      <p>
        Athlr est une Progressive Web App (PWA) qui utilise principalement le stockage local du
        navigateur (<em>localStorage</em>, <em>IndexedDB</em>) et les tokens de session, plutôt
        que des cookies traditionnels.
      </p>

      <h2>2. Cookies et traceurs utilisés</h2>

      <h3>2.1 Cookies strictement nécessaires</h3>
      <p>Ces cookies sont indispensables au fonctionnement de la plateforme. Ils ne peuvent pas être désactivés.</p>

      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Finalité</th>
            <th>Durée</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>__session</code></td>
            <td>Maintien de la session utilisateur (Firebase Auth)</td>
            <td>Session</td>
          </tr>
          <tr>
            <td><code>firebase:authUser</code></td>
            <td>Stockage du token d&apos;authentification Firebase</td>
            <td>Jusqu&apos;à déconnexion</td>
          </tr>
          <tr>
            <td><code>theme</code></td>
            <td>Préférence de thème (clair/sombre)</td>
            <td>1 an</td>
          </tr>
        </tbody>
      </table>

      <h3>2.2 Cookies de performance et d&apos;analyse</h3>
      <p>Ces cookies nous aident à comprendre comment les utilisateurs utilisent la plateforme afin de l&apos;améliorer.</p>

      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>Finalité</th>
            <th>Durée</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Vercel Analytics</td>
            <td>Mesure de l&apos;audience et des performances (données anonymisées)</td>
            <td>90 jours</td>
          </tr>
          <tr>
            <td>Firebase Performance</td>
            <td>Mesure des performances techniques de l&apos;application</td>
            <td>90 jours</td>
          </tr>
        </tbody>
      </table>

      <h3>2.3 Cookies tiers</h3>

      <p><strong>Stripe (paiements)</strong></p>
      <p>
        Stripe utilise des cookies pour la prévention de la fraude et la sécurité des paiements.
        Ces cookies sont déposés uniquement lors du processus de paiement.{" "}
        <a href="https://stripe.com/fr/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
          Politique de confidentialité Stripe
        </a>
      </p>

      <p><strong>Strava (OAuth)</strong></p>
      <p>
        Lors de la connexion de votre compte Strava, Strava peut déposer des cookies de session
        OAuth. Ces cookies sont supprimés après l&apos;authentification.{" "}
        <a href="https://www.strava.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
          Politique de confidentialité Strava
        </a>
      </p>

      <p><strong>Mapbox (cartographie)</strong></p>
      <p>
        Mapbox utilise des cookies pour la gestion des tuiles de carte et l&apos;optimisation de
        l&apos;affichage des cartes.{" "}
        <a href="https://www.mapbox.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
          Politique de confidentialité Mapbox
        </a>
      </p>

      <h2>3. Notifications push</h2>
      <p>
        Athlr peut, avec votre consentement explicite, stocker un token de notification push
        (FCM Token) sur notre serveur. Ce token permet de vous envoyer des notifications sur
        votre appareil. Vous pouvez révoquer ce consentement à tout moment depuis{" "}
        <strong>Paramètres → Notifications</strong>.
      </p>

      <h2>4. Comment gérer les cookies</h2>

      <h3>4.1 Depuis l&apos;application</h3>
      <p>
        Vous pouvez gérer vos préférences de notifications directement depuis{" "}
        <strong>Paramètres → Notifications</strong>.
      </p>

      <h3>4.2 Depuis votre navigateur</h3>
      <p>Vous pouvez configurer votre navigateur pour accepter ou refuser les cookies :</p>
      <ul>
        <li><strong>Chrome :</strong> Paramètres → Confidentialité et sécurité → Cookies</li>
        <li><strong>Firefox :</strong> Paramètres → Vie privée et sécurité → Cookies</li>
        <li><strong>Safari :</strong> Préférences → Confidentialité → Cookies</li>
        <li><strong>Edge :</strong> Paramètres → Confidentialité, recherche et services → Cookies</li>
      </ul>
      <p>
        Notez que la désactivation des cookies strictement nécessaires peut affecter le
        fonctionnement de l&apos;application, notamment la connexion à votre compte.
      </p>

      <h2>5. Consentement</h2>
      <p>
        Conformément aux recommandations de la CNIL, les cookies strictement nécessaires
        ne requièrent pas votre consentement. Pour les cookies analytiques et tiers, nous
        recueillons votre consentement via notre bandeau de cookies lors de votre première visite.
      </p>
      <p>
        Vous pouvez retirer votre consentement à tout moment en cliquant sur le lien
        «&nbsp;Gérer mes cookies&nbsp;» accessible en bas de toutes les pages.
      </p>

      <h2>6. Contact</h2>
      <p>
        Pour toute question sur notre utilisation des cookies :{" "}
        <a href="mailto:privacy@athlr.app" className="text-[var(--primary)] hover:underline">privacy@athlr.app</a>
      </p>
    </article>
  );
}
