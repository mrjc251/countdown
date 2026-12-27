// Internet time sync.
//
// Clockly reads the real time from public time services on the internet and
// keeps an offset between that time and the device clock. All timers then use
// nowMs(), so a wrong or drifted device clock does not change the shown time.

const REQUEST_TIMEOUT_MS = 6000;
const RESYNC_MS = 15 * 60 * 1000;
const RETRY_MS = 60 * 1000;

// Earliest and latest values we accept as a real Unix time in milliseconds.
const MIN_VALID_MS = Date.UTC(2020, 0, 1);
const MAX_VALID_MS = Date.UTC(2100, 0, 1);

const ENDPOINTS = [
  {
    name: 'utctime.app',
    url: 'https://utctime.app/api/now',
    read: (data) => Number(data.unix_ms ?? Date.parse(data.utc_iso)),
  },
  {
    name: 'analogueclock.com',
    url: 'https://analogueclock.com/api/v1/time',
    read: (data) => Number(data.unixMs ?? Date.parse(data.iso)),
  },
  {
    name: 'time.io',
    url: 'https://time.io/api/v1/now?tz=UTC',
    read: (data) => Number(data.unixMs ?? Date.parse(data.utcIso)),
  },
];

let offsetMs = 0;
let synced = false;
let inFlight = null;

export function isTimeSynced() {
  return synced;
}

export function getTimeOffsetMs() {
  return offsetMs;
}

// Current internet time in milliseconds. Falls back to the device clock
// (offset 0) until the first sync succeeds.
export function nowMs() {
  return Date.now() + offsetMs;
}

export function getSyncIntervalMs(ok) {
  return ok ? RESYNC_MS : RETRY_MS;
}

async function fetchEndpoint(endpoint, timeoutMs, signal) {
  const timer = window.setTimeout(() => controller_abort(signal), timeoutMs);
  try {
    const sentAt = Date.now();
    const response = await fetch(endpoint.url, {
      cache: 'no-store',
      signal,
      headers: { Accept: 'application/json' },
    });
    const receivedAt = Date.now();

    if (!response.ok) throw new Error(`Bad status ${response.status}`);

    const data = await response.json();
    const serverMs = endpoint.read(data);

    if (!Number.isFinite(serverMs) || serverMs < MIN_VALID_MS || serverMs > MAX_VALID_MS) {
      throw new Error('Invalid time value');
    }

    return {
      source: endpoint.name,
      serverMs,
      roundTripMs: Math.max(0, receivedAt - sentAt),
    };
  } finally {
    window.clearTimeout(timer);
  }
}

// Each endpoint gets its own AbortController, so a timeout of one request
// does not touch the others.
function controller_abort(controller) {
  try {
    controller.abort();
  } catch {
    // already aborted
  }
}

async function performSync() {
  const controllers = ENDPOINTS.map(() => new AbortController());
  const attempts = ENDPOINTS.map((endpoint, index) =>
    fetchEndpoint(endpoint, REQUEST_TIMEOUT_MS, controllers[index].signal).then((result) => ({
      ...result,
      index,
    }))
  );

  try {
    // Use the fastest service that answers with a valid time.
    const winner = await Promise.any(attempts);

    // Stop the other requests; their results are not needed.
    controllers.forEach((controller, index) => {
      if (index !== winner.index) controller_abort(controller);
    });

    // The server read its clock at about the middle of the request.
    const estimatedServerNow = winner.serverMs + winner.roundTripMs / 2;
    offsetMs = Math.round(estimatedServerNow - Date.now());
    synced = true;

    return { ok: true, source: winner.source, offsetMs };
  } catch {
    // No service answered with a valid time.
    return { ok: false, source: '', offsetMs };
  }
}

// Ask the time services for the real time. Returns { ok, source, offsetMs }.
export function syncNetworkTime() {
  if (inFlight) return inFlight;
  inFlight = performSync().finally(() => {
    inFlight = null;
  });
  return inFlight;
}
