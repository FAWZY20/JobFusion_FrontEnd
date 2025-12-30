/**
 * Service pour récupérer les offres d'emploi depuis différentes sources
 */

import { getMockIndeedJobs } from '../utils/indeedScraper'
import { getMockHelloWorkJobs } from '../utils/helloworkScraper'
import { getMockWTTJJobs } from '../utils/wttjScraper'

export interface Job {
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

/**
 * Récupère les offres depuis le serveur de scraping (combiné Indeed + HelloWork)
 */
export async function fetchIndeedJobs(query: string, location: string): Promise<Job[]> {
  try {
    // Appel au serveur backend de scraping
    const response = await fetch(
      `http://localhost:3001/api/jobs/indeed?query=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}&maxPages=2`
    )
    
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des offres')
    }

    const data = await response.json()
    
    return data.jobs.map((job: any, index: number): Job => ({
      id: index + 1,
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type || 'CDI',
      salary: job.salary || 'Non spécifié',
      source: 'Indeed',
      logo: '💼',
      posted: job.posted,
      description: job.description,
      url: job.url
    }))
  } catch (error) {
    console.error('Erreur serveur Indeed:', error)
    console.log('📝 Utilisation des données mock à la place')
    
    // Fallback : données mock si le serveur n'est pas disponible
    return getMockIndeedJobs({ query, location }).map((job, index) => ({
      id: index + 1,
      ...job,
      type: job.type || 'CDI',
      salary: job.salary || 'Non spécifié',
      logo: '💼'
    }))
  }
}

/**
 * Récupère les offres HelloWork depuis le serveur combiné
 */
export async function fetchHelloWorkJobs(query: string, location: string): Promise<Job[]> {
  try {
    // Appel au serveur backend de scraping (même serveur, endpoint différent)
    const response = await fetch(
      `http://localhost:3001/api/jobs/hellowork?query=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}&maxPages=2`
    )
    
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des offres HelloWork')
    }

    const data = await response.json()
    
    return data.jobs.map((job: any, index: number): Job => ({
      id: index + 100,
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type || 'CDI',
      salary: job.salary || 'Non spécifié',
      source: 'HelloWork',
      logo: '👔',
      posted: job.posted,
      description: job.description,
      url: job.url
    }))
  } catch (error) {
    console.error('Erreur serveur HelloWork:', error)
    console.log('📝 Utilisation des données mock HelloWork')
    
    return getMockHelloWorkJobs({ query, location }).map((job, index) => ({
      id: index + 100,
      ...job,
      type: job.type || 'CDI',
      salary: job.salary || 'Non spécifié',
      logo: '👔'
    }))
  }
}

/**
 * Récupère les offres Welcome to the Jungle depuis le serveur combiné
 */
export async function fetchWTTJJobs(query: string, location: string): Promise<Job[]> {
  try {
    // Appel au serveur backend de scraping
    const response = await fetch(
      `http://localhost:3001/api/jobs/wttj?query=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}&maxPages=2`
    )
    
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des offres WTTJ')
    }

    const data = await response.json()
    
    return data.jobs.map((job: any, index: number): Job => ({
      id: index + 200,
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type || 'CDI',
      salary: job.salary || 'Non spécifié',
      source: 'Welcome to the Jungle',
      logo: '🌴',
      posted: job.posted,
      description: job.description,
      url: job.url
    }))
  } catch (error) {
    console.error('Erreur serveur WTTJ:', error)
    console.log('📝 Utilisation des données mock WTTJ')
    
    return getMockWTTJJobs({ query, location }).map((job, index) => ({
      id: index + 200,
      ...job,
      type: job.type || 'CDI',
      salary: job.salary || 'Non spécifié',
      logo: '🌴'
    }))
  }
}

/**
 * Agrège les offres de toutes les sources (Indeed + HelloWork + WTTJ)
 */
export async function fetchAllJobs(query: string, location: string): Promise<Job[]> {
  try {
    const [indeedJobs, helloWorkJobs, wttjJobs] = await Promise.all([
      fetchIndeedJobs(query, location),
      fetchHelloWorkJobs(query, location),
      fetchWTTJJobs(query, location)
    ])
    
    const allJobs = [...indeedJobs, ...helloWorkJobs, ...wttjJobs]
    
    // Trier par date de publication (plus récent en premier)
    return allJobs.sort((a, b) => {
      const getScore = (posted: string) => {
        if (posted.includes("Aujourd'hui")) return 0
        if (posted.includes('Il y a 1 jour')) return 1
        const match = posted.match(/Il y a (\d+) jours?/)
        return match ? parseInt(match[1]) : 999
      }
      return getScore(a.posted) - getScore(b.posted)
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des offres:', error)
    return []
  }
}
