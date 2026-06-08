require('dotenv').config();

const express = require('express');
const cors = require('cors');

const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const authController = require('./controllers/authController');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Point de santé / racine
app.get('/', (req, res) => {
  res.json({ name: 'PauseManger API', version: '2.2.0', status: 'ok' });
});

// Routeur API réutilisable — un seul jeu de routes monté à deux endroits.
const api = express.Router();
api.use('/restaurants', restaurantRoutes); // catalogue        (= api/restaurants.js)
api.post('/login', authController.login);   // connexion        (= api/login.js)
api.use('/orders', orderRoutes);            // historique seed  (= api/orders.js)

// Deux points de montage pour une parité dev/prod parfaite :
//  - "/api" : en local, le proxy CRA renvoie /api/* vers ce serveur (port 5000).
//  - "/"    : sur Vercel (mode Services), le routePrefix "/api" du service backend
//             est RETIRÉ avant d'atteindre le service → il reçoit /restaurants,
//             /login, /orders. Le frontend, lui, continue d'appeler /api/* partout.
app.use('/api', api);
app.use('/', api);

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

// Gestion d'erreurs centralisée
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Erreur serveur' });
});

app.listen(PORT, () => {
  console.log(`PauseManger API démarrée sur http://localhost:${PORT}`);
});

module.exports = app;
