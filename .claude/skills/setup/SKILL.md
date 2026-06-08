---
name: setup
description: Initialise et adapte un projet au kit Lodekit. Scanne le dépôt et s'y adapte (stack, branche de prod, config de déploiement), puis génère un CLAUDE.md sur-mesure et .claude/kit.config. Pour un projet NEUF, mène d'abord un mini-entretien (objectif, évolution future, contraintes) puis propose les stacks classées de la meilleure à la pire pour ce cas précis. À déclencher quand l'utilisateur dit "setup", "/setup", "configure le projet", "initialise le projet", "adapte le kit", "nouveau projet", ou juste après avoir installé le kit dans un repo.
---

# Skill : /setup — Adapter le kit Lodekit au projet

Objectif : rendre n'importe quel dépôt immédiatement exploitable avec les
préférences de Loan, en **scannant le repo et en s'y adaptant** (pas de stack
imposée). Sortie : un `CLAUDE.md` de projet sur-mesure + `.claude/kit.config`
rempli + identité Git réglée. Réponds en **français**.

## Étape 0 — Identité Git (toujours, au début)
```bash
git config user.name  "loangm"
git config user.email "loangm@users.noreply.github.com"
```

## Étape 1 — Le dépôt est-il NEUF ou EXISTANT ?
```bash
# "Vide/neuf" = pas de code applicatif (que des fichiers de config/.git/.claude).
git ls-files | grep -vE '^(\.|README|LICENSE|\.claude/|\.git)' | head
```
- S'il y a déjà du code applicatif → **branche EXISTANT** (étape 2A).
- Sinon → **branche NEUF** (étape 2B).

---

## Étape 2A — Projet EXISTANT : scanner et s'adapter
Détecter sans tout relire (économie de tokens) :

1. **Stack & build**
   - `package.json` ? → lire `scripts` (build/dev/test), `dependencies` (React/Next/Vue/Svelte/Astro…).
   - `index.html` à la racine sans bundler ? → **statique vanilla**.
   - `requirements.txt`/`pyproject.toml` → Python ; `*.lua`/`fxmanifest.lua` → FiveM ; etc.
2. **Branche de production** (jamais codée en dur) :
   ```bash
   git remote show origin 2>/dev/null | sed -n '/HEAD branch/s/.*: //p'
   ```
3. **Déploiement** : présence de `vercel.json`, `netlify.toml`, `.github/workflows/`.
4. **graphify — conseil automatique** : mesurer la taille du repo et conseiller.
   ```bash
   CODE=$(git ls-files | grep -ciE '\.(js|ts|tsx|jsx|py|go|rs|java|rb|c|h|cpp|hpp|cc|cs|kt|swift|php|scala|lua|vue|svelte|html|css)$')
   ```
   - **≥ 15 fichiers de code** → conseiller d'indexer : « Ce repo est assez gros
     ($CODE fichiers), indexer avec `graphify .` fera gagner des tokens sur les
     prochaines sessions. » (Si `graphify` n'est pas installé, le préciser : à
     installer pour en profiter ; sinon le hook reste désactivé, zéro impact.)
   - **< 15 fichiers** → ne PAS conseiller : « Projet petit, le `CLAUDE.md` (carte)
     suffit ; indexer ne vaudrait pas le coût en tokens. »
