import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchAllJobs } from '../services/jobService'
import './search.css'

interface Job {
  id?: number
  title: string
  company: string
  location: string
  type: string
  salary: string
  source: string
  logo: string
  posted: string
  description?: string
  url?: string
}

interface City {
  nom: string
  code: string
  codeDepartement: string
  codeRegion: string
  codesPostaux: string[]
  population: number
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '')
  const [location, setLocation] = useState(searchParams.get('location') || '')
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [isLoadingCities, setIsLoadingCities] = useState(false)
  const [isLoadingJobs, setIsLoadingJobs] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Fonction pour charger les offres (appelée au submit)
  const loadJobs = async () => {
    if (!searchTerm && !location) {
      setFilteredJobs([])
      return
    }

    setIsLoadingJobs(true)
    try {
      const jobs = await fetchAllJobs(searchTerm || 'emploi', location || 'France')
      setFilteredJobs(jobs)
      setCurrentPage(1) // Réinitialiser à la page 1
    } catch (error) {
      console.error('Erreur lors de la récupération des offres:', error)
      setFilteredJobs([])
    } finally {
      setIsLoadingJobs(false)
    }
  }

  // Fetch cities from API when location input changes
  useEffect(() => {
    const fetchCities = async () => {
      if (location.length < 2) {
        setCities([])
        setShowCityDropdown(false)
        return
      }

      setIsLoadingCities(true)
      try {
        const response = await fetch(
          `https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(location)}&fields=nom,code,codeDepartement,codeRegion,codesPostaux,population&boost=population&limit=10`
        )
        const data: City[] = await response.json()
        setCities(data)
        setShowCityDropdown(data.length > 0)
      } catch (error) {
        console.error('Erreur lors de la récupération des villes:', error)
        setCities([])
      } finally {
        setIsLoadingCities(false)
      }
    }

    const debounceTimer = setTimeout(fetchCities, 300)
    return () => clearTimeout(debounceTimer)
  }, [location])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCityDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectCity = (city: City) => {
    setLocation(city.nom)
    setShowCityDropdown(false)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Mettre à jour les paramètres d'URL
    const params = new URLSearchParams()
    if (searchTerm) params.set('q', searchTerm)
    if (location) params.set('location', location)
    setSearchParams(params)
    // Charger les offres au submit
    loadJobs()
  }





  const postedToDays = (posted: string): number => {
    if (!posted || posted.toLowerCase().includes('date inconnue')) return 999
    const p = posted.toLowerCase()
    if (p.includes("aujourd'hui")) return 0
    const m = p.match(/(\d+)\s+jours?/) || p.match(/(\d+)\s+jour/)
    if (m) return parseInt(m[1])
    if (p.includes('récent') || p.includes('1 jour')) return 1
    return 999
  }





  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedJobs = filteredJobs.slice(startIndex, endIndex)

  return (
    <section className="search-page">
      <div className="search-header">
        <div className="container">
          <h1 className="search-title">Trouvez votre emploi idéal</h1>
          <p className="search-subtitle">Explorez des milliers d'offres d'emploi regroupées au même endroit</p>
        </div>
      </div>

      <div className="container search-container">
        <div className="row g-4">
          {/* Main Content */}
          <div className="col-12">
            {/* Search Bar */}
            <div className="search-bar-card card mb-4">
              <div className="card-body">
                <form onSubmit={handleSearch} className="search-form">
                  <div className="row g-2">
                    <div className="col-12 col-md-4">
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Poste, compétence ou mot-clé"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label="Rechercher un poste"
                      />
                    </div>
                    <div className="col-12 col-md-4" style={{ position: 'relative' }} ref={dropdownRef}>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Ville ou télétravail"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        onFocus={() => cities.length > 0 && setShowCityDropdown(true)}
                        aria-label="Rechercher une localisation"
                        autoComplete="off"
                      />
                      {showCityDropdown && (
                        <div className="city-dropdown" style={{
                          position: 'absolute',
                          top: '100%',
                          left: 0,
                          right: 0,
                          backgroundColor: 'white',
                          border: '1px solid #ddd',
                          borderRadius: '0.25rem',
                          marginTop: '0.25rem',
                          maxHeight: '300px',
                          overflowY: 'auto',
                          zIndex: 1000,
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}>
                          {isLoadingCities ? (
                            <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>
                              Chargement...
                            </div>
                          ) : (
                            cities.map((city) => (
                              <div
                                key={city.code}
                                onClick={() => selectCity(city)}
                                style={{
                                  padding: '0.75rem 1rem',
                                  cursor: 'pointer',
                                  borderBottom: '1px solid #f0f0f0',
                                  transition: 'background-color 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                              >
                                <div style={{ fontWeight: '500' }}>{city.nom}</div>
                                <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                  {city.codesPostaux?.[0]} - {city.codeDepartement}
                                  {city.population && ` • ${city.population.toLocaleString('fr-FR')} hab.`}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                    <div className="col-12 col-md-4">
                      <button type="submit" className="btn btn-primary btn-lg w-100" aria-label="Lancer la recherche">
                        Recherche
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Results */}
            <div className="results-section">
              <div className="results-header mb-3">
                {isLoadingJobs ? (
                  <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Chargement...</span>
                    </div>
                    <p className="text-secondary mt-2">Recherche sur Indeed, HelloWork et Welcome to the Jungle...</p>
                  </div>
                ) : (
                  <>
                    <h2 className="h5">
                      {filteredJobs.length} offre{filteredJobs.length !== 1 ? 's' : ''} trouvée{filteredJobs.length !== 1 ? 's' : ''}
                    </h2>
                    {filteredJobs.length > 0 && (
                      <div className="mt-2">
                        <small className="text-muted">
                          Sources: 
                          <span className="badge bg-primary ms-2">Indeed</span>
                          <span className="badge bg-success ms-2">HelloWork</span>
                          <span className="badge bg-warning text-dark ms-2">WTTJ</span>
                        </small>
                      </div>
                    )}
                  </>
                )}
              </div>

              {!isLoadingJobs && filteredJobs.length === 0 ? (
                <div className="empty-state card p-5 text-center">
                  <div className="empty-icon mb-3" style={{ fontSize: '3rem' }}>🔍</div>
                  <h3 className="h5 mb-2">Aucune offre trouvée</h3>
                  <p className="text-secondary">Essayez de modifier vos critères de recherche</p>
                </div>
              ) : !isLoadingJobs && filteredJobs.length > 0 ? (
                <>
                  <div className="jobs-list">
                    {paginatedJobs.map((job, index) => (
                      <article key={job.id || index} className="job-card card">
                        <div className="card-body">
                          <div className="row align-items-start g-3">
                            <div className="col-12 col-md-8">
                              <div className="d-flex gap-3">
                                <div className="flex-grow-1">
                                  <h3 className="job-title">{job.title}</h3>
                                  <p className="job-company text-secondary mb-2">{job.company}</p>
                                  <div className="job-meta">
                                    <span className="meta-item">📍 {job.location}</span>
                                    <span className="meta-item">💰 {job.salary}</span>
                                    <span className="meta-item">📋 {job.type}</span>
                                    <span className="meta-item text-muted">⏰ {job.posted}</span>
                                  </div>
                                  {job.description && (
                                    <p className="job-description text-secondary mt-2" style={{ fontSize: '0.9rem' }}>
                                      {job.description.substring(0, 150)}...
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="col-12 col-md-4 d-flex flex-column justify-content-between">
                              <div className="text-end mb-3">
                                <span className={`badge ${
                                  job.source === 'Indeed' ? 'bg-primary' :
                                  job.source === 'HelloWork' ? 'bg-success' :
                                  job.source === 'Welcome to the Jungle' ? 'bg-warning text-dark' :
                                  'bg-info-subtle text-dark'
                                }`}>
                                  {job.source === 'Welcome to the Jungle' ? 'WTTJ' : job.source}
                                </span>
                              </div>
                              <button 
                                type="button" 
                                className="btn btn-primary btn-sm align-self-md-end"
                                onClick={() => job.url && window.open(job.url, '_blank')}
                              >
                                Voir l'offre
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <nav aria-label="Pagination des offres" className="d-flex justify-content-center mt-5 mb-5">
                      <ul className="pagination">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                          <button 
                            className="page-link" 
                            onClick={() => setCurrentPage(1)}
                            disabled={currentPage === 1}
                          >
                            ⟨⟨ Première
                          </button>
                        </li>
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                          <button 
                            className="page-link" 
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                          >
                            ⟨ Précédente
                          </button>
                        </li>

                        {/* Afficher les numéros de page */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1)
                          .filter(page => {
                            // Afficher la page courante et 2 pages avant/après
                            return Math.abs(page - currentPage) <= 2 || page === 1 || page === totalPages
                          })
                          .map((page, index, array) => (
                            <span key={page}>
                              {/* Afficher "..." s'il y a un gap */}
                              {index > 0 && array[index - 1] !== page - 1 && (
                                <li className="page-item disabled">
                                  <span className="page-link">...</span>
                                </li>
                              )}
                              <li className={`page-item ${currentPage === page ? 'active' : ''}`}>
                                <button 
                                  className="page-link" 
                                  onClick={() => setCurrentPage(page)}
                                  style={currentPage === page ? { cursor: 'default' } : {}}
                                >
                                  {page}
                                </button>
                              </li>
                            </span>
                          ))}

                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                          <button 
                            className="page-link" 
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                          >
                            Suivante ⟩
                          </button>
                        </li>
                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                          <button 
                            className="page-link" 
                            onClick={() => setCurrentPage(totalPages)}
                            disabled={currentPage === totalPages}
                          >
                            Dernière ⟩⟩
                          </button>
                        </li>
                      </ul>
                    </nav>
                  )}

                  {/* Info pagination */}
                  <div className="text-center text-secondary mb-3">
                    <small>
                      Affichage {startIndex + 1} à {Math.min(endIndex, filteredJobs.length)} sur {filteredJobs.length} offre{filteredJobs.length !== 1 ? 's' : ''} 
                      {totalPages > 1 && ` (Page ${currentPage} / ${totalPages})`}
                    </small>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
