/**
 * AVERTISSEMENT IMPORTANT :
 * 
 * Ce script est fourni à titre ÉDUCATIF uniquement.
 * Le scraping peut violer les conditions d'utilisation d'Indeed.
 * Utilisez l'API officielle Indeed pour un usage en production :
 * https://www.indeed.com/publisher
 * 
 * Considérations légales :
 * - Respectez les fichiers robots.txt
 * - Limitez la fréquence des requêtes
 * - N'utilisez pas à des fins commerciales sans autorisation
 * - Vérifiez les lois locales sur le scraping
 */

interface IndeedJob {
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
  query: string // Mot-clé de recherche
  location?: string // Ville
  start?: number // Pagination
  limit?: number // Nombre maximum de résultats
  delay?: number // Délai entre requêtes (ms)
}

/**
 * MÉTHODE RECOMMANDÉE : Utiliser l'API Indeed Publisher
 * Cette fonction simule l'utilisation de l'API Indeed
 */
export async function fetchIndeedJobsAPI(options: ScraperOptions): Promise<IndeedJob[]> {
  // Pour utiliser l'API Indeed, vous devez :
  // 1. Créer un compte sur https://www.indeed.com/publisher
  // 2. Obtenir une clé API
  // 3. Utiliser l'endpoint officiel
  
  const INDEED_API_KEY = 'VOTRE_CLE_API_ICI'
  const baseUrl = 'https://api.indeed.com/ads/apisearch'
  
  const params = new URLSearchParams({
    publisher: INDEED_API_KEY,
    q: options.query,
    l: options.location || '',
    format: 'json',
    start: String(options.start || 0),
    limit: String(options.limit || 25),
    v: '2'
  })

  try {
    const response = await fetch(`${baseUrl}?${params}`)
    const data = await response.json()
    
    if (!data.results) {
      throw new Error('Aucun résultat trouvé')
    }

    return data.results.map((job: any): IndeedJob => ({
      title: job.jobtitle,
      company: job.company,
      location: job.formattedLocation,
      salary: job.salary || undefined,
      description: job.snippet,
      url: job.url,
      posted: job.formattedRelativeTime,
      type: job.jobtype,
      source: 'Indeed'
    }))
  } catch (error) {
    console.error('Erreur lors de la récupération des offres Indeed:', error)
    return []
  }
}

/**
 * MÉTHODE ALTERNATIVE : Scraping (déconseillé en production)
 * Utilise un proxy/service tiers pour éviter les blocages CORS
 */
export async function scrapeIndeedJobs(options: ScraperOptions): Promise<IndeedJob[]> {
  const baseUrl = 'https://fr.indeed.com/jobs'
  const params = new URLSearchParams({
    q: options.query,
    l: options.location || '',
    start: String(options.start || 0)
  })

  // IMPORTANT : Le scraping direct depuis le navigateur est bloqué par CORS
  // Vous auriez besoin d'un proxy backend ou d'un service comme ScraperAPI
  console.warn('⚠️ Le scraping direct est déconseillé. Utilisez l\'API Indeed officielle.')

  try {
    // Cette requête échouera à cause de CORS dans le navigateur
    // Il faudrait un serveur backend pour faire le scraping
    const response = await fetch(`${baseUrl}?${params}`)
    const html = await response.text()
    
    // Analyse du HTML (nécessiterait un parser comme cheerio côté serveur)
    const jobs = parseIndeedHTML(html)
    
    return jobs.slice(0, options.limit || 25)
  } catch (error) {
    console.error('Erreur lors du scraping:', error)
    return []
  }
}

/**
 * Parse le HTML d'Indeed (fonctionne côté serveur uniquement)
 */
