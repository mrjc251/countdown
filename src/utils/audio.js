// Alarm and timer sounds made with the Web Audio API. No audio files are needed.

export const SOUND_OPTIONS = [
  { id: 'beep', name: 'Classic Beep' },
  { id: 'chime', name: 'Soft Chime' },
  { id: 'pulse', name: 'Digital Pulse' },
];

// Each note is [frequency in Hz, start offset in seconds, length in seconds, wave type].
const PATTERNS = {
  beep: [
    [880, 0, 0.12, 'square'],
    [880, 0.2, 0.12, 'square'],
    [880, 0.4, 0.12, 'square'],
  ],
  chime: [
    [659.25, 0, 0.5, 'sine'],
    [783.99, 0.16, 0.5, 'sine'],
    [1046.5, 0.32, 0.9, 'sine'],
  ],
  pulse: [
    [660, 0, 0.1, 'triangle'],
    [990, 0.13, 0.1, 'triangle'],
    [660, 0.26, 0.1, 'triangle'],
    [990, 0.39, 0.1, 'triangle'],
  ],
};

const LOOP_GAP = 1.6; // seconds between repeated sounds
const VOLUME = 0.32;

let audioCtx = null;

// Create or resume the shared AudioContext. Call it after a user gesture.
export function getAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function schedulePattern(ctx, destination, soundId, startAt) {
  const pattern = PATTERNS[soundId] || PATTERNS.beep;
  pattern.forEach(([freq, offset, length, type]) => {
    const t0 = startAt + offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(1, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    osc.connect(gain);
    gain.connect(destination);
    osc.start(t0);
    osc.stop(t0 + length + 0.05);
  });
}

// Play one sound once. Returns true when playback started.
export function playSoundOnce(soundId) {
  const ctx = getAudioContext();
  if (!ctx) return false;
  const master = ctx.createGain();
  master.gain.value = VOLUME;
  master.connect(ctx.destination);
  schedulePattern(ctx, master, soundId, ctx.currentTime + 0.03);
  window.setTimeout(() => {
    try {
      master.disconnect();
    } catch {
      // already disconnected
    }
  }, 3000);
  return true;
}

// Play a sound again and again until the returned stop function is called.
export function startSoundLoop(soundId) {
  const ctx = getAudioContext();
  if (!ctx) return () => {};

  const master = ctx.createGain();
  master.gain.value = VOLUME;
  master.connect(ctx.destination);

  const burst = () => {
    if (ctx.state === 'running') {
      schedulePattern(ctx, master, soundId, ctx.currentTime + 0.03);
    }
  };

  burst();
  const timer = window.setInterval(burst, LOOP_GAP * 1000);

  return () => {
    window.clearInterval(timer);
    try {
      master.disconnect();
    } catch {
      // already disconnected
    }
  };
}
