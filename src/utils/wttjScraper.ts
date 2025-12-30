/**
 * Utilitaires pour le scraping Welcome to the Jungle
 */

export interface WTTJJob {
  title: string
  company: string
  location: string
  type?: string
  salary?: string
  source: string
  logo: string
  posted: string
  description?: string
  url?: string
}

/**
 * Données mock pour Welcome to the Jungle (fallback si serveur indisponible)
 */
export function getMockWTTJJobs({ query = '', location = '' }): WTTJJob[] {
  return [
    {
      title: `${query || 'Développeur'} Full Stack`,
      company: 'TechStartup',
      location: location || 'Paris',
      type: 'CDI',
      salary: '45k - 55k€',
      source: 'Welcome to the Jungle',
      logo: '🌴',
      posted: "Aujourd'hui",
      description: 'Startup innovante recherche développeur passionné pour rejoindre son équipe tech.',
      url: 'https://www.welcometothejungle.com/fr/companies/techstartup/jobs'
    },
    {
      title: `${query || 'Développeur'} Backend Node.js`,
      company: 'DataCorp',
      location: location || 'Lyon',
      type: 'CDI',
      salary: '50k - 65k€',
      source: 'Welcome to the Jungle',
      logo: '🌴',
      posted: 'Il y a 1 jour',
      description: 'Entreprise tech en pleine croissance cherche développeur backend expérimenté.',
      url: 'https://www.welcometothejungle.com/fr/companies/datacorp/jobs'
    },
    {
      title: `${query || 'Développeur'} Frontend React`,
      company: 'DesignLab',
      location: location || 'Nantes',
      type: 'CDI',
      salary: '42k - 52k€',
      source: 'Welcome to the Jungle',
      logo: '🌴',
      posted: 'Il y a 2 jours',
      description: 'Agence digitale recherche développeur frontend créatif et autonome.',
      url: 'https://www.welcometothejungle.com/fr/companies/designlab/jobs'
    }
  ]
}
