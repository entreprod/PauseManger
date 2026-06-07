// Fonction serverless Vercel — historique des commandes (démo).
// GET /api/orders  (Authorization: Bearer <token>)  ->  commandes d'exemple du compte
//
// Ne renvoie que les commandes d'exemple (backend/data/orders.js). Les commandes
// créées pendant la session vivent côté client (localStorage) — voir OrdersContext.
const { verifyToken } = require('../backend/lib/auth');
const seedOrders = require('../backend/data/orders');

module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Méthode non autorisée' });
  }

  const decoded = verifyToken(req.headers.authorization);
  if (!decoded) return res.status(401).json({ message: 'Non authentifié' });

  const mine = seedOrders.filter((o) => o.userEmail === decoded.email);
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json(mine);
};
