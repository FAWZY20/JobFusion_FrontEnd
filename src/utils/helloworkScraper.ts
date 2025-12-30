/**
 * AVERTISSEMENT IMPORTANT :
 * 
 * Ce script est fourni à titre ÉDUCATIF uniquement.
 * Le scraping peut violer les conditions d'utilisation d'HelloWork.
 * Utilisez un partenariat officiel ou l'API si disponible.
 */

interface HelloWorkJob {
  title: string
  company: string
  location: string
  salary?: string
  description: string
  url: string
  posted: string
  type?: string
  source: string
}

interface ScraperOptions {
  query: string
  location?: string
  maxPages?: number
  delay?: number
}

/**
 * Récupère les offres HelloWork depuis l'API backend
 */
export async function fetchHelloWorkJobsAPI(options: ScraperOptions): Promise<HelloWorkJob[]> {
  try {
    const response = await fetch(
      `http://localhost:3002/api/jobs/hellowork?query=${encodeURIComponent(options.query)}&location=${encodeURIComponent(options.location || 'France')}&maxPages=${options.maxPages || 2}`
    )
    
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des offres HelloWork')
    }

    const data = await response.json()
    return data.jobs || []
  } catch (error) {
    console.error('Erreur API HelloWork:', error)
    return getMockHelloWorkJobs(options)
  }
}

/**
 * Données mock HelloWork pour développement/fallback
 */
export function getMockHelloWorkJobs(options: ScraperOptions): HelloWorkJob[] {
  const mockJobs: HelloWorkJob[] = [
    {
      title: 'Développeur Full Stack React/Node.js',
      company: 'Digital Innovation',
      location: options.location || 'Paris',
      salary: '38 000 € - 50 000 € par an',
      description: 'Rejoignez notre équipe dynamique pour développer des applications web modernes...',
      url: 'https://www.hellowork.com/emplois/123456',
      posted: 'Il y a 2 jours',
      type: 'CDI',
      source: 'HelloWork'
    },
    {
      title: 'Ingénieur Backend Python',
      company: 'Tech Solutions',
      location: options.location || 'Lyon',
      salary: '42 000 € - 55 000 € par an',
      description: 'Nous cherchons un ingénieur backend passionné par les technologies cloud...',
      url: 'https://www.hellowork.com/emplois/789012',
      posted: 'Il y a 5 jours',
      type: 'CDI',
      source: 'HelloWork'
    },
    {
      title: 'Développeur Frontend Vue.js',
      company: 'Web Agency Pro',
      location: options.location || 'Toulouse',
      salary: '35 000 € - 45 000 € par an',
      description: 'Nous recherchons un développeur frontend pour renforcer notre équipe...',
      url: 'https://www.hellowork.com/emplois/345678',
      posted: 'Il y a 1 jour',
      type: 'CDI',
      source: 'HelloWork'
    }
  ]

  return mockJobs.filter(job => 
    job.title.toLowerCase().includes(options.query.toLowerCase())
  )
}
