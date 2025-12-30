import { useNavigate } from 'react-router-dom'
import './sections.css'

const benefits = [
  {
    icon: '⏱',
    title: 'Gain de temps',
    text: 'Une seule recherche au lieu de 3 plateformes.'
  },
  {
    icon: '🔎',
    title: 'Offres centralisées',
    text: 'Toutes les annonces regroupées au même endroit.'
  },
  {
    icon: '🔐',
    title: 'Transparent & légal',
    text: 'Redirection directe vers les sites officiels.'
  }
]

const roles = ['Développeur Java', 'Data Engineer', 'Product Manager', 'UX/UI Designer', 'DevOps', 'Chef de projet IT']

export default function Sections() {
  const navigate = useNavigate()

  return (
    <section className="sections">
      <div className="container d-flex flex-column gap-6">
        <div className="section-block">
          <h3 className="section-title">Pourquoi JobFusion ?</h3>
          <div className="row gy-3 gx-3">
            {benefits.map((item) => (
              <div key={item.title} className="col-12 col-md-4">
                <article className="card h-100 text-center shadow-sm" aria-label={item.title}>
                  <div className="card-body">
                    <div className="card-icon" aria-hidden>{item.icon}</div>
                    <h4 className="card-title fw-bold">{item.title}</h4>
                    <p className="card-text text-secondary mb-0">{item.text}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
        <div id="popular-roles" className="section-block popular-roles">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
            <h3 className="section-title mb-0">Métiers populaires</h3>
            <button className="btn btn-outline-primary" type="button" onClick={() => navigate('/search')}>Voir toutes les offres</button>
          </div>
          <div className="roles" role="list">
            {roles.map((role) => (
              <span key={role} role="listitem" className="badge rounded-pill bg-info-subtle text-dark fw-semibold role-chip">{role}</span>
            ))}
          </div>
        </div>

        {/* Testimonials section removed per request */}

      </div>
    </section>
  )
}
