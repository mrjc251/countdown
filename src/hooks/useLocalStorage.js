import { useEffect, useState } from 'react';

// Small LocalStorage state helper. Storage errors (for example private mode)
// are ignored and the value is kept in memory only.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const fallback = typeof initialValue === 'function' ? initialValue() : initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage is not available; keep the in-memory value
    }
  }, [key, value]);

  return [value, setValue];
}
