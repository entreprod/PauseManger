// Fonction serverless Vercel — sert le catalogue de restaurants.
// Source unique des données : backend/data/restaurants.js (aucune duplication).
// En local, le même catalogue est servi par le serveur Express (backend/server.js).
const restaurants = require('../backend/data/restaurants');

module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.status(200).json(restaurants);
};
