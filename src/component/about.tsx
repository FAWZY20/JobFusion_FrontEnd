import './about.css'

export default function About() {
  const values = [
    {
      icon: '🎯',
      title: 'Accessibilité',
      description: 'Rendre la recherche d\'emploi simple et accessible à tous, sans barrières.'
    },
    {
      icon: '⚡',
      title: 'Efficacité',
      description: 'Gagner du temps en centralisant les offres d\'emploi au même endroit.'
    },
    {
      icon: '🤝',
      title: 'Transparence',
      description: 'Offrir des offres vérifiées et redirection directe vers les sources officielles.'
    },
    {
      icon: '🌟',
      title: 'Innovation',
      description: 'Constamment améliorer notre plateforme pour mieux servir nos utilisateurs.'
    }
  ]

  const achievements = [
    { number: '50K+', label: 'Offres d\'emploi' },
    { number: '15K+', label: 'Candidats actifs' },
    { number: '500+', label: 'Entreprises partenaires' },
    { number: '98%', label: 'Satisfaction client' }
  ]

  return (
    <section className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="container">
          <h1 className="about-hero-title">Notre Mission</h1>
          <p className="about-hero-subtitle">Simplifier la recherche d'emploi en France</p>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="mission-card card">
              <div className="card-body">
                <h2 className="h3 fw-bold mb-3">Qui sommes-nous ?</h2>
                <p className="mb-3">
                  <strong>JobFusion</strong> est née d'un constat simple : chercher un emploi en France, c'est souvent passer par une dizaine de sites différents. Nous avons décidé de changer ça.
                </p>
                <p className="mb-3">
                  Notre mission est de <strong>centraliser</strong> les offres d'emploi des plus grandes plateformes (HelloWork, Indeed, Welcome to the Jungle) pour vous offrir une expérience de recherche fluide, intuitive et efficace.
                </p>
                <p>
                  Depuis notre lancement, nous avons aidé des milliers de candidats à trouver l'opportunité qui leur correspondait, tout en facilitant le recrutement pour les entreprises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="values-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">Nos Valeurs</h2>
          <div className="row gy-4">
            {values.map((value, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="achievements-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">Notre Impact</h2>
          <div className="row">
            {achievements.map((achievement, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="achievement-card text-center">
                  <div className="achievement-number">{achievement.number}</div>
                  <div className="achievement-label">{achievement.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <h2 className="h3 fw-bold mb-3">Une équipe passionnée</h2>
              <p className="mb-3">
                JobFusion est composée d'une équipe diverse de développeurs, designers et product managers basés en France et ailleurs. Nous sommes tous animés par la même passion : transformer la recherche d'emploi.
              </p>
              <p className="mb-3">
                Nous croyons que le meilleur talent se cache partout en France, et que chacun mérite une chance égale de trouver l'emploi de ses rêves.
              </p>
              <p>
                Nos valeurs guident chaque décision : transparence, innovation et focus utilisateur.
              </p>
            </div>
            <div className="col-12 col-lg-6">
              <div className="team-image" style={{ fontSize: '8rem', textAlign: 'center' }}>👥</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section py-5">
        <div className="container text-center">
          <h2 className="h3 fw-bold mb-3">Prêt à trouver votre prochain défi ?</h2>
          <p className="mb-4 text-secondary">Commencez votre recherche dès maintenant parmi des milliers d'offres</p>
          <a href="/search" className="btn btn-primary btn-lg">
            Découvrir les offres
          </a>
        </div>
      </div>
    </section>
  )
}
