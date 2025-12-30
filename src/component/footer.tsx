import './footer.css'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer mt-auto" role="contentinfo">
      <div className="container py-4 py-md-5 footer-top">
        <div className="row gy-4">
          <div className="col-12 col-md-4 h-100">
            <h5 className="footer-title">À propos</h5>
            <ul className="list-unstyled footer-list">
              <li><Link to="/about" className="footer-link">Notre mission</Link></li>
              <li><Link to="/howitworks" className="footer-link">Comment ça marche</Link></li>
              <li className="text-secondary">JobFusion agrège les offres pour simplifier votre recherche.</li>
            </ul>
          </div>

          <div className="col-12 col-md-4 h-100">
            <h5 className="footer-title">Légal</h5>
            <ul className="list-unstyled footer-list">
              <li><Link to="/legal" className="footer-link">Mentions légales</Link></li>
              <li><Link to="/privacy" className="footer-link">Politique de confidentialité</Link></li>
              <li><Link to="/terms" className="footer-link">Conditions d'utilisation</Link></li>
              <li className="text-secondary small mt-2">
                Conforme RGPD. Non affilié à Indeed, HelloWork ou Welcome to the Jungle.
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4 h-100">
            <h5 className="footer-title">Contact</h5>
            <ul className="list-unstyled footer-list">
              <li>Email support : <a href="mailto:jobfusion@gmail.com">jobfusion@gmail.com</a></li>
              <li><Link to="/contact" className="footer-link">Formulaire de contact</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-center py-3">
        <small className="text-secondary">
          © 2025 JobFusion – Agrégateur d’offres d’emploi. Non affilié à Indeed, HelloWork ou Welcome to the Jungle.
        </small>
      </div>
    </footer>
  )
}
