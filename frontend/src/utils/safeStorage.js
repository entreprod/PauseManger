// Accès localStorage tolérant aux pannes.
// Sur iOS Safari avec « Bloquer tous les cookies », en navigation privée, ou
// quand le quota est plein, le moindre accès à localStorage lève une exception.
// Ces wrappers ne lèvent JAMAIS : l'app continue de fonctionner (sans persistance).
const safeStorage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* stockage indisponible — on ignore */
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      /* stockage indisponible — on ignore */
    }
  },
  keys() {
    try {
      return Object.keys(localStorage);
    } catch (e) {
      return [];
    }
  },
};

export default safeStorage;
