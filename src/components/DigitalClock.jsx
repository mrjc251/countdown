import { useEffect, useRef, useState } from 'react';
import { useTime } from '../context/Time';
import { usePrefs } from '../context/Prefs';
import {
  formatFullDate,
  formatUtcOffset,
  getClockParts,
  getTimezoneName,
} from '../utils/time';

export default function DigitalClock() {
  const { now, status, source, resync } = useTime();
  const { use24, setUse24 } = usePrefs();
  const stageRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    const el = stageRef.current;
    if (el && typeof el.requestFullscreen === 'function') {
      el.requestFullscreen().catch(() => {});
    }
  };

  const { hours, minutes, seconds, period } = getClockParts(now, use24);
  const spoken = `${hours}:${minutes}:${seconds}${period ? ` ${period}` : ''}`;
  const offset = formatUtcOffset(now);
  const timezone = getTimezoneName(now);

  return (
    <section className="clock-stage" ref={stageRef} aria-label="Current local time">
      <h1 className="eyebrow-title">Online Clock</h1>

      <p className="clock-tz">
        {timezone} <span aria-hidden="true">·</span> {offset} <span aria-hidden="true">·</span>{' '}
        Local time
      </p>

      <div className="clock-time" role="timer" aria-label={`Current time: ${spoken}`}>
        <span className="clock-main">
          {hours}:{minutes}
        </span>
        <span className="clock-seconds">{seconds}</span>
        {period && <span className="clock-period">{period}</span>}
      </div>

      <p className="clock-date">{formatFullDate(now)}</p>

      <p className={`clock-source is-${status}`} role="status">
        <span className="status-dot" aria-hidden="true" />
        {status === 'synced' && (
          <span>
            Real time from the internet <span className="muted">({source})</span>
          </span>
        )}
        {status === 'syncing' && <span>Getting the real time from the internet…</span>}
        {status === 'local' && (
          <span>
            Internet time is not available now. The clock shows this device&apos;s time.
          </span>
        )}
      </p>

      <div className="clock-controls">
        <div className="segmented" role="group" aria-label="Time format">
          <button
            type="button"
            className={!use24 ? 'active' : ''}
            aria-pressed={!use24}
            onClick={() => setUse24(false)}
          >
            12-hour
          </button>
          <button
            type="button"
            className={use24 ? 'active' : ''}
            aria-pressed={use24}
            onClick={() => setUse24(true)}
          >
            24-hour
          </button>
        </div>

        <button
          type="button"
          className="btn ghost small"
          aria-pressed={isFullscreen}
          onClick={toggleFullscreen}
        >
          {isFullscreen ? 'Exit full screen' : 'Full screen'}
        </button>

        {status === 'local' && (
          <button type="button" className="btn ghost small" onClick={() => resync()}>
            Try again
          </button>
        )}
      </div>
    </section>
  );
}
