import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useEffect } from 'react';

const PrefsContext = createContext(null);
const STORAGE_KEY = 'clockly.prefs';

export function PrefsProvider({ children }) {
  const [prefs, setPrefs] = useLocalStorage(STORAGE_KEY, { theme: 'dark', use24: true });

  const theme = prefs.theme === 'light' ? 'light' : 'dark';
  const use24 = prefs.use24 !== false;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.head.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fb' : '#0a0f1c');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setPrefs((p) => ({ ...p, theme: p.theme === 'light' ? 'dark' : 'light' }));
  }, [setPrefs]);

  const setUse24 = useCallback(
    (value) => {
      setPrefs((p) => ({ ...p, use24: Boolean(value) }));
    },
    [setPrefs]
  );

  const value = useMemo(
    () => ({ theme, use24, toggleTheme, setUse24 }),
    [theme, use24, toggleTheme, setUse24]
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error('usePrefs must be used inside PrefsProvider');
  return ctx;
}
