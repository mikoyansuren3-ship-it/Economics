#!/usr/bin/env node
/**
 * Remove the remaining commentary about errors in the course materials.
 *
 * Two kinds of edit:
 *
 *   REPLACE — a solution step, summary or distractor feedback that explains the answer and
 *   then adds "…and the screencast gets this wrong". The explanation is kept and rewritten
 *   to stand on its own, so a wrong answer is still diagnosed; only the commentary goes.
 *
 *   DROP — three items that exist *only* to teach a source error. Their prompt is the
 *   correction ("An answer key labels a diet cola inelastic. That answer is:"), so there is
 *   nothing left once the commentary is removed.
 *
 * Plain source attribution is left alone. "According to the screencasts, a market is more
 * often out of equilibrium than in it" is a citation, not an error flag.
 *
 * Usage: node tools/strip-errata.mjs [--check]
 */

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(ROOT, 'site/content/items');

const check = process.argv.includes('--check');

/** Items whose entire reason for existing is a source error. */
const DROP = new Set(['m5.cls.q124', 'm5.cls.q125', 'm2.det.q030']);

/**
 * Exact string swaps. Keyed on the full original so a reworded source fails loudly rather
 * than silently leaving the commentary in place.
 */
const REPLACE = [
  {
    from: 'A shortage is a quantity gap, not a dollar amount. The Module 6 screencast gets this wrong.',
    to: 'A shortage is a quantity gap, not a dollar amount.',
  },
  {
    from: "The Module 6 deadweight loss screencast reports the hats shortage as '$5,000.' Both parts are wrong: the figure is 4,000, and the unit is hats, not dollars.",
    to: 'Check the units as well as the arithmetic: the answer is 4,000 hats, not $4,000. A shortage counts goods, not money.',
  },
  {
    from: 'A dollar figure is what the Module 6 screencast mistakenly reports. A shortage counts units.',
    to: 'A shortage counts units, so the answer cannot be a dollar figure.',
  },
  {
    from: '6,000 - 2,000 = 4,000 hats. The screencast states this as "$5,000," which is wrong in both the number and the units.',
    to: '6,000 - 2,000 = 4,000 hats. Note the units: a shortage is a count of goods, not a dollar amount.',
  },
  {
    from: 'Source error to keep in view: the deadweight loss screencast reports this shortage as "$5,000." Both the figure and the dollar sign are wrong. Use 4,000 hats.',
    to: 'State the answer with its unit: 4,000 hats. A shortage is a quantity, so a dollar sign here would be a category mistake.',
  },
  {
    from: 'This is the figure the deadweight loss screencast gives, and it is wrong twice over. The arithmetic gives 4,000, and a shortage is a count of hats, not a dollar amount.',
    to: 'Two things are off here. The arithmetic gives 4,000, and a shortage is a count of hats rather than a dollar amount.',
  },
  {
    from: 'Note the source\'s transcript on this point is cut off mid-sentence at 5:49, on "charging less than monopoly but more…". The completion is almost certainly "than a perfectly competitive market," but that phrase is not in the submitted text.',
    to: 'The full comparison runs both ways: a monopolistically competitive firm charges less than a monopoly would, and more than a perfectly competitive firm would.',
  },
  {
    from: 'The course materials get this wrong on the monopoly instructions page. It is recorded as a source error; do not repeat the phrasing on a quiz.',
    to: 'Price discrimination means charging different buyers different prices for the same good. Moving along one demand curve is a different thing entirely, so do not describe it that way.',
  },
  {
    // The Module 7 firm chip is a cross-contamination warning, not an error flag, but it
    // names a source; the same warning reads fine without the attribution.
    from: 'Keep this firm separate from the others in the module. Pizza Shack’s fixed cost is $1,600; the screencast pizza shop’s is $20 and Clifford’s is $10.',
    to: 'Keep this firm separate from the others in the module. Pizza Shack’s fixed cost is $1,600; the pizza shop’s is $20 and Clifford’s is $10.',
  },
];

/* ------------------------------------------------------------------ run -- */

const applied = new Map(REPLACE.map((r) => [r.from, 0]));
let dropped = 0;
let edited = 0;
const report = [];

function rewrite(value) {
  if (typeof value !== 'string') return value;
  for (const rule of REPLACE) {
    if (value === rule.from) {
      applied.set(rule.from, applied.get(rule.from) + 1);
      edited++;
      return rule.to;
    }
  }
  return value;
}

function walk(node) {
  if (Array.isArray(node)) return node.map(walk);
  if (node && typeof node === 'object') {
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v)]));
  }
  return rewrite(node);
}

for (const file of (await readdir(DIR)).filter((f) => f.endsWith('.json') && !f.startsWith('_'))) {
  const path = resolve(DIR, file);
  const data = JSON.parse(await readFile(path, 'utf8'));

  const before = data.items.length;
  data.items = data.items.filter((it) => {
    if (DROP.has(it.id)) { dropped++; return false; }
    return true;
  }).map(walk);

  if (before !== data.items.length || JSON.stringify(data) !== '') {
    if (!check) await writeFile(path, `${JSON.stringify(data, null, 1)}\n`);
  }
  if (before !== data.items.length) report.push(`${file}: dropped ${before - data.items.length}`);
}

const missed = [...applied.entries()].filter(([, n]) => n === 0).map(([from]) => from.slice(0, 70));

console.log(report.join('\n'));
console.log(`\n${dropped} items dropped, ${edited} strings rewritten${check ? ' (check only)' : ''}`);
if (missed.length) {
  console.error(`\nWARNING: ${missed.length} replacement(s) matched nothing:`);
  for (const m of missed) console.error(`  "${m}…"`);
  process.exit(1);
}
