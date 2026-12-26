import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ThemeProvider as StyledThemeProvider,
  useTheme as useThemeStyled,
} from 'styled-components';
import { darkTheme, lightTheme, Theme, ThemeMode } from './theme';

const STORAGE_KEY = 'bd-portfolio-theme';

interface ThemeModeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue>({
  mode: 'light',
  isDark: false,
  toggleTheme: () => {},
});

export function useTheme(): Theme {
  return useThemeStyled() as Theme;
}

export function useThemeMode(): ThemeModeContextValue {
  return useContext(ThemeModeContext);
}

interface ThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (saved === 'light' || saved === 'dark') {
      setMode(saved);
      return;
    }

    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      setMode('dark');
    }
  }, []);

  const toggleTheme = () => {
    setMode((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  const currentTheme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeModeContext.Provider value={{ mode, isDark: mode === 'dark', toggleTheme }}>
      <StyledThemeProvider theme={currentTheme}>
        {children}
      </StyledThemeProvider>
    </ThemeModeContext.Provider>
  );
}
