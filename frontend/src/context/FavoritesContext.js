import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import safeStorage from '../utils/safeStorage';

const FavoritesContext = createContext();
const keyFor = (email) => `pausemanger-favorites:${email}`;

export const FavoritesProvider = ({ children }) => {
  const { user, openLogin } = useAuth();
  const { showToast } = useToast();
  // Favoris liés au compte : chaque utilisateur a les siens. Vide si déconnecté.
  // Initialisé depuis le compte déjà connecté au montage (l'auth est restaurée
  // de façon synchrone), pour éviter d'écraser le stockage au premier rendu.
  const [favorites, setFavorites] = useState(() => {
    if (!user) return [];
    try {
      const saved = safeStorage.get(keyFor(user.email));
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Charge les favoris du compte courant à chaque changement d'utilisateur.
  useEffect(() => {
    if (!user) { setFavorites([]); return; }
    try {
      const saved = safeStorage.get(keyFor(user.email));
      setFavorites(saved ? JSON.parse(saved) : []);
    } catch {
      setFavorites([]);
    }
  }, [user]);

  // Persiste les favoris du compte courant.
  useEffect(() => {
    if (!user) return;
    safeStorage.set(keyFor(user.email), JSON.stringify(favorites));
  }, [favorites, user]);

  const toggleFavorite = useCallback((id) => {
    if (!user) {
      showToast('Connecte-toi pour ajouter des favoris', '🔒');
      openLogin();
      return;
    }
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, [user, openLogin, showToast]);

  const isFavorite = (id) => favorites.includes(id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
