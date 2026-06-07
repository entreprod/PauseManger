// Comptes de démonstration — PauseManger. SOURCE UNIQUE.
// Importé par le serveur Express local (backend/lib/auth.js) ET par la fonction
// serverless Vercel (api/login.js). Démo : pas d'inscription, ces comptes sont
// écrits en dur dans le code (donc versionnés dans GitHub — c'est du code, pas
// de la donnée utilisateur).
//
// Les mots de passe sont stockés HACHÉS (bcrypt), comme dans une vraie app.
// Identifiants en clair pour la démo :
//   • client@demo.fr  →  demo123
//   • thomas@demo.fr  →  thomas123
//   • lea@demo.fr     →  lea123

module.exports = [
  {
    id: 1,
    name: 'Client Démo',
    email: 'client@demo.fr',
    password: '$2a$10$EBrXOOr8JBKAjm6KqStGvOv.oghG2O57qu./sff138MRo42KtbTxi', // demo123
  },
  {
    id: 2,
    name: 'Thomas Bernard',
    email: 'thomas@demo.fr',
    password: '$2a$10$9VKZ/2NglvVn.8g1f/tAJeMeKO/bo6.ChSgKsDkIAM5DZYeiqVEHy', // thomas123
  },
  {
    id: 3,
    name: 'Léa Martin',
    email: 'lea@demo.fr',
    password: '$2a$10$KvkA0hOxclrI6QJ3JFCFQ.hqfIuOMkRE.v/74kWjMTa8OPyitzap6', // lea123
  },
];
