import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Athlr",
  description: "Politique de confidentialité et traitement des données personnelles d'Athlr.",
};

export default function ConfidentialitePage() {
  return (
    <article className="prose-legal">
      <h1>Politique de confidentialité</h1>
      <p className="text-sm text-[var(--muted)]">Dernière mise à jour : 1er janvier 2024</p>

      <h2>1. Responsable du traitement</h2>
      <p>
        Le responsable du traitement de vos données personnelles est :<br />
        <strong>PITOU SOFTWARE</strong><br />
        Vallet, Loire-Atlantique (44)<br />
        Représentée par Pierre BIZARD, CEO<br />
        E-mail : <a href="mailto:privacy@athlr.app" className="text-[var(--primary)] hover:underline">privacy@athlr.app</a>
      </p>

      <h2>2. Données collectées</h2>

      <h3>2.1 Données d&apos;identification</h3>
      <ul>
        <li>Nom, prénom, nom d&apos;utilisateur</li>
        <li>Adresse e-mail</li>
        <li>Photo de profil (optionnelle)</li>
        <li>Ville (optionnelle)</li>
        <li>Date de naissance (optionnelle, pour vérification d&apos;âge)</li>
      </ul>

      <h3>2.2 Données sportives</h3>
      <ul>
        <li>Activités sportives importées depuis Strava (distance, durée, dénivelé, tracé GPS)</li>
        <li>Sports pratiqués et niveaux déclarés</li>
        <li>Statistiques de performance (distance totale, temps, fréquence cardiaque si disponible)</li>
        <li>Participations à des événements et défis</li>
      </ul>

      <h3>2.3 Données de localisation</h3>
      <p>
        Les tracés GPS de vos activités sont importés depuis Strava avec votre consentement.
        Athlr ne collecte pas votre localisation en temps réel. Vous pouvez choisir de rendre
        votre localisation approximative pour les activités (zone de départ/arrivée masquée).
      </p>

      <h3>2.4 Données de paiement</h3>
      <p>
        Les transactions de paiement sont entièrement gérées par notre prestataire{" "}
        <strong>Stripe</strong>. Athlr ne collecte ni ne stocke jamais vos coordonnées bancaires
        (numéro de carte, CVV). Seuls l&apos;historique des transactions et le statut de votre
        abonnement sont conservés dans notre système.
      </p>

      <h3>2.5 Données techniques</h3>
      <ul>
        <li>Adresse IP et données de connexion</li>
        <li>Type d&apos;appareil, navigateur et système d&apos;exploitation</li>
        <li>Journaux d&apos;activité (pages visitées, fonctionnalités utilisées)</li>
        <li>Token FCM pour les notifications push (si activées)</li>
      </ul>

      <h2>3. Finalités et bases légales du traitement</h2>

      <table>
        <thead>
          <tr>
            <th>Finalité</th>
            <th>Base légale</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Création et gestion de votre compte</td>
            <td>Exécution du contrat</td>
          </tr>
          <tr>
            <td>Fourniture des services Athlr</td>
            <td>Exécution du contrat</td>
          </tr>
          <tr>
            <td>Traitement des paiements</td>
            <td>Exécution du contrat</td>
          </tr>
          <tr>
            <td>Envoi de notifications push</td>
            <td>Consentement</td>
          </tr>
          <tr>
            <td>Envoi d&apos;e-mails transactionnels</td>
            <td>Intérêt légitime</td>
          </tr>
          <tr>
            <td>Amélioration de la plateforme (analytics)</td>
            <td>Intérêt légitime</td>
          </tr>
          <tr>
            <td>Respect des obligations légales</td>
            <td>Obligation légale</td>
          </tr>
        </tbody>
      </table>

      <h2>4. Durée de conservation</h2>
      <ul>
        <li><strong>Données de compte actif :</strong> conservées pendant toute la durée du compte</li>
        <li><strong>Données après suppression du compte :</strong> supprimées sous 30 jours, sauf obligation légale</li>
        <li><strong>Données de paiement :</strong> conservées 10 ans (obligation comptable)</li>
        <li><strong>Journaux techniques :</strong> conservés 12 mois</li>
        <li><strong>Données d&apos;activité sportive :</strong> conservées pendant la durée du compte</li>
      </ul>

      <h2>5. Vos droits</h2>
      <p>Conformément au RGPD, vous disposez des droits suivants :</p>
      <ul>
        <li><strong>Droit d&apos;accès :</strong> obtenir une copie de vos données personnelles</li>
        <li><strong>Droit de rectification :</strong> corriger des données inexactes ou incomplètes</li>
        <li><strong>Droit à l&apos;effacement :</strong> demander la suppression de vos données («&nbsp;droit à l&apos;oubli&nbsp;»)</li>
        <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré et lisible par machine</li>
        <li><strong>Droit d&apos;opposition :</strong> vous opposer au traitement de vos données à des fins de prospection</li>
        <li><strong>Droit à la limitation :</strong> demander la suspension temporaire du traitement</li>
        <li><strong>Droit de retrait du consentement :</strong> retirer votre consentement à tout moment</li>
      </ul>
      <p>
        Pour exercer ces droits, contactez-nous à{" "}
        <a href="mailto:privacy@athlr.app" className="text-[var(--primary)] hover:underline">privacy@athlr.app</a>{" "}
        ou depuis la section «&nbsp;Paramètres → Compte&nbsp;» de l&apos;application.
        Nous répondons à toute demande dans un délai de 30 jours.
      </p>

      <h2>6. Partage des données</h2>
      <p>Athlr ne vend pas vos données personnelles. Vos données peuvent être partagées avec :</p>
      <ul>
        <li><strong>Google Firebase :</strong> authentification, base de données, stockage (Google Cloud, UE)</li>
        <li><strong>Stripe :</strong> traitement sécurisé des paiements (certifié PCI-DSS)</li>
        <li><strong>Strava :</strong> synchronisation de vos activités sportives (avec votre autorisation)</li>
        <li><strong>Mapbox :</strong> affichage des cartes et tracés d&apos;activités</li>
        <li><strong>Vercel :</strong> hébergement de la plateforme</li>
      </ul>
      <p>Tous nos prestataires sont soumis à des accords de traitement des données conformes au RGPD.</p>

      <h2>7. Transferts hors Union Européenne</h2>
      <p>
        Certains de nos prestataires sont basés aux États-Unis (Google/Firebase, Stripe, Vercel,
        Mapbox). Ces transferts sont encadrés par des <strong>Clauses Contractuelles Types</strong> (CCT)
        approuvées par la Commission européenne, garantissant un niveau de protection adéquat
        de vos données.
      </p>

      <h2>8. Cookies</h2>
      <p>
        Pour plus d&apos;informations sur l&apos;utilisation des cookies, consultez notre{" "}
        <a href="/cookies" className="text-[var(--primary)] hover:underline">Politique de cookies</a>.
      </p>

      <h2>9. Sécurité</h2>
      <p>
        Athlr met en œuvre des mesures techniques et organisationnelles appropriées pour
        protéger vos données contre tout accès non autorisé, divulgation, altération ou
        destruction. Vos données sont chiffrées au repos et en transit. L&apos;authentification
        utilise des protocoles sécurisés (OAuth 2.0, Firebase Auth).
      </p>

      <h2>10. Autorité de contrôle</h2>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous avez le droit d&apos;introduire
        une réclamation auprès de la <strong>CNIL</strong> :{" "}
        <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
          www.cnil.fr
        </a>
        {" "}— 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.
      </p>

      <h2>11. Contact</h2>
      <p>
        Pour toute question relative à la protection de vos données personnelles :<br />
        <a href="mailto:privacy@athlr.app" className="text-[var(--primary)] hover:underline">privacy@athlr.app</a>
      </p>
    </article>
  );
}
