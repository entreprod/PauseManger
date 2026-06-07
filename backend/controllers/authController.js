// Contrôleur d'authentification (serveur Express local).
// La logique de connexion est partagée avec la fonction serverless Vercel
// (api/login.js) via backend/lib/auth.js — source unique, aucune duplication.
// Démo : pas d'inscription (les comptes sont pré-écrits dans backend/data/users.js).
const { authenticate } = require('../lib/auth');

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'E-mail et mot de passe requis' });
  }

  const result = await authenticate(email, password);
  if (result.error) {
    return res.status(result.status).json({ message: result.error });
  }
  res.json({ token: result.token, user: result.user });
};
