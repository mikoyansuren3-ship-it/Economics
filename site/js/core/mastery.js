/**
 * The mastery engine.
 *
 * Pure functions over skill records. No DOM, no globals, no Date.now() — `now` is always
 * injected so the anti-cram gate and the review scheduler can be tested deterministically.
 *
 * Two design commitments worth stating up front:
 *
 * 1. **Mastery cannot be reached in one sitting.** A perfect first session lands at
 *    proficient and the UI says so. A study tool whose top state can be ground out in
 *    twenty minutes teaches the student they are ready when they are not.
 *
 * 2. **Hints reduce credit; they never increase the penalty.** If pressing "hint" could
 *    cost you more than guessing, nobody presses it, and the hint ladder — the main thing
 *    this rebuild adds — goes unused.
 */

export const STATE = {
  NOT_STARTED: 0,
  ATTEMPTED: 1,
  FAMILIAR: 2,
  PROFICIENT: 3,
  MASTERED: 4,
};

export const STATE_NAME = ['Not started', 'Attempted', 'Familiar', 'Proficient', 'Mastered'];

const DAY = 86400000;

/** Points available for a correct answer, by difficulty tier. */
const BASE = { 1: 8, 2: 14, 3: 22 };

const HINT_FACTOR = [1.0, 0.6, 0.35, 0.15];
const RETRY_FACTOR = [1.0, 0.5, 0.25];

const CONTEXT_BONUS = {
  practice: 1.0,
  lesson: 1.0,
  quiz: 1.0,
  unittest: 1.25,
  challenge: 1.25,
  review: 1.35,
};

/** Anti-cram: mastery requires the skill to survive at least this long. */
const MASTERY_MIN_AGE = 3 * DAY;

