import './privacy.css'

export default function Privacy() {
  return (
    <section className="privacy-page">
      {/* Hero */}
      <div className="privacy-hero">
        <div className="container">
          <h1 className="privacy-title">Politique de Confidentialité</h1>
          <p className="privacy-subtitle">Comment nous protégeons vos données personnelles</p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            {/* Introduction */}
            <section className="privacy-section">
              <h2>1. Introduction</h2>
              <p>
                JobFusion ("nous", "nos", "notre") est une plateforme d'agrégation d'offres d'emploi. Nous nous engageons à protéger votre vie privée et à assurer la transparence concernant le traitement de vos données personnelles.
              </p>
              <p>
                Cette Politique de Confidentialité explique comment nous collectons, utilisons, partageons et protégeons vos informations personnelles. Elle s'applique à tous les utilisateurs de notre site web et de nos services.
              </p>
            </section>

            {/* Data Collection */}
            <section className="privacy-section">
              <h2>2. Données collectées</h2>
              
              <h3>2.1 Données que vous nous fournissez volontairement</h3>
              <ul>
                <li><strong>Email :</strong> Lorsque vous vous inscrivez aux alertes emploi</li>
                <li><strong>Formulaire de contact :</strong> Nom, email, sujet et message</li>
                <li><strong>Préférences :</strong> Critères de recherche et filtres sauvegardés</li>
              </ul>

              <h3>2.2 Données collectées automatiquement</h3>
              <ul>
                <li><strong>Cookies :</strong> Identificateurs et préférences</li>
                <li><strong>Adresse IP :</strong> Pour analyser le trafic et la sécurité</li>
                <li><strong>Informations du navigateur :</strong> Type de navigateur, OS, résolution d'écran</li>
                <li><strong>Pages visitées :</strong> Historique de navigation sur le site</li>
                <li><strong>Temps de visite :</strong> Durée et fréquence des visites</li>
              </ul>

              <h3>2.3 Données de tiers</h3>
              <p>
                Nous pouvons recevoir vos données de nos partenaires HelloWork, Indeed et Welcome to the Jungle dans le contexte de leurs services.
              </p>
            </section>

            {/* Use of Data */}
            <section className="privacy-section">
              <h2>3. Utilisation de vos données</h2>
              <p>Nous utilisons vos données pour :</p>
              <ul>
                <li>Vous envoyer les alertes emploi que vous avez demandées</li>
                <li>Répondre à vos questions via le formulaire de contact</li>
                <li>Améliorer notre plateforme et nos services</li>
                <li>Personnaliser votre expérience utilisateur</li>
                <li>Analyser l'utilisation du site (statistiques anonymisées)</li>
                <li>Prévenir les fraudes et protéger la sécurité</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </section>

            {/* Legal Basis */}
            <section className="privacy-section">
              <h2>4. Base légale du traitement</h2>
              <p>
                Conformément au RGPD, le traitement de vos données est fondé sur :
              </p>
              <ul>
                <li><strong>Consentement :</strong> Vous avez accepté de recevoir des alertes ou d'utiliser le site</li>
                <li><strong>Contrat :</strong> Pour fournir les services demandés</li>
                <li><strong>Obligations légales :</strong> Pour respecter la loi</li>
                <li><strong>Intérêts légitimes :</strong> Améliorer et sécuriser notre plateforme</li>
              </ul>
            </section>

            {/* Data Retention */}
            <section className="privacy-section">
              <h2>5. Durée de conservation des données</h2>
              <ul>
                <li><strong>Email d'alerte :</strong> Conservé jusqu'à désinscription + 30 jours</li>
                <li><strong>Données de formulaire :</strong> Conservées 1 an après votre dernier contact</li>
                <li><strong>Cookies :</strong> Selon le type (voir section 8)</li>
                <li><strong>Logs de navigation :</strong> Conservés 90 jours maximum</li>
              </ul>
            </section>

            {/* User Rights */}
            <section className="privacy-section">
              <h2>6. Vos droits</h2>
              <p>
                Conformément au RGPD et à la loi Informatique et Libertés, vous avez les droits suivants :
              </p>
              
              <h3>6.1 Droit d'accès</h3>
              <p>Obtenir une copie de toutes vos données personnelles que nous traitons.</p>

              <h3>6.2 Droit de rectification</h3>
              <p>Corriger ou mettre à jour vos données inexactes ou incomplètes.</p>

              <h3>6.3 Droit à l'oubli</h3>
              <p>Demander la suppression de vos données (sauf si nous avons une obligation légale de les conserver).</p>

              <h3>6.4 Droit à la limitation du traitement</h3>
              <p>Demander que nous limitions le traitement de vos données dans certaines circonstances.</p>

              <h3>6.5 Droit à la portabilité</h3>
              <p>Recevoir vos données dans un format structuré et exploitable.</p>

              <h3>6.6 Droit d'opposition</h3>
              <p>Vous opposer au traitement de vos données pour les intérêts légitimes.</p>

              <h3>6.7 Droit de ne pas être soumis à une décision automatisée</h3>
              <p>Nous n'utilisons pas de profilage automatisé pour prendre des décisions vous affectant.</p>

              <h3>Exercer vos droits</h3>
              <p>
                Pour exercer l'un de ces droits, veuillez nous contacter à : <a href="mailto:jobfusion@gmail.com">jobfusion@gmail.com</a> avec la mention "RGPD" et en fournissant une preuve de votre identité.
              </p>
            </section>

            {/* Sharing Data */}
            <section className="privacy-section">
              <h2>7. Partage de vos données</h2>
              
              <h3>7.1 Partenaires</h3>
              <p>
                Nous partageons vos données avec HelloWork, Indeed et Welcome to the Jungle uniquement pour vous proposer leurs offres. Ces partenaires sont responsables de traitement et appliquent leurs propres politiques de confidentialité.
              </p>

              <h3>7.2 Prestataires de services</h3>
              <p>
                Nous utilisons les services suivants :
              </p>
              <ul>
                <li><strong>Vercel :</strong> Hébergement de notre site</li>
                <li><strong>Google Analytics :</strong> Analyse du trafic (anonymisée)</li>
              </ul>

              <h3>7.3 Autorités légales</h3>
              <p>
                Nous pouvons partager vos données avec les autorités légales si la loi l'exige ou si c'est nécessaire pour protéger nos droits.
              </p>

              <h3>7.4 Non-vente de données</h3>
              <p>
                Nous ne vendons jamais vos données personnelles à des tiers.
              </p>
            </section>

            {/* Cookies */}
            <section className="privacy-section">
              <h2>8. Cookies et technologies similaires</h2>
              
              <h3>8.1 Types de cookies</h3>
              <ul>
                <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site (pas de consentement requis)</li>
                <li><strong>Cookies analytiques :</strong> Pour mesurer l'usage (consentement requis)</li>
                <li><strong>Cookies marketing :</strong> Pour proposer du contenu personnalisé (consentement requis)</li>
              </ul>

              <h3>8.2 Gestion des cookies</h3>
              <p>
                Vous pouvez accepter, refuser ou supprimer les cookies via les paramètres de votre navigateur. Notez que refuser les cookies peut affecter votre expérience.
              </p>
            </section>

            {/* Security */}
            <section className="privacy-section">
              <h2>9. Sécurité de vos données</h2>
              <p>
                Nous mettons en place des mesures de sécurité pour protéger vos données :
              </p>
              <ul>
                <li>Chiffrement SSL/TLS pour tous les transferts de données</li>
                <li>Serveurs sécurisés hébergés par des fournisseurs fiables</li>
                <li>Accès restreint aux données personnelles</li>
                <li>Audits de sécurité réguliers</li>
              </ul>
              <p>
                Malgré ces mesures, aucun système n'est 100% sécurisé. Nous vous exhortons à garder vos identifiants confidentiels.
              </p>
            </section>

            {/* Third Parties */}
            <section className="privacy-section">
              <h2>10. Liens vers des sites tiers</h2>
              <p>
                Notre site contient des liens vers les sites de nos partenaires (HelloWork, Indeed, Welcome to the Jungle). Nous ne sommes pas responsables de leurs politiques de confidentialité. Consultez leurs politiques respectives avant de partager vos données.
              </p>
            </section>

            {/* Children */}
            <section className="privacy-section">
              <h2>11. Protection des mineurs</h2>
              <p>
                Notre site n'est pas destiné aux enfants de moins de 13 ans. Nous ne collectons pas intentionnellement des données d'enfants. Si nous découvrons que nous avons collecté des données d'un enfant, nous les supprimerons immédiatement.
              </p>
            </section>

            {/* Changes */}
            <section className="privacy-section">
              <h2>12. Modifications de cette politique</h2>
              <p>
                Nous pouvons modifier cette Politique de Confidentialité à tout moment. Les modifications entrent en vigueur dès leur publication. Consultez régulièrement cette page pour rester informé.
              </p>
            </section>

            {/* DPA */}
            <section className="privacy-section">
              <h2>13. Plainte auprès de l'autorité de contrôle</h2>
              <p>
                Si vous estimez que nous violons vos droits en matière de données personnelles, vous pouvez déposer plainte auprès de :
              </p>
              <p>
                <strong>Commission Nationale de l'Informatique et des Libertés (CNIL)</strong><br />
                3 Place de Fontenoy<br />
                75007 Paris, France<br />
                Tél : +33 1 53 73 22 22<br />
                Site : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>
              </p>
            </section>

            {/* Contact */}
            <section className="privacy-section">
              <h2>14. Contact</h2>
              <p>
                Pour toute question concernant cette Politique de Confidentialité ou vos données, contactez-nous :
              </p>
              <p>
                <strong>Email :</strong> <a href="mailto:jobfusion@gmail.com">jobfusion@gmail.com</a><br />
                <strong>Formulaire :</strong> <a href="/contact">Accéder au formulaire de contact</a>
              </p>
            </section>

            {/* Last update */}
            <section className="privacy-section last-update">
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