function parseIndeedHTML(html: string): IndeedJob[] {
  // Cette fonction nécessiterait un parser HTML comme cheerio (Node.js)
  // ou jsdom pour fonctionner correctement
  
  const jobs: IndeedJob[] = []
  
  // Exemple simplifié - en réalité, vous devriez utiliser un parser HTML
  const jobCardRegex = /<div class="job_seen_beacon">(.*?)<\/div>/gs
  const matches = html.matchAll(jobCardRegex)
  
  for (const match of matches) {
    const cardHtml = match[1]
    
    // Extraction des données (simplifié)
    const titleMatch = cardHtml.match(/<h2[^>]*>(.*?)<\/h2>/s)
    const companyMatch = cardHtml.match(/data-company-name="([^"]*)"/)
    const locationMatch = cardHtml.match(/data-location="([^"]*)"/)
    
    if (titleMatch && companyMatch && locationMatch) {
      jobs.push({
        title: titleMatch[1].replace(/<[^>]*>/g, '').trim(),
        company: companyMatch[1],
        location: locationMatch[1],
        description: '',
        url: 'https://fr.indeed.com',
        posted: 'Récent',
        source: 'Indeed'
      })
    }
  }
  
  return jobs
}

/**
 * SOLUTION RECOMMANDÉE : Backend Node.js avec Puppeteer
 * Créez ce fichier côté serveur : server/indeedScraper.js
 */
export const backendScraperExample = `
// server/indeedScraper.js
const puppeteer = require('puppeteer');

async function scrapeIndeedWithPuppeteer(query, location) {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  // Configuration pour éviter la détection
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
  
  const url = \`https://fr.indeed.com/jobs?q=\${encodeURIComponent(query)}&l=\${encodeURIComponent(location)}\`;
  await page.goto(url, { waitUntil: 'networkidle2' });
  
  // Attendre le chargement des offres
  await page.waitForSelector('.job_seen_beacon', { timeout: 5000 }).catch(() => {});
  
  // Extraire les données
  const jobs = await page.evaluate(() => {
    const jobCards = document.querySelectorAll('.job_seen_beacon');
    const results = [];
    
    jobCards.forEach(card => {
      const titleEl = card.querySelector('h2.jobTitle span');
      const companyEl = card.querySelector('[data-testid="company-name"]');
      const locationEl = card.querySelector('[data-testid="text-location"]');
      const salaryEl = card.querySelector('.salary-snippet');
      const linkEl = card.querySelector('a.jcs-JobTitle');
      
      if (titleEl && companyEl && locationEl) {
        results.push({
          title: titleEl.textContent.trim(),
          company: companyEl.textContent.trim(),
          location: locationEl.textContent.trim(),
          salary: salaryEl ? salaryEl.textContent.trim() : null,
          url: linkEl ? 'https://fr.indeed.com' + linkEl.getAttribute('href') : '',
          posted: 'Récent',
          source: 'Indeed'
        });
      }
    });
    
    return results;
  });
  
  await browser.close();
  return jobs;
}

module.exports = { scrapeIndeedWithPuppeteer };
`

/**
 * SOLUTION SIMPLIFIÉE : Mock des données pour développement
 */
export function getMockIndeedJobs(options: ScraperOptions): IndeedJob[] {
  const mockJobs: IndeedJob[] = [
    {
      title: 'Développeur Full Stack',
      company: 'TechCorp',
      location: options.location || 'Paris',
      salary: '45 000 € - 55 000 € par an',
      description: 'Nous recherchons un développeur full stack expérimenté...',
      url: 'https://fr.indeed.com/job/123456',
      posted: 'Il y a 2 jours',
      type: 'CDI',
      source: 'Indeed'
    },
    {
      title: 'Chef de Projet Digital',
      company: 'Digital Agency',
      location: options.location || 'Lyon',
      salary: '40 000 € - 50 000 € par an',
      description: 'Pilotage de projets web et mobile...',
      url: 'https://fr.indeed.com/job/789012',
      posted: 'Il y a 1 jour',
      type: 'CDI',
      source: 'Indeed'
    },
    {
      title: 'Data Analyst',
      company: 'Analytics Pro',
      location: options.location || 'Toulouse',
      salary: '38 000 € - 48 000 € par an',
      description: 'Analyse de données et création de dashboards...',
      url: 'https://fr.indeed.com/job/345678',
      posted: 'Il y a 3 jours',
      type: 'CDI',
      source: 'Indeed'
    }
  ]

  return mockJobs.filter(job => 
    job.title.toLowerCase().includes(options.query.toLowerCase()) ||
    job.description.toLowerCase().includes(options.query.toLowerCase())
  )
}
