#!/usr/bin/env node
/**
 * Guessability check.
 *
 * The legacy bank could be answered at 84.9% by pressing B, and at 92.1% by "pick the
 * longest option, else B". A bank that can be beaten without economics reports mastery the
 * student has not got, which is worse than having no bank at all.
 *
 * This measures the strategies a student would actually stumble into. Anything meaningfully
 * above chance is a defect.
 */

import { readdir, readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mulberry32, shuffleOptions, itemSeed } from '../site/js/lib/rng.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(ROOT, 'site/content/items');

const files = (await readdir(DIR)).filter((f) => f.endsWith('.json') && !f.startsWith('_'));
const items = [];
for (const f of files) {
  const data = JSON.parse(await readFile(resolve(DIR, f), 'utf8'));
  items.push(...data.items.filter((i) => i.type === 'choice'));
}

/** Options as the student actually sees them, after the render-time shuffle. */
const rendered = items.map((item) => ({
  id: item.id,
  options: item.payload.shuffle === false
    ? item.payload.options
    : shuffleOptions(item.payload.options, itemSeed(item.id, 0)),
}));

function scoreBy(pick) {
  let hits = 0;
  for (const { options } of rendered) {
    const chosen = pick(options);
    if (chosen?.correct) hits++;
  }
  return +((hits / rendered.length) * 100).toFixed(1);
}

const chance = +((rendered.reduce((s, r) => s + 1 / r.options.length, 0) / rendered.length) * 100).toFixed(1);

const strategies = {
  'always first (A)': (o) => o[0],
  'always second (B)': (o) => o[1],
  'always third (C)': (o) => o[2],
  'always last': (o) => o[o.length - 1],
  'longest option': (o) => o.reduce((a, b) => (b.text.length > a.text.length ? b : a)),
  'shortest option': (o) => o.reduce((a, b) => (b.text.length < a.text.length ? b : a)),
  'longest, else B': (o) => {
    const longest = o.reduce((a, b) => (b.text.length > a.text.length ? b : a));
    const tied = o.filter((x) => x.text.length === longest.text.length).length > 1;
    return tied ? (o[1] ?? o[0]) : longest;
  },
  'the one mentioning a number': (o) => o.find((x) => /\d/.test(x.text)) ?? o[0],
  'random': (() => {
    const rng = mulberry32(12345);
    return (o) => o[Math.floor(rng() * o.length)];
  })(),
};

const results = Object.fromEntries(
  Object.entries(strategies).map(([name, fn]) => [name, scoreBy(fn)]));

// Position of the correct answer as rendered, which is what a student could pattern-match.
const positions = {};
for (const { options } of rendered) {
  const at = options.findIndex((o) => o.correct);
  positions[at] = (positions[at] ?? 0) + 1;
}

const lengths = { correct: 0, distractor: 0, dCount: 0 };
for (const item of items) {
  for (const o of item.payload.options) {
    if (o.correct) lengths.correct += o.text.length;
    else { lengths.distractor += o.text.length; lengths.dCount++; }
  }
}

const worst = Object.entries(results).filter(([k]) => k !== 'random')
  .sort((a, b) => b[1] - a[1])[0];

console.log(JSON.stringify({
  items: rendered.length,
  chancePercent: chance,
  strategyScores: results,
  bestNonRandomStrategy: { name: worst[0], score: worst[1], overChance: +(worst[1] - chance).toFixed(1) },
  renderedPositionOfCorrect: positions,
  meanOptionLength: {
    correct: +(lengths.correct / items.length).toFixed(1),
    distractor: +(lengths.distractor / lengths.dCount).toFixed(1),
    ratio: +((lengths.correct / items.length) / (lengths.distractor / lengths.dCount)).toFixed(2),
  },
}, null, 2));

// A strategy beating chance by more than 10 points means the bank still leaks.
if (worst[1] - chance > 10) {
  console.error(`\nFAIL: "${worst[0]}" scores ${worst[1]}% against ${chance}% chance.`);
  process.exit(1);
}
console.log('\nOK — no answering strategy meaningfully beats chance.');
