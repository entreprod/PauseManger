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

// Routes API — MÊMES chemins qu'en prod (fonctions serverless Vercel api/*),
// pour une parité dev/prod parfaite (le proxy CRA renvoie /api ici en local).
app.use('/api/restaurants', restaurantRoutes); // catalogue        (= api/restaurants.js)
app.post('/api/login', authController.login);   // connexion        (= api/login.js)
app.use('/api/orders', orderRoutes);            // historique seed  (= api/orders.js)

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
