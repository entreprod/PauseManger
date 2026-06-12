# TODO — pour le prochain dev

## 📸 Photos des plats (nécessite un accès réseau à `unsplash.com`)

Ces corrections demandent de **nouvelles URLs Unsplash vérifiées** : impossible de les
câbler sans accès réseau (on ne devine pas des IDs au hasard, ça casserait l'affichage).
Fichier concerné : `backend/data/restaurants.js`.

- [ ] **Naan au Fromage** (Maison Curry) — utilise pour l'instant une photo de curry
      « générique » (provisoire, pour éviter qu'un plat **grec** s'affiche). À remplacer
      par une vraie photo de **naan au fromage**.
- [ ] **Kebab King** — la photo du kebab est partagée avec le **gyros grec** (même
      famille de plat, tolérable mais améliorable). Donner une photo de
      **döner kebab turc** distincte.
- [ ] **1ᵉʳˢ plats Sushi / Pizza / Burger / Thai** — leur 1ʳᵉ entrée clone la photo de
      couverture du restaurant. Purement **cosmétique** : leur donner une photo propre
      et distincte.

### Méthode
1. Vérifier chaque URL Unsplash **avant** de la committer (qu'elle charge en `200`).
2. Tester le rendu en mode **clair ET sombre**.
3. Garder les paramètres d'URL existants : `?auto=format&fit=crop&w=400&q=80`.

---
*Corrigé précédemment : la photo du Naan ne montre plus un plat grec (fix provisoire).*
