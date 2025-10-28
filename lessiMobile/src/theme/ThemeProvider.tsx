import React, {createContext, useContext, useMemo, useState} from 'react';
import {ThemeProvider as NavigationProvider} from '@react-navigation/native';
import {PaperProvider} from 'react-native-paper';
import {useColorScheme} from '@/hooks/useColorScheme';
import {AppTheme, createTheme} from './index';

type ThemeContextValue = {
  theme: AppTheme;
  setMode: (mode: 'light' | 'dark' | 'system') => void;
  mode: 'light' | 'dark' | 'system';
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within AppThemeProvider');
  return ctx;
}

export const AppThemeProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const system = useColorScheme();
  const [mode, setMode] = useState<'light' | 'dark' | 'system'>('system');

  const effectiveMode: 'light' | 'dark' = useMemo(() => {
    if (mode === 'system') return system ?? 'light';
    return mode;
  }, [mode, system]);

  const theme = useMemo(() => createTheme(effectiveMode), [effectiveMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({theme, setMode, mode}),
    [theme, setMode, mode],
  );

  return (
    <ThemeContext.Provider value={value}>
      <PaperProvider theme={theme.paper}>
        <NavigationProvider value={theme.nav}>{children}</NavigationProvider>
      </PaperProvider>
    </ThemeContext.Provider>
  );
};
