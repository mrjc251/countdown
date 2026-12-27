import { useEffect, useMemo, useRef, useState } from 'react';
import { startSoundLoop } from '../utils/audio';
import { nowMs } from '../utils/networkTime';
import { splitDuration } from '../utils/time';

const PRESETS = [1, 5, 10, 15, 30, 60];

function clampNumber(value, max) {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) return 0;
  return Math.min(Math.max(n, 0), max);
}

function sanitizeInput(value) {
  return value.replace(/[^\d]/g, '').slice(0, 2);
}

export default function CountdownTimer() {
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('5');
  const [seconds, setSeconds] = useState('0');
  const [status, setStatus] = useState('idle'); // idle | running | paused | finished
  const [remaining, setRemaining] = useState(0);
  const [error, setError] = useState('');
  const endAtRef = useRef(0);

  const inputMs = useMemo(() => {
    const h = clampNumber(hours, 99);
    const m = clampNumber(minutes, 59);
    const s = clampNumber(seconds, 59);
    return (h * 3600 + m * 60 + s) * 1000;
  }, [hours, minutes, seconds]);

  // Countdown uses an end timestamp, so the display stays accurate in
  // background tabs and after the device wakes up.
  useEffect(() => {
    if (status !== 'running') return undefined;

    const update = () => {
      const left = Math.max(0, endAtRef.current - nowMs());
      setRemaining(left);
      if (left <= 0) setStatus('finished');
    };

    const onVisibility = () => {
      if (!document.hidden) update();
    };

    update();
    const timer = window.setInterval(update, 200);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [status]);

  // Play a repeating chime while the "time is up" state is active.
  useEffect(() => {
    if (status !== 'finished') return undefined;
    const stop = startSoundLoop('chime');
    return stop;
  }, [status]);

  const startWith = (ms) => {
    if (!Number.isFinite(ms) || ms <= 0) {
      setError('Enter a countdown time greater than zero.');
      return;
    }
    setError('');
    endAtRef.current = nowMs() + ms;
    setRemaining(ms);
    setStatus('running');
  };

  const handleStart = () => startWith(inputMs);

  const handleQuickStart = (totalMinutes) => {
    setHours('0');
    setMinutes(String(totalMinutes));
    setSeconds('0');
    startWith(totalMinutes * 60000);
  };

  const handlePause = () => {
    if (status !== 'running') return;
    setRemaining(Math.max(0, endAtRef.current - nowMs()));
    setStatus('paused');
  };

  const handleResume = () => {
    if (status !== 'paused') return;
    endAtRef.current = nowMs() + remaining;
    setStatus('running');
  };

  const handleReset = () => {
    endAtRef.current = 0;
    setRemaining(0);
    setError('');
    setStatus('idle');
  };

  const displayMs = status === 'idle' ? inputMs : remaining;
  const parts = splitDuration(displayMs);
  const isFinished = status === 'finished';
  const inputsDisabled = status === 'running' || status === 'paused';

  return (
    <div className="tool-grid">
      <section className="panel timer-panel" aria-labelledby="timer-display-title">
        <h2 id="timer-display-title">Countdown</h2>

        <div
          className={`timer-display${isFinished ? ' is-finished' : ''}`}
          role="timer"
          aria-label={`Time remaining: ${parts.hours} hours ${parts.minutes} minutes ${parts.seconds} seconds`}
        >
          <span className="timer-part">
            <span className="timer-number">{parts.hours}</span>
            <span className="timer-unit">hours</span>
          </span>
          <span className="timer-sep" aria-hidden="true">:</span>
          <span className="timer-part">
            <span className="timer-number">{parts.minutes}</span>
            <span className="timer-unit">min</span>
          </span>
          <span className="timer-sep" aria-hidden="true">:</span>
          <span className="timer-part">
            <span className="timer-number">{parts.seconds}</span>
            <span className="timer-unit">sec</span>
          </span>
        </div>

        <p className={`timer-status${isFinished ? ' is-finished' : ''}`} role="status">
          {isFinished
            ? "Time's up! Press “Stop sound” to end the alert."
            : status === 'running'
              ? 'Counting down…'
              : status === 'paused'
                ? 'Paused'
                : 'Choose a time and press Start.'}
        </p>

        <div className="timer-controls">
          {status === 'idle' && (
            <button type="button" className="btn primary" onClick={handleStart}>
              Start
            </button>
          )}
          {status === 'running' && (
            <button type="button" className="btn primary" onClick={handlePause}>
              Pause
            </button>
          )}
          {status === 'paused' && (
            <button type="button" className="btn primary" onClick={handleResume}>
              Resume
            </button>
          )}
          {isFinished && (
            <button type="button" className="btn danger" onClick={handleReset}>
              Stop sound
            </button>
          )}
          {status !== 'idle' && !isFinished && (
            <button type="button" className="btn ghost" onClick={handleReset}>
              Reset
            </button>
          )}
        </div>
      </section>

      <section className="panel" aria-labelledby="timer-setup-title">
        <h2 id="timer-setup-title">Set countdown time</h2>

        <div className="field-row three">
          <div className="field">
            <label htmlFor="timer-hours">Hours</label>
            <input
              id="timer-hours"
              type="number"
              inputMode="numeric"
              min="0"
              max="99"
              value={hours}
              disabled={inputsDisabled}
              onChange={(e) => setHours(sanitizeInput(e.target.value))}
              onBlur={(e) => setHours(String(clampNumber(e.target.value, 99)))}
            />
          </div>
          <div className="field">
            <label htmlFor="timer-minutes">Minutes</label>
            <input
              id="timer-minutes"
              type="number"
              inputMode="numeric"
              min="0"
              max="59"
              value={minutes}
              disabled={inputsDisabled}
              onChange={(e) => setMinutes(sanitizeInput(e.target.value))}
              onBlur={(e) => setMinutes(String(clampNumber(e.target.value, 59)))}
            />
          </div>
          <div className="field">
            <label htmlFor="timer-seconds">Seconds</label>
            <input
              id="timer-seconds"
              type="number"
              inputMode="numeric"
              min="0"
              max="59"
              value={seconds}
              disabled={inputsDisabled}
              onChange={(e) => setSeconds(sanitizeInput(e.target.value))}
              onBlur={(e) => setSeconds(String(clampNumber(e.target.value, 59)))}
            />
          </div>
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <p className="field-label quick-label">Quick start</p>
        <div className="preset-row">
          {PRESETS.map((mins) => (
            <button
              key={mins}
              type="button"
              className="btn ghost small"
              onClick={() => handleQuickStart(mins)}
            >
              {mins} min
            </button>
          ))}
        </div>
      </section>

      <p className="banner" role="note">
        <strong>Note:</strong> the countdown keeps accurate time in background tabs and
        after the device wakes up. The finish sound plays while this page stays open and
        after your first click or tap on the page.
      </p>
    </div>
  );
}
