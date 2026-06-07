// Fonction serverless Vercel — connexion (démo).
// POST /api/login  body: { email, password }  ->  { token, user }
//
// Comptes pré-écrits : voir backend/data/users.js (aucune inscription en démo).
// La logique est partagée avec le serveur Express local via backend/lib/auth.js.
const { authenticate } = require('../backend/lib/auth');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Méthode non autorisée' });
  }

  // Sur Vercel, req.body est déjà parsé pour le JSON.
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'E-mail et mot de passe requis' });
  }

  const result = await authenticate(email, password);
  if (result.error) {
    return res.status(result.status).json({ message: result.error });
  }

  return res.status(200).json({ token: result.token, user: result.user });
};
