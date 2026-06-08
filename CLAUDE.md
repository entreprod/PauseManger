# CLAUDE.md — PauseManger

Consignes permanentes pour Claude Code sur ce dépôt. Lu automatiquement à chaque
session (y compris les sessions cloud depuis l'iPhone).

> 📋 Carte du projet (kit **Lodekit**). La tenir courte et à jour : elle évite de
> tout relire (économie de tokens).

---

## 🌍 Déploiement & langue
- **Langue** : répondre, commenter et écrire l'interface en **français**.
- **Production** : https://pausemanger.vercel.app — hébergé sur **Vercel**,
  redéployé automatiquement à chaque push sur la branche de prod.
- **Stack** : React 18.3 (Create React App) + React Router 7 + Leaflet/React-Leaflet
  côté frontend ; **Express 4** (JWT + bcryptjs) côté backend. Pas de base de
  données (démo) : comptes pré-écrits + commandes en localStorage.

## 🔗 À la fin de CHAQUE réponse
Toujours terminer par **les deux liens, propres et SANS aucun texte autour**
(GitHub au-dessus, live en dessous) :

🔗 https://github.com/loangm/PauseManger
📱 https://pausemanger.vercel.app

*(Un hook `Stop` réaffiche le lien live automatiquement, en filet de sécurité.)*

## 🔁 Workflow Git OBLIGATOIRE (à chaque modif de code)
1. `git add` + `git commit` — message clair en **français**, format
   `type(scope): description` (ex. `fix(panier): corrige le total avec promo`).
2. **Push direct sur la branche de PRODUCTION** = branche par défaut du repo.
   Détecter, ne jamais coder en dur (`main` ici, mais parfois `master`) :
   ```bash
   BRANCH=$(git remote show origin | sed -n '/HEAD branch/s/.*: //p')
   git push -u origin "HEAD:$BRANCH"
   ```
   - Échec réseau : backoff 2s/4s/8s/16s. Rejet non-fast-forward :
     `git fetch` → `git rebase origin/$BRANCH` → repousser. Jamais de `--force`.
3. **Pas de Pull Request** — merge direct, sauf demande explicite.
4. Vercel redéploie tout seul (~1-2 min) sur https://pausemanger.vercel.app.

> ⚙️ Si une session cloud impose une branche dédiée (`claude/...`), le push direct
> sur la branche de prod est explicitement autorisé pour ce repo.

## ✍️ Identité des commits
- Auteur **et** committer = **`loangm <loangm@users.noreply.github.com>`**.
- Ne **jamais** écrire l'identifiant de modèle dans un commit/PR/commentaire.

## 🏗️ Architecture du projet (carte fonctionnalité → fichier)
- **Données (SOURCE UNIQUE)** → `backend/data/` : `restaurants.js` (catalogue),
  `users.js` (comptes démo, mots de passe hachés bcrypt), `orders.js` (commandes seed).
- **Logique auth/JWT partagée** → `backend/lib/auth.js` (`authenticate`, `verifyToken`).
- **API de prod (Express)** → `backend/server.js`. Routes montées **2 fois** :
  sur `/api/*` (dev, proxy CRA) **et** sur `/*` (prod Vercel, le préfixe `/api`
  du service backend est retiré). Endpoints : `/api/restaurants`, `/api/login`,
  `/api/orders` (via `routes/` + `controllers/`).
- **Frontend** → `frontend/src/` : `context/` (AuthContext, OrdersContext,
  RestaurantsContext, panier, favoris, thème), `pages/`, `components/`, `styles/`.
  Les appels API utilisent des URL relatives `fetch('/api/...')` (même domaine).
- **Déploiement** → `vercel.json` : mode **Services** (`experimentalServices`),
  service `frontend` (CRA) sur `/`, service `backend` (Express) sur `/api`.
- **`api/` (racine)** → ancienne variante en fonctions serverless, **inutilisée**
  en mode Services (conservée pour référence).

## ⚡ Efficacité & économie de tokens
1. S'appuyer sur ce `CLAUDE.md` (carte) plutôt que de tout scanner.
2. Question sur une **donnée** (un restaurant, un compte) → lire le fichier
   `backend/data/*.js` concerné, pas un gros fichier source.
3. Localiser dans un fichier → **Grep** (ancre connue) puis Read `offset`/`limit`.
4. **graphify** non installé ici. Repo à 37 fichiers : l'indexer
   (`graphify .`) ferait gagner des tokens sur les prochaines sessions — optionnel.

## 🎨 UI / design
- Concevoir/revoir une UI → skill **ui-ux-pro-max** (`--design-system` d'abord).
- Tester les changements visuels en **dark ET light** (l'app a un mode sombre).
- Pas d'emoji comme icône (préférer react-icons) ; `cursor-pointer` sur tout
  cliquable ; transitions 150-300ms ; respecter `prefers-reduced-motion`.

## 🔐 Sécurité / dette technique
- Ne **jamais** committer de secret. Variables sensibles → **env Vercel**.
- **Variables d'env Vercel à définir** : `JWT_SECRET` (signe les jetons) et
  `CI=false` (évite que les warnings ESLint fassent échouer le build CRA).
- Démo sans base : comptes pré-écrits dans `backend/data/users.js` ; les commandes
  passées en ligne vivent côté navigateur (localStorage), non persistées serveur.

---
*Préférences globales gérées par le kit Lodekit. Pièges spécifiques au projet à
documenter ci-dessus au fil de l'eau.*
