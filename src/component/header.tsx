import './header.css'
import { Link } from 'react-router-dom'

export default function Header() {
	return (
		<header className="site-header">
			<nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 py-2">
				<Link to="/" className="navbar-brand d-flex align-items-center gap-2" aria-label="JobFusion Accueil">
					<svg width="32" height="32" viewBox="0 0 32 32" role="img" aria-hidden="true">
						<defs>
							<linearGradient id="jf" x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" stopColor="#0b1f3b" />
								<stop offset="100%" stopColor="#1e3a8a" />
							</linearGradient>
						</defs>
						<rect x="2" y="2" width="28" height="28" rx="6" fill="url(#jf)" />
						<text
							x="16"
							y="20"
							textAnchor="middle"
							fontSize="12"
							fontWeight="700"
							fill="#ffffff"
							fontFamily="Inter, system-ui, -apple-system, Segoe UI"
						>
							JF
						</text>
					</svg>
					<span className="fw-bold">JobFusion</span>
				</Link>

				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#nav-links"
					aria-controls="nav-links"
					aria-expanded="false"
					aria-label="Toggle navigation"
				>
					<span className="navbar-toggler-icon"></span>
				</button>

				<div className="collapse navbar-collapse" id="nav-links">
					<ul className="navbar-nav ms-auto gap-2">
						<li className="nav-item">
							<Link to="/" className="nav-link">Accueil</Link>
						</li>
						<li className="nav-item">
							<Link to="/search" className="nav-link">Recherche</Link>
						</li>
						<li className="nav-item">
							<Link to="/contact" className="nav-link">Contact</Link>
						</li>
					</ul>
				</div>
			</nav>
		</header>
	)
}

