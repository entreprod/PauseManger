---
name: deploy
description: Déployer en live les modifications de code (commit puis push direct sur la branche de production détectée — parfois main, parfois master — sans Pull Request). Vercel redéploie automatiquement. À déclencher quand l'utilisateur dit "déploie", "mets en ligne", "pousse", "/deploy", ou après une modif à montrer en live. (Le hook Stop auto-sync fait déjà ce travail en filet de sécurité ; ce skill est le déclenchement manuel propre.)
---

# Skill : /deploy — Mettre le projet en live

Envoyer les modifications sur la prod en une fois. L'hébergeur (**Vercel** par
défaut) redéploie automatiquement à chaque push sur la **branche par défaut du
repo**. Réponds en **français**.

> ⚠️ Le nom de la branche de prod n'est PAS fixe : **parfois `main`, parfois
> `master`**. Toujours la **détecter**, jamais la coder en dur.

## Étapes
1. **Identité Git** (idempotent) :
   ```bash
   git config user.name  "loangm"
   git config user.email "loangm@users.noreply.github.com"
   ```
2. **Y a-t-il quelque chose à déployer ?** `git status` ; si rien, le dire et s'arrêter.
3. **Détecter la branche de prod** :
   ```bash
   BRANCH=$(git remote show origin | sed -n '/HEAD branch/s/.*: //p')
   echo "Branche de déploiement : $BRANCH"
   ```
4. **Garde-fou build** (si la stack a un build, ex. `package.json` avec script `build`) :
   - `npm run build` pour attraper les erreurs AVANT de casser la prod.
   - Si le build échoue : NE PAS pousser, montrer l'erreur, proposer de corriger.
5. **Commit propre** — `git add -A` puis
   `git commit -m "<message clair en français, format type(scope): description>"`.
6. **Push direct sur la branche de prod** — `git push origin "HEAD:$BRANCH"`.
   - Échec réseau : réessayer (backoff 2s/4s/8s/16s).
   - Rejet non-fast-forward : `git fetch` → `git rebase origin/$BRANCH` → repousser.
   - ⚠️ Jamais de `--force`. Jamais de Pull Request (sauf demande explicite).
7. **Confirmer** — push passé, Vercel redéploie (~1-2 min). **Terminer la réponse
   par les deux liens, propres et SANS aucun texte autour** (pas de « Voir en
   live »), GitHub AU-DESSUS du live (ordre imposé par loangm) : le **lien du
   repo** (`git remote get-url origin`) puis, **juste en dessous**, le **lien
   live** (`DEPLOY_URL` de `.claude/kit.config`). ⚠️ Les **deux liens concernent
   LE MÊME projet** — même nom dans les deux URL. 🔤 L'URL Vercel ne prend **pas
   de tiret** : projet = nom du repo en minuscules sans tiret (repo `PauseManger`
   → `https://pausemanger.vercel.app`) :
   ```
   🔗 https://github.com/loangm/PauseManger
   📱 https://pausemanger.vercel.app
   ```

## Règles
- Toujours la **branche détectée** (jamais codée en dur), jamais de PR.
- Messages de commit en **français**, format `type(scope): description`.
- Ne jamais committer de secret.