export function newSkillRecord() {
  return {
    p: 0, st: 0, att: 0, cor: 0,
    t: [0, 0, 0],
    u2: 0, u3: 0, h: 0,
    streak: 0, best: 0,
    cap: null,
    first: null, last: null, lastCor: null, masteredAt: null,
    iv: 0, ease: 2.3, due: null, lapses: 0,
    recent: '',
  };
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

/**
 * Derive the displayed state from the record.
 *
 * Points alone are not enough: a student can accumulate points on tier-1 recall items and
 * never demonstrate they can apply anything. The gates below are what make each ring
 * segment mean a specific, checkable thing.
 */
export function deriveState(rec) {
  if (!rec || rec.att === 0) return STATE.NOT_STARTED;

  let s = rec.p >= 90 ? 4 : rec.p >= 65 ? 3 : rec.p >= 40 ? 2 : 1;

  if (s >= 2 && rec.cor < 3) s = 1;            // familiar needs 3 corrects, not just points
  if (s >= 3 && rec.u2 < 2) s = 2;             // proficient needs unhinted tier-2 work
  if (s >= 4 && rec.masteredAt == null) s = 3; // mastered is granted by grantMastery() only
  if (rec.cap != null) s = Math.min(s, rec.cap);

  return s;
}

/**
 * Record one answer and return the updated record plus what changed.
 *
 * @param {object} rec         skill record (not mutated)
 * @param {object} event
 * @param {boolean} event.correct
 * @param {1|2|3} event.tier
 * @param {number} [event.hints]         hints opened before answering
 * @param {boolean} [event.solutionShown] full worked solution revealed before answering
 * @param {number} [event.attemptIndex]  0 = first try on this item this session
 * @param {string} [event.context]       practice | review | unittest | challenge | ...
 * @param {boolean} [event.seenRecently] item answered within the last 7 days
 * @param {boolean} [event.wasDueReview]
 * @param {number} event.now
 */
export function applyAnswer(rec, event) {
  const next = { ...rec, t: [...rec.t] };
  const {
    correct, tier, hints = 0, solutionShown = false, attemptIndex = 0,
    context = 'practice', seenRecently = false, wasDueReview = false, now,
  } = event;

  const prevState = deriveState(rec);
  const base = BASE[tier] ?? BASE[2];

  next.att += 1;
  next.last = now;
  if (hints > 0) next.h += 1;
  next.recent = (next.recent + (correct ? '1' : '0')).slice(-12);

  if (correct) {
    next.cor += 1;
    next.lastCor = now;
    if (next.first == null) next.first = now;
    next.t[tier - 1] += 1;

    const unhinted = hints === 0 && !solutionShown;
    if (unhinted && tier >= 2) next.u2 += 1;
    if (unhinted && tier === 3) next.u3 += 1;

    next.streak += 1;
    next.best = Math.max(next.best, next.streak);

    const hintFactor = solutionShown ? 0 : HINT_FACTOR[Math.min(hints, 3)];
    const retryFactor = RETRY_FACTOR[Math.min(attemptIndex, 2)];
    const freshness = seenRecently ? 0.7 : 1.0;
    const bonus = CONTEXT_BONUS[context] ?? 1.0;

    const gain = round1(base * hintFactor * retryFactor * freshness * bonus);
    next.p = Math.min(100, round1(next.p + gain));

    // Two consecutive corrects clear a temporary cap.
    if (next.cap != null && next.recent.slice(-2) === '11') next.cap = null;
  } else if (attemptIndex === 0) {
    // Penalty scales with what the student was claiming to know. A beginner missing a
    // transfer item is not evidence of decay.
    const severity = prevState >= STATE.PROFICIENT ? 0.9 : prevState === STATE.FAMILIAR ? 0.6 : 0.35;
    next.p = Math.max(0, round1(next.p - base * severity));
    next.streak = 0;

    if (wasDueReview && prevState >= STATE.PROFICIENT) {
      next.p = Math.min(next.p, 62);
      next.masteredAt = null;
      next.iv = 1;
      next.lapses += 1;
    }
    if (context === 'unittest' && prevState === STATE.MASTERED) {
      next.p = Math.min(next.p, 80);
      next.masteredAt = null;
    }
    if (next.recent.slice(-2) === '00') {
      next.p = Math.min(next.p, 60);
      next.cap = STATE.FAMILIAR;
    }
  } else {
    next.streak = 0;
  }

  maybeGrantMastery(next, now);
  next.st = deriveState(next);

  return {
    rec: next,
    prevState,
    state: next.st,
    promoted: next.st > prevState,
    demoted: next.st < prevState,
    delta: round1(next.p - rec.p),
  };
}

/**
 * Mastery is granted only when every gate is satisfied at once. The age gate is the one
 * that matters most — it is what makes the ring mean "this survived a night" rather than
 * "you were on a roll for ten minutes".
 */
function maybeGrantMastery(rec, now) {
  if (rec.masteredAt != null) return;
  const clean = !rec.recent.slice(-5).includes('0');
  const oldEnough = rec.first != null && now - rec.first >= MASTERY_MIN_AGE;
  if (rec.p >= 90 && rec.u3 >= 1 && oldEnough && clean) rec.masteredAt = now;
}

/**
 * What is still standing between this skill and its next state — used verbatim in the UI
 * so progress never feels arbitrary.
 */
export function nextStateRequirement(rec, now) {
  const state = deriveState(rec);
  if (state === STATE.MASTERED) return null;

  if (state === STATE.PROFICIENT) {
    const needs = [];
    if (rec.p < 90) needs.push('a few more correct answers');
    if (rec.u3 < 1) needs.push('one transfer question without hints');
    const age = rec.first == null ? 0 : now - rec.first;
    if (age < MASTERY_MIN_AGE) {
      const days = Math.ceil((MASTERY_MIN_AGE - age) / DAY);
      needs.push(days === 1 ? 'a return visit tomorrow' : `a return visit in ${days} days`);
    }
    if (rec.recent.slice(-5).includes('0')) needs.push('a clean run of five');
    return needs.length ? `To master this: ${listJoin(needs)}.` : null;
  }

  if (state === STATE.FAMILIAR) {
    if (rec.u2 < 2) {
      const n = 2 - rec.u2;
      return `To reach proficient: ${n} more question${n === 1 ? '' : 's'} at the applying level, without hints.`;
    }
    return 'To reach proficient: a few more correct answers.';
  }

  if (state === STATE.ATTEMPTED) {
    if (rec.cor < 3) {
      const n = 3 - rec.cor;
      return `To reach familiar: ${n} more correct answer${n === 1 ? '' : 's'}.`;
    }
    return 'To reach familiar: a few more correct answers.';
  }

  return 'Answer one question to get started.';
}

function listJoin(parts) {
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}

/* ------------------------------------------------------------ aggregates -- */

/**
 * Unit progress. Reported as a plain fraction of skills at each state rather than an
 * average of points, because "7 of 11 proficient" is checkable and "68%" is not.
 */
export function summarize(skillIds, records) {
  const counts = [0, 0, 0, 0, 0];
  let points = 0;

  for (const id of skillIds) {
    const rec = records[id];
    const state = rec ? deriveState(rec) : STATE.NOT_STARTED;
    counts[state] += 1;
    points += rec?.p ?? 0;
  }

  const total = skillIds.length || 1;
  return {
    total: skillIds.length,
    counts,
    started: skillIds.length - counts[0],
    proficientOrBetter: counts[3] + counts[4],
    mastered: counts[4],
    // Weighted so the bar advances through the whole arc rather than only at the end.
    percent: Math.round((points / (total * 100)) * 100),
  };
}
