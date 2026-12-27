import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useNow } from '../hooks/useNow';
import { getSyncIntervalMs, isTimeSynced, syncNetworkTime } from '../utils/networkTime';

const TimeContext = createContext(null);

const VISIBILITY_RESYNC_MS = 5 * 60 * 1000;

export function TimeProvider({ children }) {
  // status: 'syncing' (first request running) | 'synced' (internet time) | 'local' (device clock)
  const [status, setStatus] = useState('syncing');
  const [source, setSource] = useState('');
  const [lastSyncAt, setLastSyncAt] = useState(null);

  const now = useNow();
  const timerRef = useRef(null);
  const lastSyncRef = useRef(null);

  const runSync = useCallback(async () => {
    window.clearTimeout(timerRef.current);

    const result = await syncNetworkTime();

    if (result.ok) {
      lastSyncRef.current = Date.now();
      setSource(result.source);
      setLastSyncAt(lastSyncRef.current);
      setStatus('synced');
    } else if (isTimeSynced()) {
      setStatus('synced');
    } else {
      setStatus('local');
    }

    timerRef.current = window.setTimeout(runSync, getSyncIntervalMs(result.ok));
    return result.ok;
  }, []);

  useEffect(() => {
    runSync();

    // Re-sync when the tab comes back after a long pause (for example after sleep).
    const onVisibility = () => {
      if (document.hidden) return;
      const last = lastSyncRef.current;
      if (!last || Date.now() - last > VISIBILITY_RESYNC_MS) runSync();
    };

    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearTimeout(timerRef.current);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [runSync]);

  const value = useMemo(
    () => ({ now, status, source, lastSyncAt, resync: runSync }),
    [now, status, source, lastSyncAt, runSync]
  );

  return <TimeContext.Provider value={value}>{children}</TimeContext.Provider>;
}

export function useTime() {
  const ctx = useContext(TimeContext);
  if (!ctx) throw new Error('useTime must be used inside TimeProvider');
  return ctx;
}
