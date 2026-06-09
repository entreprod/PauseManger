import React, { createContext, useState, useContext, useEffect } from 'react';

// 8 palettes ORANGE à tester en live. La goutte de la navbar sert de testeur.
export const THEMES = [
  { id: 'mandarine',  label: 'Mandarine',  emoji: '🍊', color: '#f97316' },
  { id: 'tangerine',  label: 'Tangerine',  emoji: '🔆', color: '#ff6a00' },
  { id: 'corail',     label: 'Corail',     emoji: '🪸', color: '#fb6f52' },
  { id: 'abricot',    label: 'Abricot',    emoji: '🍑', color: '#ef8354' },
  { id: 'ambre',      label: 'Ambre / miel', emoji: '🍯', color: '#e8920c' },
  { id: 'citrouille', label: 'Citrouille', emoji: '🎃', color: '#ea580c' },
  { id: 'terracotta', label: 'Terracotta', emoji: '🧱', color: '#c75b39' },
  { id: 'rouille',    label: 'Rouille',    emoji: '🍂', color: '#b05a2c' },
];

const THEME_COLORS = {
  mandarine: '#fff8f1', tangerine: '#fff7ee', corail: '#fff6f3', abricot: '#fff7f2',
  ambre: '#fff9ee', citrouille: '#fff5ee', terracotta: '#fbf5f1', rouille: '#faf4ee',
  sombre: '#14110d',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const VALID = Object.keys(THEME_COLORS);
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('pausemanger-theme');
    return saved && VALID.includes(saved) ? saved : 'mandarine';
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
