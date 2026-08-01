/**
 * Versioned localStorage.
 *
 * The legacy site kept all progress in plain JS objects, so a reload wiped it. That is the
 * single biggest reason it read as a quiz rather than a course: nothing accumulated.
 *
 * Six namespaced keys rather than one blob, because the hot write path (every answer)
 * touches only three of them. Writes are debounced and force-flushed when the page hides.
 */

const PREFIX = 'econ:';
const CURRENT = 1;
const FLUSH_MS = 400;

/** Namespaces and their empty shapes. */
const NAMESPACES = {
  profile: () => ({
    createdAt: null, lastSeenAt: null, theme: 'auto', examDate: null,
    reducedMotion: null, soundOn: false,
  }),
  skills:   () => ({}),
  items:    () => ({}),
  sessions: () => ({ active: null, recent: [] }),
  tests:    () => ({}),
  flags:    () => ({ correctionsAck: [], dismissedCards: [], openItemsResolved: [] }),
};

/** Index i migrates schema i -> i+1. Slot 0 is unused so the index reads naturally. */
const MIGRATIONS = [null];

let cache = null;
let dirty = new Set();
let flushTimer = null;
let ephemeral = false;   // set when localStorage is unavailable or full
const listeners = new Set();

/* ------------------------------------------------------------- internals -- */

function available() {
  try {
    const probe = `${PREFIX}__probe`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function readRaw(ns) {
  try {
    const raw = localStorage.getItem(PREFIX + ns);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function emptyState() {
  const state = {};
  for (const [ns, make] of Object.entries(NAMESPACES)) state[ns] = make();
  return state;
}

/* ------------------------------------------------------------------ boot -- */

/**
 * Load everything, running the migration ladder if needed.
 *
 * On a failed migration nothing is deleted: the pre-migration blob stays in `econ:backup`
 * and the schema version is left untouched so a fixed build can retry.
 */
export function init({ now = Date.now() } = {}) {
  if (!available()) {
    ephemeral = true;
    cache = emptyState();
    cache.profile.createdAt = now;
    return { ok: true, ephemeral: true };
  }

  const stored = localStorage.getItem(`${PREFIX}schema`);
  const anyKey = Object.keys(NAMESPACES).some((ns) => localStorage.getItem(PREFIX + ns) != null);
  let version = stored ? parseInt(stored, 10) : (anyKey ? 1 : CURRENT);

  cache = emptyState();
  for (const ns of Object.keys(NAMESPACES)) {
    const value = readRaw(ns);
    if (value != null) cache[ns] = value;
  }

  if (version < CURRENT) {
    try {
      localStorage.setItem(`${PREFIX}backup`, JSON.stringify({ v: version, at: now, data: cache }));
      while (version < CURRENT) {
        const step = MIGRATIONS[version];
        if (typeof step !== 'function') throw new Error(`no migration from schema ${version}`);
        cache = step(cache, { now });
        version++;
      }
      for (const ns of Object.keys(NAMESPACES)) dirty.add(ns);
      flushNow();
      localStorage.setItem(`${PREFIX}schema`, String(CURRENT));
    } catch (err) {
      const backup = readRaw('backup');
      if (backup?.data) cache = backup.data;
      return { ok: false, ephemeral: false, error: String(err?.message ?? err) };
    }
  } else if (!stored) {
    localStorage.setItem(`${PREFIX}schema`, String(CURRENT));
  }

  if (!cache.profile.createdAt) cache.profile.createdAt = now;
  cache.profile.lastSeenAt = now;
  dirty.add('profile');
  schedule();

  return { ok: true, ephemeral: false };
}

/* ------------------------------------------------------------ read/write -- */

export function get(ns) {
  if (!cache) throw new Error('store.init() must run before store.get()');
  return cache[ns];
}

/** Mutate a namespace in place; the return value of `fn` is ignored. */
export function update(ns, fn) {
  const value = get(ns);
  fn(value);
  dirty.add(ns);
  schedule();
  notify(ns);
  return value;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify(ns) {
  for (const fn of listeners) fn(ns);
}

function schedule() {
  if (ephemeral || flushTimer) return;
  flushTimer = setTimeout(() => { flushTimer = null; flushNow(); }, FLUSH_MS);
}

/**
 * Write dirty namespaces. On a quota error, shed the coldest data and retry once before
 * degrading to ephemeral — losing review history is much better than losing mastery.
 */
export function flushNow() {
  if (ephemeral || !cache) return;
  if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }

  const write = () => {
    for (const ns of dirty) localStorage.setItem(PREFIX + ns, JSON.stringify(cache[ns]));
    dirty.clear();
  };

  try {
    write();
  } catch {
    trimForQuota();
    try {
      write();
    } catch {
      ephemeral = true;
      notify('__ephemeral');
    }
  }
}

function trimForQuota() {
  const items = cache.items ?? {};
  const byRecency = Object.entries(items).sort((a, b) => (b[1].lastAt ?? 0) - (a[1].lastAt ?? 0));
  cache.items = Object.fromEntries(byRecency.slice(0, 200));
  if (cache.sessions?.recent) cache.sessions.recent = cache.sessions.recent.slice(0, 10);
  dirty.add('items').add('sessions');
}

export function isEphemeral() {
  return ephemeral;
}

/* ------------------------------------------------------- export / import -- */

export function exportAll() {
  return {
    format: 'econ-course-progress',
    schema: CURRENT,
    exportedAt: Date.now(),
    data: JSON.parse(JSON.stringify(cache)),
  };
}

/** Returns { ok, error } — never throws, so the UI can report a bad file cleanly. */
export function importAll(blob) {
  if (!blob || blob.format !== 'econ-course-progress') {
    return { ok: false, error: 'That file is not an exported progress file.' };
  }
  if (typeof blob.schema !== 'number' || blob.schema > CURRENT) {
    return { ok: false, error: 'That file was written by a newer version of the site.' };
  }
  const next = emptyState();
  for (const ns of Object.keys(NAMESPACES)) {
    if (blob.data?.[ns] != null) next[ns] = blob.data[ns];
  }
  cache = next;
  for (const ns of Object.keys(NAMESPACES)) dirty.add(ns);
  flushNow();
  notify('*');
  return { ok: true };
}

export function resetAll() {
  cache = emptyState();
  cache.profile.createdAt = Date.now();
  if (!ephemeral) {
    for (const ns of Object.keys(NAMESPACES)) localStorage.removeItem(PREFIX + ns);
    localStorage.removeItem(`${PREFIX}backup`);
  }
  for (const ns of Object.keys(NAMESPACES)) dirty.add(ns);
  flushNow();
  notify('*');
}

/* --------------------------------------------------------------- unload -- */

if (typeof document !== 'undefined') {
  // pagehide + visibilitychange rather than beforeunload: beforeunload is unreliable on
  // mobile Safari and blocks the back/forward cache.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushNow();
  });
  window.addEventListener('pagehide', flushNow);
}
