import React, { createContext, useState, useContext, useEffect } from 'react';

// 8 palettes candidates à tester en live (douces, hors marché livraison).
// La goutte de la navbar sert de testeur temporaire.
export const THEMES = [
  { id: 'lavande',    label: 'Lavande',     emoji: '🪻', color: '#6f5cc4' },
  { id: 'glycine',    label: 'Glycine',     emoji: '💜', color: '#7d63b8' },
  { id: 'mauve',      label: 'Mauve',       emoji: '🔮', color: '#8a5fa3' },
  { id: 'prune',      label: 'Prune',       emoji: '🍇', color: '#8a4f7d' },
  { id: 'aubergine',  label: 'Aubergine',   emoji: '🍆', color: '#6d4b73' },
  { id: 'periwinkle', label: 'Periwinkle',  emoji: '🌌', color: '#5f6cc0' },
  { id: 'indigo',     label: 'Indigo doux', emoji: '🫐', color: '#5d5bb0' },
  { id: 'rose',       label: 'Vieux rose',  emoji: '🌸', color: '#a85a78' },
];

const THEME_COLORS = {
  lavande: '#f6f4fd', glycine: '#f7f5fc', mauve: '#f9f5fb', prune: '#faf5f9',
  aubergine: '#f8f5f9', periwinkle: '#f5f6fd', indigo: '#f6f6fc', rose: '#fdf5f8',
  sombre: '#0f1115',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const VALID = Object.keys(THEME_COLORS);
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('pausemanger-theme');
    return saved && VALID.includes(saved) ? saved : 'lavande';
  });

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
