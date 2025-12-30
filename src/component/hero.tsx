import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './hero.css'

interface City {
  nom: string
  code: string
  codeDepartement: string
  codeRegion: string
  codesPostaux: string[]
  population: number
}

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState('')
  const [location, setLocation] = useState('')
  const [cities, setCities] = useState<City[]>([])
  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [isLoadingCities, setIsLoadingCities] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Navigate to search page with query parameters
    const params = new URLSearchParams()
    if (searchTerm) params.set('q', searchTerm)
    if (location) params.set('location', location)
    navigate(`/search?${params.toString()}`)
  }

  return (
    <section id="recherche" className="hero" role="region" aria-label="Section de recherche">
      <div className="container text-center hero-inner">
        <h1 className="hero-title">Votre job idéal, en quelques clics</h1>
        <h2 className="hero-subtitle">JobFusion agrège les meilleures offres pour vous. Gagnez du temps, trouvez mieux, postulez plus vite.</h2>

        <form className="search-form" onSubmit={handleSubmit} aria-label="Recherche d'emploi">
          <div className="search">
            <input
              type="text"
              className="form-control search-input"
              placeholder="Poste, compétence ou mot-clé"
              aria-label="Poste, compétence ou mot-clé"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ flex: 1 }}
            />
            <div style={{ flex: 1, position: 'relative' }} ref={dropdownRef}>
              <input
                type="text"
                className="form-control search-input"
                placeholder="Ville ou télétravail"
                aria-label="Ville ou télétravail"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => cities.length > 0 && setShowCityDropdown(true)}
                autoComplete="off"
                style={{ width: '100%' }}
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
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  textAlign: 'left'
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
            <button type="submit" className="btn btn-primary search-btn" style={{ flex: '0 0 auto' }}>Rechercher</button>
          </div>
        </form>

        <p className="trust" aria-label="Sources des offres">
          Offres issues de :
          <span className="trust-item">HelloWork</span>
          <span className="trust-sep" aria-hidden>•</span>
          <span className="trust-item">Indeed</span>
          <span className="trust-sep" aria-hidden>•</span>
          <span className="trust-item">Welcome to the Jungle</span>
        </p>
      </div>
    </section>
  )
}
