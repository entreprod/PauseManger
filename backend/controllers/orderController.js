// Contrôleur des commandes (serveur Express local).
// Démo : les commandes créées par l'utilisateur vivent côté client (localStorage).
// Le serveur ne renvoie que les commandes d'EXEMPLE (seed) du compte connecté,
// en miroir exact de la fonction serverless api/orders.js (même source de données).
const { verifyToken } = require('../lib/auth');
const seedOrders = require('../data/orders');

exports.getMyOrders = (req, res) => {
  const decoded = verifyToken(req.headers.authorization);
  if (!decoded) return res.status(401).json({ message: 'Non authentifié' });

  const mine = seedOrders.filter((o) => o.userEmail === decoded.email);
  res.json(mine);
};
