import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  STATE, newSkillRecord, deriveState, applyAnswer, nextStateRequirement, summarize,
} from '../../site/js/core/mastery.js';

const DAY = 86400000;
const T0 = 1_800_000_000_000;   // fixed epoch; the engine never reads the clock itself

/** Answer `n` questions correctly at one tier. */
function run(rec, { n, tier, now = T0, hints = 0, context = 'practice' }) {
  let cur = rec;
  for (let i = 0; i < n; i++) {
    cur = applyAnswer(cur, { correct: true, tier, hints, context, now }).rec;
  }
  return cur;
}

test('a fresh skill starts at not-started and reports how to begin', () => {
  const rec = newSkillRecord();
  assert.equal(deriveState(rec), STATE.NOT_STARTED);
  assert.match(nextStateRequirement(rec, T0), /Answer one question/);
});

test('the documented worked trace reproduces exactly', () => {
  let rec = newSkillRecord();
  const steps = [
    { tier: 1, p: 8.0,  state: STATE.ATTEMPTED },
    { tier: 1, p: 16.0, state: STATE.ATTEMPTED },
    { tier: 2, p: 30.0, state: STATE.ATTEMPTED },
    { tier: 2, p: 44.0, state: STATE.FAMILIAR },
    { tier: 3, p: 66.0, state: STATE.PROFICIENT },
  ];
  for (const step of steps) {
    const out = applyAnswer(rec, { correct: true, tier: step.tier, now: T0 });
    rec = out.rec;
    assert.equal(rec.p, step.p, `points after tier ${step.tier}`);
    assert.equal(out.state, step.state, `state after tier ${step.tier}`);
  }
});

test('mastery cannot be reached in one sitting, however perfect the run', () => {
  let rec = newSkillRecord();
  rec = run(rec, { n: 12, tier: 3 });

  assert.equal(rec.p, 100, 'points are maxed');
  assert.ok(rec.u3 >= 1, 'unhinted transfer work is on record');
  assert.equal(deriveState(rec), STATE.PROFICIENT, 'still capped below mastered');
  assert.equal(rec.masteredAt, null);
  assert.match(nextStateRequirement(rec, T0), /return visit/);
});

test('the same run three days later does grant mastery', () => {
  let rec = newSkillRecord();
  rec = run(rec, { n: 12, tier: 3, now: T0 });
  const out = applyAnswer(rec, { correct: true, tier: 3, now: T0 + 3 * DAY });

  assert.equal(out.state, STATE.MASTERED);
  assert.equal(out.promoted, true);
  assert.equal(nextStateRequirement(out.rec, T0 + 3 * DAY), null);
});

test('hints cost real progress but never increase the penalty', () => {
  let hinted = newSkillRecord();
  let clean = newSkillRecord();
  for (let i = 0; i < 5; i++) {
    hinted = applyAnswer(hinted, { correct: true, tier: 3, hints: 1, now: T0 }).rec;
    clean = applyAnswer(clean, { correct: true, tier: 3, hints: 0, now: T0 }).rec;
  }
  assert.ok(hinted.p < clean.p, 'hinted credit is discounted');
  assert.equal(hinted.p, 66, '5 x 22 x 0.6');
  assert.equal(hinted.u3, 0, 'hinted answers do not satisfy the unhinted gate');

  // The penalty for a miss is identical whether or not hints were open.
  const withHint = applyAnswer(clean, { correct: false, tier: 3, hints: 3, now: T0 });
  const without = applyAnswer(clean, { correct: false, tier: 3, hints: 0, now: T0 });
  assert.equal(withHint.rec.p, without.rec.p);
});

test('revealing the full solution before answering earns nothing', () => {
  const rec = newSkillRecord();
  const out = applyAnswer(rec, { correct: true, tier: 3, solutionShown: true, now: T0 });
  assert.equal(out.rec.p, 0);
  assert.equal(out.rec.cor, 1, 'it still counts as attempted and correct');
});

test('points alone cannot buy familiar or proficient', () => {
  // Two tier-3 corrects: 44 points, but only two corrects and two unhinted tier-2+.
  let rec = newSkillRecord();
  rec = run(rec, { n: 2, tier: 3 });
  assert.equal(rec.p, 44);
  assert.equal(deriveState(rec), STATE.ATTEMPTED, 'blocked by the 3-correct gate');
  assert.match(nextStateRequirement(rec, T0), /1 more correct answer\b/);
});

test('proficient requires unhinted work at the applying level', () => {
  let rec = newSkillRecord();
  // Nine hinted tier-3 answers: plenty of points and corrects, no unhinted tier-2 evidence.
  rec = run(rec, { n: 9, tier: 3, hints: 1 });
  assert.ok(rec.p >= 65);
  assert.equal(rec.u2, 0);
  assert.equal(deriveState(rec), STATE.FAMILIAR);
  assert.match(nextStateRequirement(rec, T0), /without hints/);
});

