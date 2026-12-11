'use client';

import { useEffect, useRef } from 'react';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';

const THEME_STORAGE_KEY = 'capluk-theme';
const DEFAULT_DARK_THEME = 'cinematic';

function DefaultDarkThemeEnforcer() {
  const { setTheme } = useTheme();
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      setTheme(DEFAULT_DARK_THEME);

      try {
        window.localStorage.removeItem('theme');
        window.localStorage.setItem(THEME_STORAGE_KEY, DEFAULT_DARK_THEME);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }

    const resetForNextVisit = () => {
      try {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    };

    window.addEventListener('pagehide', resetForNextVisit);
    return () => window.removeEventListener('pagehide', resetForNextVisit);
  }, [setTheme]);

  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme={DEFAULT_DARK_THEME}
      enableSystem={false}
      storageKey={THEME_STORAGE_KEY}
      themes={['dark', 'cinematic']}
      disableTransitionOnChange={false}
    >
      <DefaultDarkThemeEnforcer />
      {children}
    </NextThemesProvider>
  );
}
