import { useEffect, useState } from 'react';
import { nowMs } from '../utils/networkTime';

// Current date from the synced internet time, updated at each whole second.
// It reads the clock value on every tick, so the time stays accurate even when
// the tab was inactive, and it follows the latest sync offset automatically.
export function useNow() {
  const [now, setNow] = useState(() => new Date(nowMs()));

  useEffect(() => {
    let timer = null;

    const tick = () => {
      const currentMs = nowMs();
      setNow(new Date(currentMs));
      timer = window.setTimeout(tick, 1000 - (currentMs % 1000) + 5);
    };

    const onVisibility = () => {
      if (document.hidden) return;
      window.clearTimeout(timer);
      tick();
    };

    timer = window.setTimeout(tick, 1000 - (nowMs() % 1000) + 5);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return now;
}