5. **Carte « fonctionnalité → fichier »** : repérer les fichiers clés (données,
   point d'entrée, styles) pour les inscrire dans le CLAUDE.md.

Puis aller à l'**étape 3** (génération du CLAUDE.md) avec ces infos réelles.

---

## Étape 2B — Projet NEUF : entretien AVANT de proposer une stack
⚠️ Ne PAS proposer de stack tout de suite. D'abord **comprendre le besoin et
l'évolution dans le temps** pour anticiper. Poser (via une question claire) :

1. **Quel est le projet exactement ?** (vitrine, e-commerce, app web, dashboard,
   outil perso, landing, blog, jeu…)
2. **Comment va-t-il évoluer ?** (restera simple/statique ? aura un back-end,
   des comptes utilisateurs, une base de données, des paiements, du temps réel ?
   trafic attendu ? besoin de SEO ? mobile/desktop ?)
3. **Contraintes** : délai, budget, hébergeur imposé, intégrations externes.

**Ensuite seulement**, proposer les stacks **classées de la MEILLEURE à la PIRE
pour ce cas précis**, avec une justification courte par option, par ex. :

> 1. ✅ **Meilleure** : … (pourquoi elle colle au besoin + à l'évolution prévue)
> 2. 👍 Correcte : … (compromis)
> 3. 🟡 Possible : … (limite)
> 4. ❌ À éviter ici : … (pourquoi inadaptée)

Repères de décision (anticipation) :
- **Reste statique / SEO / vitrine / landing** → HTML/CSS/JS vanilla (zéro build,
  déploie tel quel sur Vercel) ; **+ Tailwind** si beaucoup de style à produire vite.
- **App interactive riche, routing, SSR, SEO + dynamique** → Next.js (ou Vue/Svelte
  selon préférence) — n'introduire un framework QUE si l'évolution le justifie.
- **Besoin de comptes/DB/paiements** → prévoir back-end (fonctions serverless
  Vercel) + base (ex. Postgres/Supabase) ; le dire dès le choix de stack.
- Toujours préférer la solution **la plus simple qui couvre l'évolution prévue**
  (économie de tokens et de maintenance).

Laisser l'utilisateur trancher, puis scaffolder le squelette minimal de la stack
choisie, et aller à l'**étape 3**.

> Pour le design (palette, typo, style, structure de page) : enchaîner avec le
> skill **ui-ux-pro-max** (`--design-system`) une fois la stack choisie.

---

## Étape 3 — Générer le CLAUDE.md du projet (depuis le template)
- Lire `CLAUDE.template.md` (à la racine du kit) et le **copier en `CLAUDE.md`**
  à la racine du projet en remplaçant les placeholders avec les infos réelles
  collectées : `{{PROJECT_NAME}}`, `{{STACK}}`, `{{HOST}}`, `{{DEPLOY_URL}}`,
  `{{REPO_URL}}` (= `git remote get-url origin`, format `https://github.com/...`),
  branche, carte des fichiers, pièges.
- Ne garder que les sections pertinentes (ne pas inventer de contenu).

## Étape 4 — Écrire `.claude/kit.config`
```bash
mkdir -p .claude
cat > .claude/kit.config <<EOF
DEPLOY_URL=${DEPLOY_URL:-https://nomdurepo.vercel.app}
# DEPLOY_BRANCH=   # laisser vide => auto-détection
EOF
```
- Demander/confirmer l'URL Vercel de prod (sert au rappel du lien live).
- 🔤 **URL Vercel SANS TIRET** : nom de projet = nom du repo en minuscules, sans
  tiret ni séparateur (repo `PauseManger` → `https://pausemanger.vercel.app`).
  Ne pas reprendre un nom auto-suggéré par Vercel qui ajouterait des tirets.

## Étape 5 — Déploiement Vercel (selon complexité)
- 🆕 **1re mise en ligne = MANUELLE** : la toute première fois, créer le projet
  sur Vercel via *New Project* → import du repo GitHub (config auto-détectée).
  Ensuite seulement, chaque push sur la branche de prod redéploie automatiquement.
- **Projet statique simple** : rien à configurer (Vercel sert le dossier).
- **Projet avec build / variables d'env / dépendances** : prévenir qu'il faudra,
  côté Vercel/GitHub, régler **Build Command**, **Output Directory**, **Install
  Command** et les **Environment Variables**. Proposer un `vercel.json` adapté
  et lister les variables d'env à créer (sans jamais committer de secret).

## Étape 6 — Récap
Présenter en français : stack retenue, branche de prod, URL, fichiers clés,
ce qui reste à faire côté Vercel/GitHub. Terminer par le lien live si connu.

## Règles
- Réponses en **français**.
- **Auto-détection de la branche** de prod, jamais codée en dur.
- Identité Git : `loangm <loangm@users.noreply.github.com>`.
- Ne jamais committer de secret ; les variables sensibles → env Vercel.
- Pas de stack par défaut : on s'adapte au repo / au besoin exprimé.
