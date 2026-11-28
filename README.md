# SportSee

SportSee est un tableau de bord sportif réalisé dans le cadre du projet 6 du parcours Développeur Front-end d’OpenClassrooms. Il permet de consulter son profil, ses performances de course et ses statistiques d’activité.

## Technologies

- React 19 et React Router 8 (mode framework, SSR activé).
- TypeScript, avec vérification stricte des types.
- Vite 8, SCSS et Recharts.
- API REST Express et authentification JWT (backend fourni par OpenClassrooms).

## Prérequis

- Node.js **22.22.0 minimum**, ou une version LTS plus récente compatible avec les dépendances.
- npm (fourni avec Node.js).
- Le backend SportSee d’origine, si le mode API est utilisé.

Vérifier les versions :

```bash
node -v
npm -v
```

## Installation et lancement

Les commandes ci-dessous supposent que `backend/` et `frontend/` se trouvent dans le même dossier parent. Ouvrir un terminal distinct pour chaque application.

### 1. Backend (port 8000)

```bash
cd backend
npm ci
npm start
```

L’API est disponible à l’adresse `http://localhost:8000`. Pour utiliser le rechargement automatique via Nodemon, remplacer `npm start` par `npm run dev`. Aucun backend n’est nécessaire en mode Mock.

### 2. Frontend (port 5173 par défaut)

```bash
cd frontend
npm ci
```

Créer un fichier `.env` à partir de `.env.example` (sous PowerShell : `Copy-Item .env.example .env` ; sous Bash : `cp .env.example .env`). Puis lancer :

```bash
npm run dev
```

Ouvrir l’URL affichée dans le terminal, généralement `http://localhost:5173`.

## Configuration : mode API ou Mock

Dans `frontend/.env` :

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | URL de l’API ; par défaut `http://localhost:8000`. |
| `VITE_USE_MOCK` | `false` pour l’API réelle, `true` pour les données fictives. |

Exemple en mode API :

```dotenv
VITE_API_URL=http://localhost:8000
VITE_USE_MOCK=false
```

Exemple en mode Mock :

```dotenv
VITE_API_URL=http://localhost:8000
VITE_USE_MOCK=true
```

Se déconnecter avant de changer de mode, puis redémarrer Vite. Les variables `VITE_` sont publiques : ne pas y placer de secret.

Le code prend également en charge une surcharge locale via `localStorage` (`sportsee_use_mock`). Si la configuration `.env` semble ignorée, supprimer cette surcharge dans la console du navigateur puis recharger la page :

```javascript
localStorage.removeItem("sportsee_use_mock");
```

Les dates des activités Mock sont relatives à la semaine actuelle. Les statistiques globales Mock sont fictives et indépendantes du petit historique de démonstration.

## Identifiants de démonstration

| Nom d’utilisateur | Mot de passe | Mode |
| --- | --- | --- |
| `sophiemartin` | `password123` | API et Mock |
| `emmaleroy` | `password789` | API |
| `marcdubois` | `password456` | API |

Ces comptes sont exclusivement des comptes de démonstration fournis avec le projet.

## Fonctionnalités

- Connexion et déconnexion ; accès au dashboard et au profil réservé aux utilisateurs connectés.
- Conservation du token dans un cookie `SameSite=Lax`, durée de vie de 24 h, `Secure` en HTTPS.
- Redirection vers le dashboard lorsqu’un utilisateur connecté accède à la page d’accueil.
- Distance moyenne sur quatre semaines, avec navigation par périodes de 28 jours.
- Fréquence cardiaque minimale, maximale et moyenne par jour, du lundi au dimanche, avec Tooltip et navigation par semaine.
- Statistiques de la semaine en cours, indépendantes de la navigation des graphiques.
- Gestion des périodes sans activité, du chargement et des erreurs.
- Page profil avec informations et statistiques globales.

Le cookie est géré côté navigateur ; il n’est pas `HttpOnly`. Une authentification de production nécessiterait notamment un stockage serveur du token ou un cookie `HttpOnly`, une configuration HTTPS et une gestion sécurisée des secrets du backend de démonstration.

## Architecture du frontend

```text
frontend/
├── app/
│   ├── components/     # Composants d’interface et graphiques
│   ├── config/         # Configuration API et objectifs
│   ├── context/        # Contexte d’authentification
│   ├── data/           # Données et image Mock
│   ├── hooks/          # Chargement et authentification
│   ├── routes/         # Pages et layout protégé
│   ├── services/       # Appels API / Mock
│   ├── styles/         # Styles SCSS
│   ├── types/          # Types de domaine partagés
│   ├── utils/          # Calculs, dates et cookie
│   ├── root.tsx
│   └── routes.ts
├── public/             # Ressources statiques
├── .env.example
├── package.json
├── react-router.config.ts
├── tsconfig.json
└── vite.config.ts
```

## API utilisée

| Méthode | Endpoint | Utilisation |
| --- | --- | --- |
| POST | `/api/login` | Identifiants → token JWT et identifiant utilisateur |
| GET | `/api/user-info` | Profil et statistiques globales |
| GET | `/api/user-activity?startWeek=YYYY-MM-DD&endWeek=YYYY-MM-DD` | Activités de la période demandée |

Les requêtes authentifiées utilisent l’en-tête `Authorization: Bearer <token>`. Les distances sont exprimées en kilomètres, les durées en minutes et la fréquence cardiaque en BPM.

## Vérification et compilation

Depuis le dossier `frontend/` :

```bash
npm run typecheck
npm run build
npm start
```

`typecheck` génère les types de routes React Router puis exécute TypeScript sans émission de JavaScript. `build` génère la version de production ; `start` la lance après compilation (URL indiquée dans le terminal).

### Checklist fonctionnelle

- Vérifier les trois connexions API et la connexion Mock.
- Vérifier le refus des identifiants incorrects et des champs vides.
- Actualiser une page protégée, revenir sur `/`, puis se déconnecter.
- Naviguer dans chaque graphique indépendamment et vérifier les limites de navigation.
- Vérifier une semaine vide, les sept jours du graphique BPM et le Tooltip.
- Vérifier que « Cette semaine » ne dépend pas des périodes choisies.
- Vérifier les informations, statistiques et images des profils.
- Contrôler le rendu visuel en développement puis en production.

## Livrable

Les dépendances (`node_modules`), fichiers générés (`build`, `.react-router`), fichiers d’environnement locaux et dossier `.agents/` sont exclus du dépôt. Le fichier `package-lock.json` permet de reproduire les versions des dépendances. Les sources du frontend utilisent `.ts` et `.tsx` ; Tailwind n’est plus utilisé.
