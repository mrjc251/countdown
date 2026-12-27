import { useMemo, useState } from 'react';
import { SOUND_OPTIONS } from '../utils/audio';
import { formatAlarmTime, formatWait, parseAlarmTime } from '../utils/time';
import { useAlarms } from '../context/Alarms';
import { usePrefs } from '../context/Prefs';

const DEFAULT_TIME = '07:00';

function soundName(id) {
  const found = SOUND_OPTIONS.find((s) => s.id === id);
  return found ? found.name : SOUND_OPTIONS[0].name;
}

export default function AlarmClock() {
  const {
    alarms,
    now,
    nextAlarm,
    notificationPermission,
    addAlarm,
    removeAlarm,
    toggleAlarm,
    requestNotifications,
    testSound,
  } = useAlarms();
  const { use24 } = usePrefs();

  const [time, setTime] = useState(DEFAULT_TIME);
  const [label, setLabel] = useState('');
  const [sound, setSound] = useState(SOUND_OPTIONS[0].id);
  const [daily, setDaily] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const sortedAlarms = useMemo(
    () => [...alarms].sort((a, b) => a.time.localeCompare(b.time)),
    [alarms]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!parseAlarmTime(time)) {
      setError('Enter a valid time, for example 07:30.');
      return;
    }
    addAlarm({ time, label, sound, daily });
    setError('');
    setLabel('');
    setNotice(`Alarm set for ${formatAlarmTime(time, use24)}.`);
    window.setTimeout(() => setNotice(''), 3000);
  };

  return (
    <div className="tool-grid">
      <section className="panel" aria-labelledby="alarm-form-title">
        <h2 id="alarm-form-title">Set an alarm</h2>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <div className="field">
              <label htmlFor="alarm-time">Alarm time</label>
              <input
                id="alarm-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                aria-describedby={error ? 'alarm-error' : undefined}
              />
            </div>
            <div className="field">
              <label htmlFor="alarm-label">Label (optional)</label>
              <input
                id="alarm-label"
                type="text"
                value={label}
                maxLength={40}
                placeholder="Wake up"
                onChange={(e) => setLabel(e.target.value)}
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="alarm-sound">Alarm sound</label>
              <select
                id="alarm-sound"
                value={sound}
                onChange={(e) => setSound(e.target.value)}
              >
                {SOUND_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field field-end">
              <span className="field-label">Sound check</span>
              <button
                type="button"
                className="btn ghost"
                onClick={() => testSound(sound)}
              >
                Test sound
              </button>
            </div>
          </div>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={daily}
              onChange={(e) => setDaily(e.target.checked)}
            />
            <span>Repeat every day</span>
          </label>

          {error && (
            <p id="alarm-error" className="form-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn primary">
            Add alarm
          </button>

          {notice && (
            <p className="form-note" role="status">
              {notice}
            </p>
          )}
        </form>
      </section>

      <section className="panel" aria-labelledby="alarm-list-title">
        <h2 id="alarm-list-title">Your alarms</h2>

        <p className="next-alarm">
          {nextAlarm ? (
            <>
              Next alarm:{' '}
              <strong>{formatAlarmTime(nextAlarm.alarm.time, use24)}</strong>{' '}
              <span className="muted">({formatWait(nextAlarm.at - now.getTime())})</span>
            </>
          ) : (
            'No alarms scheduled.'
          )}
        </p>

        {sortedAlarms.length === 0 ? (
          <p className="empty-state">
            You have no alarms yet. Pick a time above and select “Add alarm”.
          </p>
        ) : (
          <ul className="alarm-list">
            {sortedAlarms.map((alarm) => {
              const printed = formatAlarmTime(alarm.time, use24);
              return (
                <li
                  key={alarm.id}
                  className={`alarm-item${alarm.enabled ? '' : ' is-off'}`}
                >
                  <div className="alarm-main">
                    <span className="alarm-time">{printed}</span>
                    <span className="alarm-meta">
                      {alarm.label || 'Alarm'} · {alarm.daily ? 'Daily' : 'Once'} ·{' '}
                      {soundName(alarm.sound)}
                    </span>
                  </div>
                  <div className="alarm-actions">
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={alarm.enabled}
                        onChange={(e) => toggleAlarm(alarm.id, e.target.checked)}
                        aria-label={`Alarm at ${printed} ${alarm.enabled ? 'on' : 'off'}`}
                      />
                      <span className="switch-track" aria-hidden="true" />
                    </label>
                    <button
                      type="button"
                      className="btn ghost small danger"
                      onClick={() => removeAlarm(alarm.id)}
                      aria-label={`Delete alarm at ${printed}`}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {notificationPermission === 'default' && alarms.length > 0 && (
          <button
            type="button"
            className="btn ghost small notif-btn"
            onClick={requestNotifications}
          >
            Enable browser notifications for alarms
          </button>
        )}
        {notificationPermission === 'denied' && (
          <p className="muted small-text">
            Browser notifications are blocked. The alarm still rings on this page.
          </p>
        )}
      </section>

      <p className="banner" role="note">
        <strong>Important:</strong> alarms ring only while this website stays open in
        your browser. They cannot ring after you close the browser, when the device is
        shut down, or when the operating system suspends the browser. Keep the device
        awake and the tab open to hear your alarm.
      </p>
    </div>
  );
}