test('the penalty scales with the state being claimed', () => {
  const beginner = applyAnswer(newSkillRecord(), { correct: false, tier: 3, now: T0 });
  assert.equal(beginner.rec.p, 0, 'floored, not driven negative');

  const strong = run(newSkillRecord(), { n: 5, tier: 3 });   // p = 100 -> proficient
  const missed = applyAnswer(strong, { correct: false, tier: 3, now: T0 });
  assert.equal(strong.p, 100);
  assert.equal(missed.rec.p, 80.2, '100 - (22 x 0.90)');
});

test('two consecutive misses cap the state until two consecutive hits clear it', () => {
  let rec = run(newSkillRecord(), { n: 6, tier: 3, now: T0 });
  rec = applyAnswer(rec, { correct: true, tier: 3, now: T0 + 4 * DAY }).rec;
  assert.equal(deriveState(rec), STATE.MASTERED);

  rec = applyAnswer(rec, { correct: false, tier: 2, now: T0 + 5 * DAY }).rec;
  rec = applyAnswer(rec, { correct: false, tier: 2, now: T0 + 5 * DAY }).rec;
  assert.equal(rec.cap, STATE.FAMILIAR);
  assert.equal(deriveState(rec), STATE.FAMILIAR);

  rec = applyAnswer(rec, { correct: true, tier: 2, now: T0 + 5 * DAY }).rec;
  rec = applyAnswer(rec, { correct: true, tier: 2, now: T0 + 5 * DAY }).rec;
  assert.equal(rec.cap, null, 'cap cleared');
});

test('missing a due review demotes and resets the interval, but only when proficient+', () => {
  let rec = run(newSkillRecord(), { n: 6, tier: 3, now: T0 });
  rec.iv = 14;
  const out = applyAnswer(rec, { correct: false, tier: 2, wasDueReview: true, now: T0 + 14 * DAY });

  assert.ok(out.rec.p <= 62);
  assert.equal(out.rec.masteredAt, null);
  assert.equal(out.rec.iv, 1);
  assert.equal(out.rec.lapses, 1);
});

test('mastery is never lost to time alone — only to a missed question', () => {
  let rec = run(newSkillRecord(), { n: 6, tier: 3, now: T0 });
  rec = applyAnswer(rec, { correct: true, tier: 3, now: T0 + 3 * DAY }).rec;
  assert.equal(deriveState(rec), STATE.MASTERED);

  // A year passes with no activity. The record is untouched, so the state holds.
  assert.equal(deriveState(rec), STATE.MASTERED);
});

test('a due review is worth more than fresh practice', () => {
  const base = run(newSkillRecord(), { n: 2, tier: 1 });
  const viaPractice = applyAnswer(base, { correct: true, tier: 2, context: 'practice', now: T0 });
  const viaReview = applyAnswer(base, { correct: true, tier: 2, context: 'review', now: T0 });
  assert.ok(viaReview.rec.p > viaPractice.rec.p);
  assert.equal(viaReview.delta, 18.9, '14 x 1.35');
});

test('repeating a recently-seen item is discounted', () => {
  const base = newSkillRecord();
  const fresh = applyAnswer(base, { correct: true, tier: 2, seenRecently: false, now: T0 });
  const stale = applyAnswer(base, { correct: true, tier: 2, seenRecently: true, now: T0 });
  assert.equal(fresh.delta, 14);
  assert.equal(stale.delta, 9.8, '14 x 0.70');
});

test('retrying the same item within a session earns less each time', () => {
  const base = newSkillRecord();
  assert.equal(applyAnswer(base, { correct: true, tier: 2, attemptIndex: 0, now: T0 }).delta, 14);
  assert.equal(applyAnswer(base, { correct: true, tier: 2, attemptIndex: 1, now: T0 }).delta, 7);
  assert.equal(applyAnswer(base, { correct: true, tier: 2, attemptIndex: 2, now: T0 }).delta, 3.5);
});

test('only the first wrong attempt on an item is penalised', () => {
  const base = run(newSkillRecord(), { n: 3, tier: 2 });
  const first = applyAnswer(base, { correct: false, tier: 2, attemptIndex: 0, now: T0 });
  const second = applyAnswer(base, { correct: false, tier: 2, attemptIndex: 1, now: T0 });
  assert.ok(first.rec.p < base.p);
  assert.equal(second.rec.p, base.p);
});

test('summarize counts states rather than averaging points', () => {
  const records = {
    a: run(newSkillRecord(), { n: 6, tier: 3 }),
    b: run(newSkillRecord(), { n: 2, tier: 1 }),
    c: newSkillRecord(),
  };
  const out = summarize(['a', 'b', 'c'], records);
  assert.equal(out.total, 3);
  assert.equal(out.started, 2);
  assert.equal(out.counts[STATE.NOT_STARTED], 1);
  assert.equal(out.proficientOrBetter, 1);
});
