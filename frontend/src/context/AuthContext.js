import React, { createContext, useContext, useState, useCallback } from 'react';
import safeStorage from '../utils/safeStorage';

const AuthContext = createContext();
const STORAGE_KEY = 'pausemanger-auth';

// Lit la session stockée et vérifie l'expiration du JWT (champ exp, en secondes).
function loadStored() {
  try {
    const raw = safeStorage.get(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const payload = JSON.parse(atob(data.token.split('.')[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      safeStorage.remove(STORAGE_KEY);
      return null;
    }
    return data;
  } catch {
    safeStorage.remove(STORAGE_KEY);
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(loadStored); // { token, user } | null
  const [loginOpen, setLoginOpen] = useState(false);

  const login = useCallback(async (email, password) => {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return { ok: false, error: data.message || 'Connexion impossible' };
      const next = { token: data.token, user: data.user };
      safeStorage.set(STORAGE_KEY, JSON.stringify(next));
      setAuth(next);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Serveur injoignable' };
    }
  }, []);

  const logout = useCallback(() => {
    safeStorage.remove(STORAGE_KEY);
    setAuth(null);
  }, []);

  const openLogin = useCallback(() => setLoginOpen(true), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);

  const value = {
    user: auth?.user || null,
    token: auth?.token || null,
    isAuthenticated: !!auth,
    login,
    logout,
    loginOpen,
    openLogin,
    closeLogin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
