import React, { createContext, useState, useContext, useEffect } from 'react';

// 4 ambiances visuelles sélectionnables en live.
export const THEMES = [
  { id: 'gourmand', label: 'Gourmand chaleureux', emoji: '🍅', color: '#ff5436' },
  { id: 'epure', label: 'Premium épuré', emoji: '⬜', color: '#00a884' },
  { id: 'vibrant', label: 'Vibrant ludique', emoji: '🌈', color: '#8b5cf6' },
  { id: 'sombre', label: 'Sombre élégant', emoji: '🌙', color: '#ff6b4a' },
];

const THEME_COLORS = {
  gourmand: '#fff7f0',
  epure: '#ffffff',
  vibrant: '#fdf4ff',
  sombre: '#0f1115',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => localStorage.getItem('pausemanger-theme') || 'gourmand');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pausemanger-theme', theme);
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme] || '#fff7f0');
  }, [theme]);

  const setTheme = (id) => setThemeState(id);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
