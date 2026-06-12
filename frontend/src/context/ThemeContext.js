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
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme] || '#fff6f3');
  }, [theme]);

  const setTheme = (id) => setThemeState(id);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
