import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTime } from './Time';
import { nowMs } from '../utils/networkTime';
import {
  formatAlarmTime,
  lastOccurrence,
  nextOccurrence,
  parseAlarmTime,
} from '../utils/time';
import {
  SOUND_OPTIONS,
  getAudioContext,
  playSoundOnce,
  startSoundLoop,
} from '../utils/audio';

const AlarmsContext = createContext(null);
const STORAGE_KEY = 'clockly.alarms';
const SNOOZE_MS = 5 * 60 * 1000;
const SOUND_IDS = SOUND_OPTIONS.map((s) => s.id);

function makeId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `a-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// True when the alarm time was reached between the last check and now.
function isDue(alarmTime, lastMs, nowMs) {
  const occurrence = lastOccurrence(alarmTime, new Date(nowMs));
  return occurrence !== null && occurrence > lastMs && occurrence <= nowMs;
}

export function AlarmsProvider({ children }) {
  const [storedAlarms, setStoredAlarms] = useLocalStorage(STORAGE_KEY, []);
  const alarms = useMemo(
    () =>
      Array.isArray(storedAlarms)
        ? storedAlarms.filter((a) => a && typeof a.id === 'string' && parseAlarmTime(a.time))
        : [],
    [storedAlarms]
  );

  const [ringing, setRinging] = useState(null);
  const [notificationPermission, setNotificationPermission] = useState(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  const { now } = useTime();
  const lastCheckRef = useRef(nowMs());
  const snoozesRef = useRef([]);
  const alarmsRef = useRef(alarms);
  alarmsRef.current = alarms;
  const ringingRef = useRef(ringing);
  ringingRef.current = ringing;

  // Alarm engine: checks the system clock, not a counter of timer ticks.
  useEffect(() => {
    const nowMs = now.getTime();
    const lastMs = lastCheckRef.current;

    if (nowMs <= lastMs) return;
    lastCheckRef.current = nowMs;

    if (!ringingRef.current) {
      const due = alarmsRef.current.filter((a) => a.enabled && isDue(a.time, lastMs, nowMs));
      if (due.length > 0) {
        const firedIds = new Set(due.map((a) => a.id));
        setStoredAlarms((prev) =>
          Array.isArray(prev)
            ? prev.map((a) =>
                firedIds.has(a.id) && !a.daily ? { ...a, enabled: false } : a
              )
            : prev
        );
        setRinging({ alarm: due[0], at: nowMs });
      }
    }

    const dueSnoozes = snoozesRef.current.filter((s) => s.at <= nowMs);
    if (dueSnoozes.length > 0) {
      snoozesRef.current = snoozesRef.current.filter((s) => s.at > nowMs);
      if (!ringingRef.current) {
        setRinging({ alarm: dueSnoozes[0].alarm, at: nowMs });
      }
    }
  }, [now, setStoredAlarms]);

  // Sound and browser notification while an alarm rings.
  useEffect(() => {
    if (!ringing) return undefined;

    const stopSound = startSoundLoop(ringing.alarm.sound || 'beep');
    let notification = null;

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        notification = new Notification(
          `Alarm for ${formatAlarmTime(ringing.alarm.time, true)}`,
          {
            body: ringing.alarm.label || 'Your alarm is ringing.',
            tag: 'clockly-alarm',
          }
        );
      } catch {
        notification = null;
      }
    }

    return () => {
      stopSound();
      if (notification) {
        try {
          notification.close();
        } catch {
          // notification already closed
        }
      }
    };
  }, [ringing]);

  const addAlarm = useCallback(
    ({ time, label = '', sound = 'beep', daily = true }) => {
      if (!parseAlarmTime(time)) return null;
      const alarm = {
        id: makeId(),
        time,
        label: String(label).trim().slice(0, 40),
        sound: SOUND_IDS.includes(sound) ? sound : 'beep',
        daily: Boolean(daily),
        enabled: true,
      };
      setStoredAlarms((prev) => [...(Array.isArray(prev) ? prev : []), alarm]);
      return alarm.id;
    },
    [setStoredAlarms]
  );

  const removeAlarm = useCallback(
    (id) => {
      snoozesRef.current = snoozesRef.current.filter((s) => s.alarm.id !== id);
      setStoredAlarms((prev) =>
        Array.isArray(prev) ? prev.filter((a) => a.id !== id) : []
      );
    },
    [setStoredAlarms]
  );

  const toggleAlarm = useCallback(
    (id, enabled) => {
      setStoredAlarms((prev) =>
        Array.isArray(prev)
          ? prev.map((a) => (a.id === id ? { ...a, enabled: Boolean(enabled) } : a))
          : prev
      );
    },
    [setStoredAlarms]
  );

  const dismissAlarm = useCallback(() => {
    const current = ringingRef.current;
    if (current) {
      snoozesRef.current = snoozesRef.current.filter(
        (s) => s.alarm.id !== current.alarm.id
      );
    }
    setRinging(null);
  }, []);

  const snoozeAlarm = useCallback(() => {
    const current = ringingRef.current;
    if (!current) return;
    snoozesRef.current = [
      ...snoozesRef.current.filter((s) => s.alarm.id !== current.alarm.id),
      { at: nowMs() + SNOOZE_MS, alarm: current.alarm },
    ];
    setRinging(null);
  }, []);

  const requestNotifications = useCallback(() => {
    if (typeof Notification === 'undefined') {
      setNotificationPermission('unsupported');
      return;
    }
    Notification.requestPermission()
      .then((permission) => setNotificationPermission(permission))
      .catch(() => {});
  }, []);

  const testSound = useCallback((soundId) => {
    getAudioContext();
    playSoundOnce(soundId);
  }, []);

  const nextAlarm = useMemo(() => {
    let best = null;
    for (const alarm of alarms) {
      if (!alarm.enabled) continue;
      const at = nextOccurrence(alarm.time, now);
      if (at !== null && (best === null || at < best.at)) {
        best = { alarm, at };
      }
    }
    return best;
  }, [alarms, now]);

  const value = useMemo(
    () => ({
      alarms,
      now,
      ringing,
      nextAlarm,
      notificationPermission,
      addAlarm,
      removeAlarm,
      toggleAlarm,
      dismissAlarm,
      snoozeAlarm,
      requestNotifications,
      testSound,
    }),
    [
      alarms,
      now,
      ringing,
      nextAlarm,
      notificationPermission,
      addAlarm,
      removeAlarm,
      toggleAlarm,
      dismissAlarm,
      snoozeAlarm,
      requestNotifications,
      testSound,
    ]
  );

  return <AlarmsContext.Provider value={value}>{children}</AlarmsContext.Provider>;
}

export function useAlarms() {
  const ctx = useContext(AlarmsContext);
  if (!ctx) throw new Error('useAlarms must be used inside AlarmsProvider');
  return ctx;
}
