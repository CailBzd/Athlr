import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales — Athlr",
  description: "Mentions légales de la plateforme Athlr.",
};

export default function MentionsLegalesPage() {
  return (
    <article className="prose-legal">
      <h1>Mentions légales</h1>
      <p className="text-sm text-[var(--muted)]">Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance en l&apos;économie numérique (LCEN)</p>

      <h2>1. Éditeur du site</h2>
      <p>
        <strong>Raison sociale :</strong> PITOU SOFTWARE<br />
        <strong>Siège social :</strong> Vallet, Loire-Atlantique (44)<br />
        <strong>Immatriculation :</strong> En cours<br />
        <strong>E-mail :</strong> <a href="mailto:contact@athlr.app" className="text-[var(--primary)] hover:underline">contact@athlr.app</a>
      </p>

      <h2>2. Directeur de la publication</h2>
      <p>
        Pierre BIZARD, en qualité de CEO de PITOU SOFTWARE.<br />
        <strong>Contact :</strong> <a href="mailto:contact@athlr.app" className="text-[var(--primary)] hover:underline">contact@athlr.app</a>
      </p>

      <h2>3. Hébergeur</h2>
      <p>
        <strong>Raison sociale :</strong> Vercel Inc.<br />
        <strong>Adresse :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
        <strong>Site web :</strong>{" "}
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
          vercel.com
        </a>
      </p>
      <p>
        <strong>Hébergement de la base de données :</strong> Google Firebase (Google Cloud Platform)<br />
        <strong>Région :</strong> Europe de l&apos;Ouest (europe-west1)<br />
        <strong>Adresse :</strong> Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, États-Unis
      </p>

      <h2>4. Propriété intellectuelle</h2>
      <p>
        L&apos;ensemble des éléments constituant le site Athlr (textes, graphiques, logiciels, photographies,
        images, sons, plans, noms, logos, marques, créations et œuvres protégeables diverses, bases
        de données, etc.) est la propriété exclusive de PITOU SOFTWARE ou de ses partenaires.
      </p>
      <p>
        Ces éléments sont protégés par les lois françaises et internationales relatives à la
        propriété intellectuelle. Toute reproduction, représentation, modification, publication,
        adaptation ou exploitation de tout ou partie de ces éléments, par quelque procédé que ce
        soit, est interdite sans l&apos;autorisation préalable écrite de PITOU SOFTWARE, sous peine de
        poursuites judiciaires.
      </p>

      <h2>5. Données personnelles</h2>
      <p>
        Le traitement des données personnelles des utilisateurs est décrit dans notre{" "}
        <a href="/confidentialite" className="text-[var(--primary)] hover:underline">
          Politique de confidentialité
        </a>
        . Le site est déclaré auprès de la Commission Nationale de l&apos;Informatique et des Libertés (CNIL).
      </p>

      <h2>6. Cookies</h2>
      <p>
        Le site utilise des cookies. Pour en savoir plus, consultez notre{" "}
        <a href="/cookies" className="text-[var(--primary)] hover:underline">Politique de cookies</a>.
      </p>

      <h2>7. Limitation de responsabilité</h2>
      <p>
        Athlr met tout en œuvre pour offrir aux utilisateurs des informations et/ou outils
        disponibles et vérifiés, mais ne saurait être tenu responsable des erreurs, d&apos;une
        absence de disponibilité des fonctionnalités et/ou de la présence de virus sur son site.
      </p>
      <p>
        Les liens hypertextes mis en place dans le cadre du présent site internet en direction
        d&apos;autres ressources présentes sur le réseau internet ne sauraient engager la
        responsabilité d&apos;Athlr.
      </p>

      <h2>8. Médiation</h2>
      <p>
        Conformément aux articles L.611-1 et R.612-1 du Code de la consommation, pour tout
        litige de nature contractuelle non résolu, vous pouvez recourir gratuitement à la
        médiation. Athlr adhère au service de médiation [NOM DU MÉDIATEUR].
        Pour saisir le médiateur : [coordonnées du médiateur].
      </p>
      <p>
        Vous pouvez également utiliser la plateforme européenne de règlement en ligne des
        litiges :{" "}
        <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] hover:underline">
          ec.europa.eu/consumers/odr
        </a>
      </p>

      <h2>9. Droit applicable</h2>
      <p>
        Les présentes mentions légales sont régies par le droit français. En cas de litige,
        les tribunaux français seront seuls compétents.
      </p>
    </article>
  );
}
