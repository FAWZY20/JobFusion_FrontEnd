# 🔍 Guide de Scraping Indeed pour JobFusion

## ⚠️ AVERTISSEMENTS IMPORTANTS

### Légalité et Éthique
- ⚖️ Le scraping peut violer les **Conditions d'Utilisation** d'Indeed
- 🚫 L'utilisation commerciale sans autorisation est **interdite**
- ✅ Privilégiez l'**API officielle Indeed Publisher** : https://www.indeed.com/publisher
- 📜 Vérifiez toujours le fichier `robots.txt` : https://fr.indeed.com/robots.txt
- ⏱️ Limitez la fréquence de vos requêtes (1-2 requêtes/seconde maximum)

### Recommandations
1. **Utilisez l'API Indeed officielle** pour un usage professionnel
2. Obtenez une autorisation écrite d'Indeed si nécessaire
3. Respectez les délais entre requêtes
4. Ne surchargez pas les serveurs
5. Utilisez les données de manière responsable

---

## 🚀 Installation du Serveur de Scraping

### 1. Installation des dépendances

```bash
cd server
npm install
```

### 2. Lancement du serveur

```bash
# En mode production
npm start

# En mode développement (avec auto-reload)
npm run dev
```

Le serveur démarre sur `http://localhost:3001`

---

## 📡 Utilisation de l'API

### Endpoint principal

```http
GET http://localhost:3001/api/jobs/indeed
```

### Paramètres de requête

| Paramètre | Type | Description | Exemple |
|-----------|------|-------------|---------|
| `query` | string | Mot-clé de recherche | `développeur` |
| `location` | string | Ville | `Paris` |
| `maxPages` | number | Nombre de pages (1-5) | `2` |

### Exemple de requête

```javascript
// Depuis votre application React
const response = await fetch(
  'http://localhost:3001/api/jobs/indeed?query=développeur&location=Paris&maxPages=2'
)
const data = await response.json()
console.log(data.jobs)
```

### Réponse

```json
{
  "success": true,
  "count": 20,
  "jobs": [
    {
      "title": "Développeur Full Stack",
      "company": "TechCorp",
      "location": "Paris",
      "salary": "45 000 € - 55 000 € par an",
      "description": "Nous recherchons...",
      "url": "https://fr.indeed.com/job/123456",
      "posted": "Il y a 2 jours",
      "type": "CDI",
      "source": "Indeed"
    }
  ]
}
```

---

## 🔧 Intégration dans l'Application

### Mise à jour du composant Search

```tsx
import { useEffect, useState } from 'react'
import { fetchAllJobs, Job } from '../services/jobService'

export default function Search() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (query: string, location: string) => {
    setLoading(true)
    try {
      const results = await fetchAllJobs(query, location)
      setJobs(results)
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    // Votre JSX...
  )
}
```

---

## 🛠️ Technologies Utilisées

- **Puppeteer** : Navigateur headless pour le scraping
- **Express** : Serveur API REST
- **CORS** : Autoriser les requêtes cross-origin
- **Node.js** : Runtime JavaScript

---

## 📊 Performances

- ⚡ ~2-5 secondes par page
- 📈 ~10-15 offres par page
- 🔄 Délai aléatoire entre pages (2-4 sec)
- 💾 Pas de cache (implémentez Redis si nécessaire)

---

## 🐛 Dépannage

### Le serveur ne démarre pas
```bash
# Vérifier Node.js
node --version

# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

### Puppeteer ne s'installe pas
```bash
# Installer les dépendances système (Linux)
sudo apt-get install -y chromium-browser

# Ou utiliser une image Docker
docker run -p 3001:3001 jobfusion-scraper
```

### Erreur CORS
Vérifiez que le serveur utilise bien `cors()` :
```javascript
const cors = require('cors')
app.use(cors())
```

### Indeed bloque les requêtes
- ⏱️ Augmentez les délais entre requêtes
- 🔄 Utilisez un proxy/VPN
- 🤖 Vérifiez votre User-Agent
- 📧 Contactez Indeed pour une API officielle

---

## 🎯 Alternatives Recommandées

### 1. API Indeed Publisher (Recommandé)
- ✅ Gratuit pour usage non-commercial
- ✅ Légal et conforme
- ✅ Données structurées
- 📚 https://www.indeed.com/publisher

### 2. API d'Agrégation
- **Adzuna** : https://developer.adzuna.com/
- **The Muse** : https://www.themuse.com/developers/api/v2
- **GitHub Jobs** : (Fermé mais alternatives disponibles)

### 3. Services de Scraping
- **ScraperAPI** : https://www.scraperapi.com/
- **Bright Data** : https://brightdata.com/
- **Apify** : https://apify.com/

---

## 📝 TODO / Améliorations

- [ ] Implémenter un système de cache (Redis)
- [ ] Ajouter un rate limiter
- [ ] Gérer la pagination infinie
- [ ] Extraire plus de métadonnées (télétravail, expérience, etc.)
- [ ] Implémenter le scraping de HelloWork et WTTJ
- [ ] Ajouter des tests unitaires
- [ ] Dockeriser l'application
- [ ] Gérer les erreurs de réseau avec retry
- [ ] Ajouter des logs structurés (Winston)

---

## 📄 Licence

Ce code est fourni à titre éducatif uniquement. L'utilisation en production nécessite l'autorisation d'Indeed et le respect de leurs conditions d'utilisation.

---

## 🤝 Contribution

Si vous améliorez ce scraper, partagez vos modifications ! Mais rappelez-vous toujours :
- Respectez les robots.txt
- Limitez vos requêtes
- Utilisez les API officielles quand possible

---

**⚖️ Disclaimer** : Les auteurs ne sont pas responsables de l'utilisation illégale ou contraire aux CGU de ce code. Utilisez-le de manière responsable et éthique.
