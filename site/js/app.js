/**
 * Boot, routing, and the progress store.
 *
 * Hash routing rather than the History API: the site must also run from a file:// URL as a
 * single offline page, where pushState throws, and GitHub Pages has no rewrite config.
 *
 * Routes:
 *   #/                       course home
 *   #/u/<unit>               unit page
 *   #/l/<unit>/<lesson>      lesson article
 *   #/p/<unit>/<lesson>      practice a lesson's skills
 *   #/s/<skill>              practice one skill
 *   #/test/<unit>            unit test
 *   #/progress               dashboard
 */

// Plain named imports, no aliases and no namespace import. The offline bundler
// concatenates every module into one scope and strips the import statements, so a binding
// that only exists because of an import clause — `* as store`, or `init as storeInit` —
// has nothing to refer to afterwards. Rebuilding the namespace by hand works in both builds.
import {
  init, get, update, subscribe, flushNow, exportAll, importAll, resetAll, isEphemeral,
} from './lib/store.js';

const store = {
  init, get, update, subscribe, flushNow, exportAll, importAll, resetAll, isEphemeral,
};
import { applyAnswer, deriveState, newSkillRecord, STATE } from './core/mastery.js';
import { UNITS, SKILLS, UNIT_BY_ID, LESSON_BY_ID, SKILLS_FOR_UNIT } from '../content/course.js';

/* --------------------------------------------------------------- content -- */

const itemCache = new Map();
const lessonCache = new Map();

export async function loadItems(unitId) {
  if (!itemCache.has(unitId)) {
    const res = await fetch(`content/items/${unitId}.json`);
    if (!res.ok) throw new Error(`could not load items for ${unitId}`);
    const data = await res.json();
    itemCache.set(unitId, data.items);
  }
  return itemCache.get(unitId);
}

export async function loadLessons(unitId) {
  if (!lessonCache.has(unitId)) {
    try {
      const mod = await import(`../content/lessons/${unitId}.js`);
      lessonCache.set(unitId, mod.LESSONS ?? {});
    } catch {
      lessonCache.set(unitId, {});
    }
  }
  return lessonCache.get(unitId);
}

export async function itemsForSkills(unitId, skillIds) {
  const items = await loadItems(unitId);
  const want = new Set(skillIds);
  return items.filter((i) => want.has(i.skill));
}

/* --------------------------------------------------------------- progress -- */

export const progress = {
  skill(id) {
    const skills = store.get('skills');
    return skills[id] ?? newSkillRecord();
  },

  state(id) {
    return deriveState(this.skill(id));
  },

  /** Record one answer and return what changed, for the UI to celebrate or not. */
  record(event) {
    const now = Date.now();
    let outcome = null;
    store.update('skills', (skills) => {
      const before = skills[event.item.skill] ?? newSkillRecord();
      outcome = applyAnswer(before, {
        correct: event.correct,
        tier: event.tier,
        hints: event.hints,
        solutionShown: event.solutionShown,
        attemptIndex: event.attemptIndex,
        context: event.context ?? 'practice',
        seenRecently: this.seenRecently(event.item.id, now),
        now,
      });
      skills[event.item.skill] = outcome.rec;
    });
    store.update('items', (items) => {
      const rec = items[event.item.id] ?? { seen: 0, lastAt: 0, lastOk: 0, hints: 0 };
      rec.seen++;
      rec.lastAt = now;
      rec.lastOk = event.correct ? 1 : 0;
      rec.hints += event.hints;
      items[event.item.id] = rec;
    });
    return outcome;
  },

  seenRecently(itemId, now) {
    const rec = store.get('items')[itemId];
    return !!rec && now - rec.lastAt < 7 * 86400000;
  },

  unit(unitId) {
    const ids = SKILLS_FOR_UNIT(unitId);
    const counts = [0, 0, 0, 0, 0];
    let points = 0;
    for (const id of ids) {
      const rec = this.skill(id);
      counts[deriveState(rec)]++;
      points += rec.p;
    }
    return {
      skills: ids.length,
      counts,
      started: ids.length - counts[0],
      proficientOrBetter: counts[3] + counts[4],
      mastered: counts[4],
      percent: ids.length ? Math.round(points / ids.length) : 0,
    };
  },

  course() {
    const all = UNITS.flatMap((u) => SKILLS_FOR_UNIT(u.id));
    const counts = [0, 0, 0, 0, 0];
    let points = 0;
    for (const id of all) {
      const rec = this.skill(id);
      counts[deriveState(rec)]++;
      points += rec.p;
    }
    return {
      skills: all.length,
      counts,
      percent: all.length ? Math.round(points / all.length) : 0,
      mastered: counts[4],
    };
  },

  /**
   * What to do next. Prefers the weakest started skill in the earliest unit that has been
   * touched; falls back to the first lesson of the first unit.
   */
  upNext() {
    for (const unit of UNITS) {
      for (const lesson of unit.lessons) {
        for (const skill of lesson.skills) {
          const rec = this.skill(skill);
          if (deriveState(rec) < STATE.PROFICIENT) {
            return { unit, lesson, skill, started: rec.att > 0 };
          }
        }
      }
    }
    return null;
  },
};

