# JobFusion - Agrégateur d'Offres d'Emploi

JobFusion est une plateforme web innovante qui centralise les offres d'emploi provenant de plusieurs sources (Indeed, HelloWork, Welcome to the Jungle) en un seul endroit. L'objectif est de simplifier et d'accélérer la recherche d'emploi pour les candidats.

## 🎯 Caractéristiques principales

- **Agrégation centralisée** : Retrouvez toutes les offres d'emploi au même endroit
- **Recherche avancée** : Filtrez par poste, localisation, type de contrat et salaire
- **Alertes emploi** : Recevez des notifications pour les offres qui correspondent à votre profil
- **Interface moderne** : Design responsive et intuitif avec Bootstrap 5
- **Conformité RGPD** : Respect strict de la protection des données personnelles

## 🛠️ Stack technique

- **Frontend** : React 19 + TypeScript + Vite
- **Styling** : Bootstrap 5.3 + CSS personnalisé
- **Routing** : React Router DOM 6
- **Backend** : Node.js (scrapers pour récupérer les offres)

### Langages et outils

- React.js (UI)
- TypeScript (Type-safety)
- Vite (Build tool)
- Bootstrap (Composants et responsive design)
- React Router (Navigation SPA)

## 📂 Structure du projet

```
JobFusion/
├── src/
│   ├── component/           # Composants React
│   │   ├── header.tsx       # Barre de navigation
│   │   ├── hero.tsx         # Section héro avec recherche
│   │   ├── sections.tsx      # Sections bénéfices et rôles populaires
│   │   ├── footer.tsx       # Pied de page
│   │   ├── search.tsx       # Page de recherche avancée
│   │   ├── contact.tsx      # Formulaire de contact
│   │   ├── about.tsx        # Page Mission
│   │   ├── howitworks.tsx   # Comment ça marche
│   │   ├── legal.tsx        # Mentions légales
│   │   ├── privacy.tsx      # Politique de confidentialité
│   │   └── terms.tsx        # Conditions d'utilisation
│   ├── services/
│   │   └── jobService.ts    # Services API pour récupérer les offres
│   ├── utils/               # Utilitaires de scraping
│   ├── App.tsx              # Composant principal + Routes
│   ├── main.tsx             # Point d'entrée
│   └── index.css            # Styles globaux
├── server/                  # Scrapers Node.js
│   ├── indeedScraper.js
│   ├── helloworkScraper.js
│   └── jobsScraper.js
├── public/                  # Assets statiques
│   └── favicon.svg          # Logo JobFusion
├── index.html               # Page HTML principale
├── package.json             # Dépendances npm
├── tsconfig.json            # Configuration TypeScript
└── vite.config.ts           # Configuration Vite
```

## 🚀 Installation et démarrage

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone <url-repo>
cd JobFusion

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le site sera accessible à `http://localhost:5173`

### Build pour production

```bash
npm run build
npm run preview
```

## 📖 Pages principales

- **Accueil** (`/`) : Recherche rapide, bénéfices, métiers populaires
- **Recherche** (`/search`) : Recherche avancée avec filtres
- **Contact** (`/contact`) : Formulaire de contact
- **Notre mission** (`/about`) : Présentation du projet
- **Comment ça marche** (`/howitworks`) : Guide d'utilisation
- **Mentions légales** (`/legal`) : Informations légales
- **Politique de confidentialité** (`/privacy`) : Traitement des données
- **Conditions d'utilisation** (`/terms`) : CGU

## 🔗 Sources d'offres

JobFusion agrège les offres provenant de :
- [Indeed](https://www.indeed.fr)
- [HelloWork](https://www.hellowork.com)
- [Welcome to the Jungle](https://www.welcometothejungle.com)

## 📧 Contact

Pour toute question ou suggestion, contactez-nous à : **jobfusion@gmail.com**

## 📄 Licence

Ce projet est destiné à un usage éducatif. Les offres d'emploi appartiennent à leurs sources respectives.
