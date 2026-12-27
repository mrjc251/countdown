import { useEffect, useRef } from 'react';
import { useAlarms } from '../context/Alarms';
import { usePrefs } from '../context/Prefs';
import { formatAlarmTime } from '../utils/time';

// Full-screen alert shown while an alarm rings. It stays on top of every page.
export default function AlarmOverlay() {
  const { ringing, dismissAlarm, snoozeAlarm } = useAlarms();
  const { use24 } = usePrefs();
  const stopRef = useRef(null);

  useEffect(() => {
    if (!ringing) return undefined;
    if (stopRef.current) stopRef.current.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') dismissAlarm();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [ringing, dismissAlarm]);

  if (!ringing) return null;

  const { alarm } = ringing;

  return (
    <div className="ringing-overlay">
      <div
        className="ringing-card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="ringing-title"
        aria-describedby="ringing-desc"
      >
        <span className="ringing-icon" aria-hidden="true">
          ⏰
        </span>
        <h2 id="ringing-title">Alarm ringing</h2>
        <p className="ringing-time">{formatAlarmTime(alarm.time, use24)}</p>
        <p id="ringing-desc" className="ringing-label">
          {alarm.label || 'Your alarm is ringing.'}
        </p>
        <div className="ringing-actions">
          <button type="button" className="btn primary" onClick={snoozeAlarm}>
            Snooze 5 minutes
          </button>
          <button
            type="button"
            className="btn danger"
            ref={stopRef}
            onClick={dismissAlarm}
          >
            Stop alarm
          </button>
        </div>
      </div>
    </div>
  );
}
