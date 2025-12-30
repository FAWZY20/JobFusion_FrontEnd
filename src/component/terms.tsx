import './terms.css'

export default function Terms() {
  return (
    <section className="terms-page">
      {/* Hero */}
      <div className="terms-hero">
        <div className="container">
          <h1 className="terms-title">Conditions d'Utilisation</h1>
          <p className="terms-subtitle">Règles et modalités d'utilisation de JobFusion</p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            {/* Introduction */}
            <section className="terms-section">
              <h2>1. Objet</h2>
              <p>
                Les présentes Conditions Générales d'Utilisation (CGU) régissent l'utilisation du site web JobFusion ("le Site") et des services proposés par JobFusion SAS ("nous", "notre", "la Société").
              </p>
              <p>
                En utilisant le Site, vous acceptez sans réserve les présentes CGU. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser le Site.
              </p>
            </section>

            {/* Service Description */}
            <section className="terms-section">
              <h2>2. Description du service</h2>
              <p>
                JobFusion est un agrégateur d'offres d'emploi qui centralise les annonces provenant de plusieurs plateformes de recrutement, notamment :
              </p>
              <ul>
                <li>HelloWork</li>
                <li>Indeed</li>
                <li>Welcome to the Jungle</li>
              </ul>
              <p>
                Le Site permet aux utilisateurs de rechercher des offres d'emploi, de filtrer les résultats et d'être redirigés vers les sites officiels des employeurs ou plateformes partenaires pour postuler.
              </p>
              <p>
                <strong>Important :</strong> JobFusion n'est pas un employeur et ne gère pas directement les candidatures. Nous facilitons uniquement la recherche d'emploi.
              </p>
            </section>

            {/* Access */}
            <section className="terms-section">
              <h2>3. Accès au service</h2>
              
              <h3>3.1 Gratuité</h3>
              <p>
                L'accès au Site et la recherche d'offres sont entièrement gratuits pour les utilisateurs.
              </p>

              <h3>3.2 Inscription</h3>
              <p>
                L'utilisation basique du Site ne nécessite pas d'inscription. Cependant, certaines fonctionnalités (alertes emploi, sauvegarde de favoris) peuvent nécessiter la création d'un compte.
              </p>

              <h3>3.3 Conditions techniques</h3>
              <p>
                Vous devez disposer :
              </p>
              <ul>
                <li>D'un accès à Internet</li>
                <li>D'un navigateur web récent (Chrome, Firefox, Safari, Edge)</li>
                <li>D'une adresse email valide (pour les alertes)</li>
              </ul>
            </section>

            {/* User Obligations */}
            <section className="terms-section">
              <h2>4. Obligations de l'utilisateur</h2>
              <p>
                En utilisant le Site, vous vous engagez à :
              </p>
              <ul>
                <li>Fournir des informations exactes et à jour</li>
                <li>Ne pas usurper l'identité d'autrui</li>
                <li>Ne pas utiliser le Site à des fins illégales ou frauduleuses</li>
                <li>Ne pas tenter de contourner les mesures de sécurité</li>
                <li>Ne pas utiliser de robots ou scripts automatisés pour extraire du contenu (scraping)</li>
                <li>Respecter les droits de propriété intellectuelle</li>
                <li>Ne pas publier de contenu offensant, diffamatoire ou discriminatoire</li>
              </ul>
            </section>

            {/* Intellectual Property */}
            <section className="terms-section">
              <h2>5. Propriété intellectuelle</h2>
              
              <h3>5.1 Contenu du Site</h3>
              <p>
                Tous les éléments du Site (design, logo, textes, images, code source) sont la propriété exclusive de JobFusion ou de ses partenaires et sont protégés par le droit d'auteur et la propriété intellectuelle.
              </p>

              <h3>5.2 Marques</h3>
              <p>
                La marque "JobFusion" et le logo "JF" sont des marques déposées. Toute utilisation non autorisée est interdite.
              </p>

              <h3>5.3 Offres d'emploi</h3>
              <p>
                Les offres d'emploi affichées appartiennent aux plateformes partenaires (HelloWork, Indeed, Welcome to the Jungle) et à leurs annonceurs respectifs.
              </p>
            </section>

            {/* Liability */}
            <section className="terms-section">
              <h2>6. Responsabilité et garanties</h2>
              
              <h3>6.1 Limitation de responsabilité</h3>
              <p>
                JobFusion ne peut être tenu responsable :
              </p>
              <ul>
                <li>Du contenu des offres d'emploi (exactitude, légalité, disponibilité)</li>
                <li>Des pratiques des employeurs ou plateformes partenaires</li>
                <li>De l'issue des candidatures</li>
                <li>Des interruptions de service (maintenance, pannes techniques)</li>
                <li>De la perte de données</li>
                <li>Des virus ou logiciels malveillants provenant de sites tiers</li>
              </ul>

              <h3>6.2 Disponibilité du service</h3>
              <p>
                Nous nous efforçons de maintenir le Site accessible 24h/24 et 7j/7. Cependant, nous ne garantissons pas une disponibilité permanente et nous nous réservons le droit de suspendre l'accès pour des raisons de maintenance.
              </p>

              <h3>6.3 Exactitude des offres</h3>
              <p>
                Les offres d'emploi sont fournies par des tiers. Nous ne garantissons pas leur exactitude, leur disponibilité ou leur conformité aux lois applicables.
              </p>
            </section>

            {/* Personal Data */}
            <section className="terms-section">
              <h2>7. Données personnelles</h2>
              <p>
                L'utilisation de vos données personnelles est régie par notre <a href="/privacy">Politique de Confidentialité</a>. En utilisant le Site, vous acceptez le traitement de vos données conformément à cette politique.
              </p>
            </section>

            {/* Prohibited Conduct */}
            <section className="terms-section">
              <h2>8. Comportements interdits</h2>
              <p>
                Il est strictement interdit de :
              </p>
              <ul>
                <li>Utiliser le Site pour spammer ou envoyer des messages non sollicités</li>
                <li>Tenter d'accéder aux comptes d'autres utilisateurs</li>
                <li>Diffuser des virus, malwares ou tout code malveillant</li>
                <li>Collecter des données d'autres utilisateurs sans consentement</li>
                <li>Utiliser le Site pour des activités illégales (fraude, blanchiment, etc.)</li>
                <li>Dénigrer JobFusion ou ses partenaires</li>
                <li>Créer plusieurs comptes pour contourner des restrictions</li>
              </ul>
              <p>
                Tout manquement peut entraîner la suspension ou la suppression de votre compte sans préavis.
              </p>
            </section>

            {/* Third Parties */}
            <section className="terms-section">
              <h2>9. Sites et services tiers</h2>
              <p>
                Le Site contient des liens vers des sites tiers (HelloWork, Indeed, Welcome to the Jungle, sites d'employeurs). Nous ne contrôlons pas ces sites et n'assumons aucune responsabilité pour leur contenu, leurs politiques ou leurs pratiques.
              </p>
              <p>
                Lorsque vous cliquez sur un lien externe, vous quittez JobFusion et vous êtes soumis aux conditions d'utilisation du site de destination.
              </p>
            </section>

            {/* Suspension */}
            <section className="terms-section">
              <h2>10. Suspension et résiliation</h2>
              
              <h3>10.1 Par JobFusion</h3>
              <p>
                Nous nous réservons le droit de suspendre ou résilier votre accès au Site à tout moment, sans préavis, en cas de :
              </p>
              <ul>
                <li>Violation des présentes CGU</li>
                <li>Comportement frauduleux ou illégal</li>
                <li>Non-respect des droits d'autrui</li>
                <li>Utilisation abusive du Site</li>
              </ul>

              <h3>10.2 Par l'utilisateur</h3>
              <p>
                Vous pouvez cesser d'utiliser le Site à tout moment. Pour supprimer votre compte et vos données, contactez-nous à : <a href="mailto:jobfusion@gmail.com">jobfusion@gmail.com</a>
              </p>
            </section>

            {/* Modification */}
            <section className="terms-section">
              <h2>11. Modification des CGU</h2>
              <p>
                Nous nous réservons le droit de modifier les présentes CGU à tout moment. Les modifications entrent en vigueur dès leur publication sur le Site.
              </p>
              <p>
                Il vous incombe de consulter régulièrement les CGU. L'utilisation continue du Site après modification constitue une acceptation des nouvelles conditions.
              </p>
            </section>

            {/* Applicable Law */}
            <section className="terms-section">
              <h2>12. Droit applicable et juridiction</h2>
              <p>
                Les présentes CGU sont régies par le droit français. Tout litige relatif à l'interprétation ou à l'exécution des présentes sera soumis aux tribunaux compétents de Paris, France.
              </p>
              <p>
                En cas de litige, nous vous encourageons à nous contacter en priorité pour trouver une solution amiable.
              </p>
            </section>

            {/* Nullity */}
            <section className="terms-section">
              <h2>13. Divisibilité</h2>
              <p>
                Si une disposition des présentes CGU est jugée invalide ou inapplicable par un tribunal, les autres dispositions resteront en vigueur.
              </p>
            </section>

            {/* Contact */}
            <section className="terms-section">
              <h2>14. Contact</h2>
              <p>
                Pour toute question concernant ces Conditions d'Utilisation, contactez-nous :
              </p>
              <p>
                <strong>Email :</strong> <a href="mailto:jobfusion@gmail.com">jobfusion@gmail.com</a><br />
                <strong>Formulaire :</strong> <a href="/contact">Accéder au formulaire de contact</a>
              </p>
            </section>

            {/* Last update */}
            <section className="terms-section last-update">
              <p>
                <em>Dernière mise à jour : 26 décembre 2025</em>
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
