// Logique d'authentification — PauseManger (démo).
// SOURCE UNIQUE de la connexion : utilisée à la fois par le serveur Express
// local (backend/controllers/authController.js) et par la fonction serverless
// Vercel (api/login.js). Aucune duplication de logique.
//
// Démo : pas d'inscription. Les comptes sont pré-écrits dans backend/data/users.js
// (mots de passe hachés avec bcrypt, comme dans une vraie app).

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const users = require('../data/users');

// En prod, définir JWT_SECRET dans les variables d'environnement Vercel.
// En local, il vient de backend/.env. Fallback de démo si absent.
const JWT_SECRET = process.env.JWT_SECRET || 'pausemanger-demo-secret';

/**
 * Vérifie les identifiants contre les comptes pré-écrits.
 * @returns {Promise<{token, user} | {error, status}>}
 */
async function authenticate(email, password) {
  const normalized = (email || '').trim().toLowerCase();
  const user = users.find((u) => u.email === normalized);
  if (!user) return { error: 'Aucun compte avec cet e-mail', status: 401 };

  const isMatch = await bcrypt.compare(password || '', user.password);
  if (!isMatch) return { error: 'Mot de passe incorrect', status: 401 };

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '2h' }
  );

  // On ne renvoie jamais le hash du mot de passe au client.
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

/**
 * Vérifie un en-tête "Authorization: Bearer <token>".
 * @returns {object|null} le payload décodé, ou null si invalide/absent.
 */
function verifyToken(authHeader) {
  const match = /^Bearer\s+(.+)$/i.exec(authHeader || '');
  if (!match) return null;
  try {
    return jwt.verify(match[1], JWT_SECRET);
  } catch {
    return null;
  }
}

module.exports = { authenticate, verifyToken, JWT_SECRET };
