# P A U S E M A N G E R

### Application de livraison de nourriture développée avec React.js

PauseManger est une plateforme de livraison de nourriture. L’application permet aux utilisateurs de découvrir une sélection de restaurants aux cuisines variées — japonaise, italienne, américaine et plus encore — avec une interface moderne et intuitive.

Chaque restaurant propose son menu détaillé, ses horaires, son adresse et sa localisation sur carte interactive. L’utilisateur peut composer son panier et passer commande directement depuis l’application.

-----

## 🛠️ Stack technique

### Frontend

|Technologie            |Version      |
|-----------------------|-------------|
|React.js               |18.3.1       |
|React Router           |7.1.3        |
|Leaflet / React Leaflet|1.9.4 / 4.2.1|
|React Icons            |5.4.0        |

### Backend

|Technologie|Version|
|-----------|-------|
|Node.js    |18+    |
|Express.js |4.21.2 |
|JWT        |9.0.2  |
|bcryptjs   |2.4.3  |
|dotenv     |16.4.7 |

-----

## 🔐 Fonctionnalités

- 🍽️ Liste de restaurants multi-cuisines
- 📋 Menu détaillé par restaurant
- 🗺️ Carte interactive de localisation (Leaflet + OpenStreetMap)
- 🕐 Horaires d’ouverture par restaurant
- 🛒 Gestion du panier
- 🔐 Authentification (JWT) — **comptes de démonstration pré-écrits**, sans inscription
- ❤️ Favoris liés au compte connecté
- 🧾 Historique de commandes par compte (+ « commander à nouveau »)
- 💳 Tunnel de paiement avec adresse de livraison (démo simulée, sans débit réel)
- 🎨 Plusieurs thèmes + animations fluides
- 🌙 Mode sombre

-----

## 🔑 Comptes de démonstration

L’inscription est désactivée (démo) : connecte-toi avec l’un de ces comptes pré-écrits.

| E-mail           | Mot de passe | Commandes d’exemple |
|------------------|--------------|---------------------|
| `client@demo.fr` | `demo123`    | 2                   |
| `thomas@demo.fr` | `thomas123`  | 1                   |
| `lea@demo.fr`    | `lea123`     | 0                   |

> Ces comptes sont définis dans `backend/data/users.js` (mots de passe hachés avec bcrypt).
> Connecte-toi pour passer commande, gérer tes favoris et consulter ton historique.

-----

## 🛠️ Prérequis

### 1. **Git**

Téléchargez depuis [git-scm.com](https://git-scm.com/download/win) puis vérifiez :

```powershell
git --version
```

### 2. **Node.js et npm**

Téléchargez depuis [nodejs.org](https://nodejs.org/) puis vérifiez :

```powershell
node --version
npm --version
```

### 3. **Cursor (IDE recommandé)**

Téléchargez depuis [cursor.sh](https://cursor.sh/)

-----

## 📥 Installation

1. **Clonez le repository :**

```powershell
git clone <votre-repo-url>
cd PauseManger
```

1. **Installez les dépendances du backend :**

```powershell
cd backend
npm install
```

1. **Configurez le backend — créez un fichier `.env` dans `/backend` :**

```env
PORT=5000
JWT_SECRET=votre_secret_jwt
```

1. **Installez les dépendances du frontend :**

```powershell
cd ../frontend
npm install
```

-----

## 🚀 Lancement de l’application

1. **Démarrer le backend :**

```powershell
cd backend
npm start
```

Le backend démarre sur `http://localhost:5000`

1. **Démarrer le frontend :**

```powershell
cd frontend
npm start
```

Le frontend démarre sur `http://localhost:3000` et **proxifie** ses appels `/api/*`
vers le backend (port 5000) — garde donc les **deux** serveurs démarrés en dev.

-----

## 🏗️ Structure du projet

```
PauseManger/
├── api/                     # Fonctions serverless Vercel (prod)
│   ├── restaurants.js       # GET  /api/restaurants
│   ├── login.js             # POST /api/login
│   └── orders.js            # GET  /api/orders (commandes d'exemple du compte)
├── backend/                 # API Express (dev via proxy) + source unique des données
│   ├── controllers/         # Logique métier
│   ├── data/                # Restaurants, comptes démo, commandes d'exemple
│   ├── lib/                 # Logique partagée (auth / JWT)
│   ├── routes/              # Routes API
│   ├── server.js            # Point d'entrée
│   └── api-docs.yaml        # Spécification OpenAPI
├── frontend/
│   ├── public/              # Fichiers statiques (icônes, manifest)
│   └── src/
│       ├── components/      # Composants React
│       ├── context/         # Contextes (données, panier, favoris, thème…)
│       ├── pages/           # Pages de l'application
│       └── styles/          # Design system CSS
└── vercel.json              # Configuration de déploiement
```

-----

## ☁️ Déploiement (Vercel)

Un **seul projet Vercel** déploie l'app :

- le **frontend** (build CRA statique, sortie `frontend/build`) ;
- l'**API** via les **fonctions serverless** du dossier [`api/`](./api) (ex. `GET /api/restaurants`),
  qui lisent la source unique `backend/data/restaurants.js`.

Le frontend appelle `/api/*` (même domaine → pas de CORS).
Toute la configuration est dans [`vercel.json`](./vercel.json).

1. Pousser le dépôt (privé) sur GitHub.
2. Sur [Vercel](https://vercel.com/), importer le dépôt — la config est détectée automatiquement.
3. Dans les *Environment Variables* du projet, définir **`JWT_SECRET`** (clé secrète qui
   signe les jetons de connexion).
4. Déployer.

> **Conception démo (sans base de données).** Les comptes sont pré-écrits dans
> `backend/data/users.js` (connexion via JWT), et les commandes passées en ligne sont
> conservées côté navigateur (localStorage). Pour une vraie persistance multi-appareils,
> brancher une base (Vercel KV, Postgres…). Le serveur Express de `backend/` sert au
> développement local (via le proxy CRA) et partage la même source de données que les
> fonctions serverless.

-----

© 2026 PauseManger — by [loangm](https://github.com/loangm)