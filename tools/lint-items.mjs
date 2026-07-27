#!/usr/bin/env node
/**
 * Item lint.
 *
 * These rules exist because the legacy bank failed all of them at once and nobody noticed:
 * the correct answer was B in 84.9% of 392 items, and the correct option averaged 1.93x the
 * length of a distractor, so "longest option, else B" scored 92.1% with no economics at all.
 *
 * A guessable bank is worse than no bank, because it reports mastery the student hasn't got.
 * So these run on every build rather than living in a style guide.
 *
 * Usage: node tools/lint-items.mjs [unit.json ...]   (default: every unit)
 */

import { readdir, readFile } from 'node:fs/promises';
import { resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(ROOT, 'site/content/items');

const { SKILLS } = await import(resolve(ROOT, 'site/content/course.js'));

const LENGTH_RATIO_MAX = 1.6;
const BANNED = /\ball of the above\b|\bnone of the above\b|\bboth a and b\b/i;
const REVEALS = ['orient', 'rule', 'setup', 'arith', 'method'];

const problems = [];
const warnings = [];

function fail(item, kind, detail) {
  problems.push({ id: item.id, kind, detail });
}
function warn(item, kind, detail) {
  warnings.push({ id: item.id, kind, detail });
}

/** Digits appearing as a standalone token, for hint-leakage checks. */
function numbersIn(text) {
  return new Set((String(text).match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((s) => s.replace(/,/g, '')));
}

function checkItem(item) {
  if (!SKILLS[item.skill]) fail(item, 'unknown-skill', item.skill);
  if (![1, 2, 3].includes(item.difficulty)) fail(item, 'bad-difficulty', item.difficulty);

  /* -------- choice-shaped anti-tell rules -------- */
  if (item.type === 'choice' || item.type === 'multi') {
    const options = item.payload?.options ?? [];
    const correct = options.filter((o) => o.correct);

    if (options.length < 3) fail(item, 'too-few-options', options.length);
    if (item.type === 'choice' && correct.length !== 1) {
      fail(item, 'choice-needs-exactly-one-correct', correct.length);
    }
    if (item.type === 'multi' && correct.length < 2) {
      fail(item, 'multi-needs-two-or-more-correct', correct.length);
    }

    const texts = options.map((o) => String(o.text));
    const lens = texts.map((t) => t.length);
    const ratio = Math.max(...lens) / Math.max(1, Math.min(...lens));
    if (ratio > LENGTH_RATIO_MAX) {
      fail(item, 'length-tell', `${ratio.toFixed(2)}x — ${Math.max(...lens)} vs ${Math.min(...lens)} chars`);
    }

    if (BANNED.test(texts.join(' '))) fail(item, 'unusable-once-shuffled');

    // Three options opening with the same word gives the fourth away on grammar alone.
    const firstWords = texts.map((t) => t.trim().split(/\s+/)[0].toLowerCase());
    for (const word of new Set(firstWords)) {
      if (firstWords.filter((w) => w === word).length >= 3) {
        fail(item, 'shared-opening-word', `${firstWords.filter((w) => w === word).length} options start with "${word}"`);
      }
    }

    const distractors = options.filter((o) => !o.correct);
    const withFeedback = distractors.filter((o) => o.feedback).length;
    if (item.difficulty >= 2 && withFeedback === 0) {
      fail(item, 'no-distractor-feedback', 'difficulty >= 2 requires at least one');
    } else if (withFeedback < distractors.length) {
      warn(item, 'partial-distractor-feedback', `${withFeedback}/${distractors.length}`);
    }
  }

  /* -------- hint ladder -------- */
  const hints = item.hints ?? [];
  if (hints.length < 3) {
    fail(item, 'too-few-hints', `${hints.length} — a ladder needs at least 3 rungs`);
  }
  if (item.difficulty >= 3 && hints.length < 4) {
    fail(item, 'transfer-item-needs-four-hints', hints.length);
  }

  let lastRung = -1;
  for (const hint of hints) {
    const rung = REVEALS.indexOf(hint.reveals);
    if (rung === -1) { fail(item, 'bad-hint-reveals', hint.reveals); continue; }
    if (rung <= lastRung) {
      fail(item, 'hint-ladder-not-increasing', `${hint.reveals} after ${REVEALS[lastRung]}`);
    }
    lastRung = rung;
  }

  // A hint containing the answer is not a hint.
  const answerTexts = item.type === 'choice'
    ? (item.payload?.options ?? []).filter((o) => o.correct).map((o) => o.text)
    : item.type === 'numeric' ? [String(item.payload?.answer)] : [];

  for (const hint of hints) {
    for (const answer of answerTexts) {
      if (!answer) continue;
      if (item.type === 'numeric') {
        const wanted = numbersIn(answer);
        const present = numbersIn(hint.t);
        for (const n of wanted) {
          if (present.has(n)) fail(item, 'hint-leaks-answer', `hint contains ${n}`);
        }
      } else if (answer.length > 24 && hint.t.includes(answer)) {
        fail(item, 'hint-leaks-answer', 'hint quotes the correct option verbatim');
      }
    }
  }

  /* -------- worked solution -------- */
  const steps = item.solution?.steps ?? [];
  if (steps.length < 3) fail(item, 'too-few-solution-steps', steps.length);
  if (steps.length > 7) warn(item, 'many-solution-steps', steps.length);
  if (!item.solution?.summary) fail(item, 'no-solution-summary');

  /* -------- provenance -------- */
  if (!item.provenance?.level) fail(item, 'no-provenance');
  if (item.provenance?.level === 'construction') {
    if (/\bthe course\b|McGlasson|Clifford|the reading|the screencast/i.test(item.prompt)) {
      fail(item, 'constructed-figure-claims-a-source',
        'this diagram is invented; its numbers are not course numbers');
    }
  }

  // Module 7 has four incompatible cost examples. An item that does not say which firm it is
  // about is the single most likely source of a wrong answer in the course.
  if (item.skill.startsWith('m7.') && !item.example) {
    warn(item, 'module-7-item-without-example-tag',
      'Clifford FC=$10 / pizza shop FC=$20 / barbershop FC=$160 / Pizza Shack TFC=$1,600');
  }

  if (item.needs?.length) warn(item, 'still-marked-incomplete', item.needs.join(','));
}

/* ------------------------------------------------------------------ run -- */

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const files = args.length
  ? args.map((a) => resolve(DIR, basename(a)))
  : (await readdir(DIR)).filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => resolve(DIR, f));

let total = 0;
const perSkill = {};
const posSkew = {};

for (const file of files) {
  const data = JSON.parse(await readFile(file, 'utf8'));
  for (const item of data.items) {
    total++;
    checkItem(item);
    perSkill[item.skill] = (perSkill[item.skill] ?? 0) + 1;
    if (item.type === 'choice') {
      const pos = item.payload.options.findIndex((o) => o.correct);
      posSkew[pos] = (posSkew[pos] ?? 0) + 1;
    }
  }
}

const thin = Object.entries(perSkill).filter(([, n]) => n < 6);
const empty = Object.keys(SKILLS).filter((s) => !perSkill[s]);

const byKind = (list) => list.reduce((a, p) => ({ ...a, [p.kind]: (a[p.kind] ?? 0) + 1 }), {});

console.log(JSON.stringify({
  files: files.length,
  items: total,
  errors: problems.length,
  warnings: warnings.length,
  errorsByKind: byKind(problems),
  warningsByKind: byKind(warnings),
  authoringPositionOfCorrectOption: posSkew,
  skillsUnderSixItems: thin.length,
  skillsWithNoItems: empty,
}, null, 2));

if (problems.length) {
  console.log('\nFirst 25 errors:');
  for (const p of problems.slice(0, 25)) {
    console.log(`  ${p.id.padEnd(24)} ${p.kind}${p.detail ? ` — ${p.detail}` : ''}`);
  }
}

process.exit(problems.length && process.argv.includes('--strict') ? 1 : 0);
