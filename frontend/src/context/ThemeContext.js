import React, { createContext, useState, useContext, useEffect } from 'react';
import safeStorage from '../utils/safeStorage';

// Thème unique : Corail (clair) + Sombre. Le toggle lune/soleil bascule entre les deux.
const THEME_COLORS = { corail: '#fff6f3', sombre: '#14110d' };

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() =>
    safeStorage.get('pausemanger-theme') === 'sombre' ? 'sombre' : 'corail'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    safeStorage.set('pausemanger-theme', theme);
    // Couleur de la barre Safari (theme-color). On REMPLACE la balise <meta> au lieu
    // d'éditer son attribut `content` : iOS Safari ne repeint pas toujours la barre
    // sur une simple modification, mais recréer le nœud force la prise en compte.
    const color = THEME_COLORS[theme] || '#fff6f3';
    const old = document.getElementById('theme-color-meta');
    if (old) old.remove();
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    meta.setAttribute('id', 'theme-color-meta');
    meta.setAttribute('content', color);
    document.head.appendChild(meta);
  }, [theme]);

  const setTheme = (id) => setThemeState(id);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
