import './legal.css'

export default function Legal() {
  return (
    <section className="legal-page">
      {/* Hero */}
      <div className="legal-hero">
        <div className="container">
          <h1 className="legal-title">Mentions Légales</h1>
          <p className="legal-subtitle">Informations légales et conditions d'utilisation</p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            {/* Éditeur du site */}
            <section className="legal-section">
              <h2>1. Éditeur du site</h2>
              <p>
                <strong>Dénomination sociale :</strong> JobFusion
              </p>
              <p>
                <strong>Email :</strong> <a href="mailto:jobfusion@gmail.com">jobfusion@gmail.com</a>
              </p>
              <p>
                <strong>Formulaire de contact :</strong> <a href="/contact">Accéder au formulaire de contact</a>
              </p>
            </section>

            {/* Hébergement */}
            <section className="legal-section">
              <h2>2. Hébergement</h2>
              <p>
                <strong>Hébergeur :</strong> Netlify Inc.
              </p>
              <p>
                <strong>Adresse :</strong> 2325 3rd Street, Suite 215, San Francisco, CA 94107, United States
              </p>
              <p>
                <strong>Site web :</strong> <a href="https://netlify.com" target="_blank" rel="noopener noreferrer">www.netlify.com</a>
              </p>
            </section>

            {/* Propriété intellectuelle */}
            <section className="legal-section">
              <h2>3. Propriété intellectuelle</h2>
              <p>
                Tous les contenus présents sur le site JobFusion (textes, images, vidéos, logos, marques) sont la propriété exclusive de JobFusion ou de ses partenaires. Toute reproduction, représentation, modification ou exploitation non autorisée est strictement interdite.
              </p>
              <p>
                Le logo "JF" et la marque "JobFusion" sont déposés auprès de l'INPI. Leur utilisation est protégée par les droits d'auteur et les droits de propriété intellectuelle.
              </p>
            </section>

            {/* Données personnelles */}
            <section className="legal-section">
              <h2>4. Données personnelles et RGPD</h2>
              <p>
                JobFusion respecte le Règlement Général sur la Protection des Données (RGPD) et toutes les lois applicables en matière de protection des données personnelles.
              </p>
              <h3>4.1 Responsable de traitement</h3>
              <p>JobFusion SAS est responsable de traitement de vos données personnelles.</p>
              
              <h3>4.2 Données collectées</h3>
              <p>Nous collectons les données suivantes :</p>
              <ul>
                <li>Adresse email (si vous vous inscrivez aux alertes)</li>
                <li>Données de navigation (cookies)</li>
                <li>Informations sur votre appareil et navigateur</li>
              </ul>

              <h3>4.3 Finalités du traitement</h3>
              <p>Vos données sont traitées pour :</p>
              <ul>
                <li>Vous envoyer les alertes emploi</li>
                <li>Améliorer l'expérience utilisateur</li>
                <li>Analyser les statistiques d'utilisation</li>
              </ul>

              <h3>4.4 Droits des utilisateurs</h3>
              <p>Conformément au RGPD, vous disposez des droits suivants :</p>
              <ul>
                <li><strong>Droit d'accès :</strong> Obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> Corriger vos données inexactes</li>
                <li><strong>Droit à l'oubli :</strong> Demander la suppression de vos données</li>
                <li><strong>Droit à la portabilité :</strong> Recevoir vos données dans un format exploitable</li>
                <li><strong>Droit d'opposition :</strong> Vous opposer au traitement de vos données</li>
              </ul>
              <p>Pour exercer ces droits, contactez-nous à : <a href="mailto:privacy@jobfusion.app">privacy@jobfusion.app</a></p>
            </section>

            {/* Cookies */}
            <section className="legal-section">
              <h2>5. Cookies</h2>
              <p>
                JobFusion utilise des cookies pour améliorer votre expérience de navigation. Vous pouvez les refuser ou les gérer directement dans les paramètres de votre navigateur.
              </p>
              <p>
                Types de cookies utilisés :
              </p>
              <ul>
                <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
                <li><strong>Cookies analytiques :</strong> Pour mesurer l'usage du site</li>
                <li><strong>Cookies de marketing :</strong> Pour vous proposer du contenu personnalisé</li>
              </ul>
            </section>

            {/* Disclaimer */}
            <section className="legal-section">
              <h2>6. Disclaimers</h2>
              <p>
                <strong>Agrégation d'offres :</strong> JobFusion agrège les offres d'emploi provenant de HelloWork, Indeed et Welcome to the Jungle. JobFusion n'est pas responsable du contenu des offres, de leur exactitude ou de leur disponibilité. Les offres sont fournies à titre informatif.
              </p>
              <p>
                <strong>Non-affiliation :</strong> JobFusion n'est pas affilié à HelloWork, Indeed, ou Welcome to the Jungle. Ces marques sont la propriété de leurs respectifs propriétaires.
              </p>
              <p>
                <strong>Limitation de responsabilité :</strong> JobFusion ne peut être tenu responsable des dommages directs ou indirects résultant de l'utilisation du site.
              </p>
            </section>

            {/* Conditions d'utilisation */}
            <section className="legal-section">
              <h2>7. Conditions d'utilisation</h2>
              <p>
                L'utilisation du site JobFusion implique l'acceptation de ces conditions. L'utilisateur s'engage à :
              </p>
              <ul>
                <li>Respecter les lois et règlements applicables</li>
                <li>Ne pas dénigrer ou calomnier JobFusion ou ses partenaires</li>
                <li>Ne pas utiliser le site à des fins frauduleuses ou illégales</li>
                <li>Ne pas contourner les mesures de sécurité du site</li>
              </ul>
            </section>

            {/* Modification */}
            <section className="legal-section">
              <h2>8. Modification des conditions</h2>
              <p>
                JobFusion se réserve le droit de modifier ces mentions légales à tout moment sans préavis. Les modifications entrent en vigueur dès leur publication sur le site.
              </p>
            </section>

            {/* Contact */}
            <section className="legal-section">
              <h2>9. Contact</h2>
              <p>
                Pour toute question concernant ces mentions légales ou pour exercer vos droits, veuillez nous contacter :
              </p>
              <p>
                <strong>Email :</strong> <a href="mailto:legal@jobfusion.app">legal@jobfusion.app</a><br />
                <strong>Formulaire de contact :</strong> <a href="/contact">Accéder au formulaire</a><br />
                <strong>Téléphone :</strong> +33 1 23 45 67 89
              </p>
            </section>

            {/* Last update */}
            <section className="legal-section last-update">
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
