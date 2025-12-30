import './howitworks.css'

export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      icon: '🔍',
      title: 'Entrez vos critères',
      description: 'Recherchez par poste, compétence, localisation ou type de contrat.'
    },
    {
      number: '2',
      icon: '⚡',
      title: 'Nous centralisons',
      description: 'JobFusion agrège les offres de HelloWork, Indeed et Welcome to the Jungle.'
    },
    {
      number: '3',
      icon: '✨',
      title: 'Filtrez intelligemment',
      description: 'Affinez vos résultats avec nos filtres (type de contrat, salaire, localisation).'
    },
    {
      number: '4',
      icon: '🎯',
      title: 'Postulez directement',
      description: 'Cliquez sur une offre pour être redirigé vers le site officiel de l\'entreprise.'
    }
  ]

  const features = [
    {
      icon: '⏱️',
      title: 'Gain de temps',
      description: 'Pas besoin de consulter 10 sites différents. Tout est au même endroit.'
    },
    {
      icon: '🔐',
      title: 'Transparence totale',
      description: 'Redirection directe vers les sources officielles. Aucun intermédiaire.'
    },
    {
      icon: '📊',
      title: 'Offres vérifiées',
      description: 'Toutes les offres sont vérifiées et à jour régulièrement.'
    },
    {
      icon: '💰',
      title: 'Salaires affichés',
      description: 'Découvrez les fourchettes de salaire avant même de postuler.'
    },
    {
      icon: '📱',
      title: 'Responsive design',
      description: 'Cherchez un emploi où que vous soyez, sur mobile ou desktop.'
    },
    {
      icon: '🔔',
      title: 'Alertes personnalisées',
      description: 'Recevez les nouvelles offres correspondant à votre profil par email.'
    }
  ]

  const faq = [
    {
      question: 'Comment JobFusion gagne-t-il de l\'argent ?',
      answer: 'JobFusion est gratuit pour les candidats. Nous gagnons notre revenu auprès des entreprises qui souhaitent mettre en avant leurs offres.'
    },
    {
      question: 'Est-ce que c\'est vraiment gratuit ?',
      answer: 'Oui, 100% gratuit. Aucuns frais de candidature, aucun abonnement. Cherchez librement !'
    },
    {
      question: 'D\'où viennent les offres ?',
      answer: 'Nous agrégeons les offres des plus grandes plateformes (HelloWork, Indeed, Welcome to the Jungle) pour vous offrir la plus large sélection.'
    },
    {
      question: 'Comment candidater ?',
      answer: 'Trouvez une offre qui vous plaît, cliquez sur "Voir l\'offre" et vous serez redirigé vers le site officiel de l\'entreprise pour candidater.'
    },
    {
      question: 'Puis-je sauvegarder mes offres préférées ?',
      answer: 'Cette fonctionnalité arrive très bientôt ! Prochainement, vous pourrez créer une liste de favoris.'
    },
    {
      question: 'Comment contacter le support ?',
      answer: 'Rendez-vous sur notre page Contact ou écrivez-nous à support@jobfusion.app. Nous répondons en moins de 24h.'
    }
  ]

  return (
    <section className="howitworks-page">
      {/* Hero */}
      <div className="howitworks-hero">
        <div className="container">
          <h1 className="howitworks-title">Comment ça marche ?</h1>
          <p className="howitworks-subtitle">Trouvez votre prochain emploi en 4 étapes simples</p>
        </div>
      </div>

      {/* Steps */}
      <div className="steps-section py-5">
        <div className="container">
          <div className="row">
            {steps.map((step) => (
              <div key={step.number} className="col-12 col-md-6 col-lg-3 mb-4">
                <div className="step-card">
                  <div className="step-number">{step.number}</div>
                  <div className="step-icon">{step.icon}</div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Process flow visual */}
          <div className="process-flow mt-5 d-none d-lg-flex justify-content-around align-items-center">
            <div className="flow-item">Chercher</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">Découvrir</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">Filtrer</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">Postuler</div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="features-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">Pourquoi choisir JobFusion ?</h2>
          <div className="row gy-4">
            {features.map((feature, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="faq-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">Questions fréquentes</h2>
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <div className="accordion" id="faqAccordion">
                {faq.map((item, index) => (
                  <div key={index} className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#faq-${index}`}
                        aria-expanded="false"
                        aria-controls={`faq-${index}`}
                      >
                        {item.question}
                      </button>
                    </h2>
                    <div id={`faq-${index}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section-hw py-5">
        <div className="container text-center">
          <h2 className="h3 fw-bold mb-3">Prêt à trouver votre emploi idéal ?</h2>
          <p className="mb-4 text-secondary">Commencez votre recherche maintenant, c'est gratuit et sans engagement</p>
          <a href="/search" className="btn btn-primary btn-lg">
            Lancer la recherche
          </a>
        </div>
      </div>
    </section>
  )
}