/* ---------------------------------------------------------------- routing -- */

const routes = [];

export function route(pattern, handler) {
  const keys = [];
  const rx = new RegExp(`^${pattern.replace(/:([a-z]+)/gi, (_, k) => { keys.push(k); return '([^/]+)'; })}$`);
  routes.push({ rx, keys, handler });
}

export function navigate(path) {
  if (location.hash.slice(1) === path) resolveRoute();
  else location.hash = path;
}

let currentCleanup = null;

export async function resolveRoute() {
  const path = location.hash.slice(1) || '/';
  for (const { rx, keys, handler } of routes) {
    const match = rx.exec(path);
    if (!match) continue;

    const params = Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(match[i + 1])]));
    if (typeof currentCleanup === 'function') currentCleanup();
    currentCleanup = null;

    const outlet = document.getElementById('view');
    outlet.setAttribute('aria-busy', 'true');
    try {
      currentCleanup = await handler(params, outlet);
    } catch (err) {
      console.error(err);
      outlet.replaceChildren();
      outlet.append(errorView(err));
    }
    outlet.removeAttribute('aria-busy');
    outlet.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    highlightNav(path);
    return;
  }
  navigate('/');
}

function errorView(err) {
  const p = document.createElement('div');
  p.className = 'card';
  p.innerHTML = '';
  const h2 = document.createElement('h2');
  h2.textContent = 'Something went wrong loading this page.';
  const detail = document.createElement('p');
  detail.className = 'lede';
  detail.textContent = String(err?.message ?? err);
  p.append(h2, detail);
  return p;
}

function highlightNav(path) {
  for (const link of document.querySelectorAll('[data-nav]')) {
    const target = link.getAttribute('href')?.slice(1);
    const on = target === path || (target !== '/' && path.startsWith(target));
    link.classList.toggle('on', !!on);
    if (on) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

/* ------------------------------------------------------------------- boot -- */

/**
 * Build the sidebar's unit links from the course data.
 *
 * These used to be hand-written in index.html, and adding a unit at the front left the
 * sidebar showing the old numbering while every page showed the new one. Generating them
 * removes the possibility.
 */
function buildUnitNav() {
  const host = document.getElementById('unit-nav');
  if (!host) return;
  host.replaceChildren();

  for (const unit of UNITS) {
    const link = document.createElement('a');
    link.className = 'navlink';
    link.dataset.nav = '';
    link.href = `#/u/${unit.id}`;

    const n = document.createElement('em');
    n.textContent = String(unit.n).padStart(2, '0');

    link.append(n, document.createTextNode(unit.title));
    host.appendChild(link);
  }
}

export function boot() {
  const result = store.init();
  buildUnitNav();

  if (!result.ok) {
    banner('Your saved progress could not be upgraded. Nothing was deleted — export it from the progress page and it can be recovered.', 'warn');
  } else if (result.ephemeral) {
    banner('This browser is blocking local storage, so progress will not be saved between visits. Private browsing usually causes this.', 'info');
  }

  window.addEventListener('hashchange', resolveRoute);
  resolveRoute();
}

function banner(text, tone) {
  const el = document.createElement('div');
  el.className = `banner banner-${tone}`;
  el.setAttribute('role', 'status');
  el.textContent = text;
  document.querySelector('.stage')?.prepend(el);
}

export { UNITS, SKILLS, UNIT_BY_ID, LESSON_BY_ID, SKILLS_FOR_UNIT, store };
