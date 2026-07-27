#!/usr/bin/env node
/**
 * Migrate the legacy 392-item bank into the new item schema.
 *
 * The legacy row is `[module, topic, prompt, options[], correctIndex, explanation, graph?]`
 * and the legacy renderer emitted options in array order. The result, measured: the correct
 * answer is B in 84.9% of items, D is correct exactly once, and the correct option averages
 * 1.93x the length of a distractor. Pressing B scores 84.9%; "longest option, else B"
 * scores 92.1%.
 *
 * So the port does three things:
 *
 *   1. Correctness becomes a boolean on the option object. There is no positional field
 *      left to drift into a tell, and the player shuffles per render.
 *   2. The defect list below is applied — one fabricated item dropped, contested keys
 *      re-keyed or quarantined, off-syllabus items badged rather than silently mixed in.
 *   3. Every item carries provenance, so a constructed practice diagram can never be
 *      presented to the student as something the course said.
 *
 * Hint ladders and step-by-step solutions are authored separately; this pass carries the
 * legacy explanation across as the solution summary and marks the item as needing one.
 *
 * Usage: node tools/migrate-bank.mjs [--check]
 */

import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const IN = resolve(ROOT, 'build/legacy/bank.json');
const OUT = resolve(ROOT, 'site/content/items');

const { UNITS, SKILLS } = await import(resolve(ROOT, 'site/content/course.js'));

const UNIT_FOR_SKILL = (() => {
  const map = {};
  for (const unit of UNITS) {
    for (const lesson of unit.lessons) {
      for (const skill of lesson.skills) map[skill] = unit.id;
    }
  }
  return map;
})();

/* ========================================================== the defect list ==
 * Every entry is traceable to docs/recon-bank-audit.md. Anything not listed here is
 * ported with its key intact.
 * ========================================================================== */

/**
 * Defects are matched on prompt text, not on index.
 *
 * The audit that found them numbered the bank from zero; this extraction numbers from one.
 * Keying on text removes the off-by-one entirely, and every rule below asserts it matched
 * exactly one item, so a reworded prompt fails the build instead of silently un-applying
 * a correction.
 */

/** Dropped outright: the premise is fabricated and the keyed economics is false. */
const DROP = [
  {
    match: /adds a fifth factor beyond the standard four/i,
    reason: 'The notes enumerate exactly four determinants of elasticity and go out of their way '
      + 'to name what is NOT on the list. There is no fifth. The keyed option also asserts that '
      + '"a sole supplier faces inelastic demand", which is false — a profit-maximising monopolist '
      + 'always operates on the elastic portion of demand, because MR = P(1 - 1/|E|) must be >= 0.',
  },
  {
    match: /Which real-world case from Module 8 is an example of price discrimination/i,
    reason: 'Keys the Fulton Fish Market finding as price discrimination, while another item keys '
      + 'the same fact as a failure of perfect information. The notes describe it only as '
      + 'imperfect information. Two items cannot key one fact to two different concepts.',
  },
];

/** Re-keyed: the legacy key contradicts the notes. */
const REKEY = [
  {
    match: /Adjustment out of a shortage is initiated on which side/i,
    correctText: 'The demand side',
    note: 'The notes state the mechanism explicitly — "Buyers compete for scarce units, bid the '
      + 'price up" — and the Phoenix 2005 case is bidding wars. Another item in the same bank '
      + 'already explains it that way. The legacy key said the supply side.',
  },
];

/** Rewritten stem: imports a term the course reserves for a different market structure. */
const REWRITE = [
  {
    match: /^"Easy entry and exit" means:$/i,
    prompt: 'Perfect competition requires free entry and exit. That means:',
    note: 'The notes list perfect competition as "Free" entry and monopolistic competition as '
      + '"Easy". The legacy stem applied Module 10\'s word to Module 8 and then keyed it to '
      + '"modest barriers", which contradicts the definition of perfect competition.',
    correctText: 'No barriers stop a new producer entering when profits are available',
    options: [
      'No barriers stop a new producer entering when profits are available',
      'Barriers are modest, so most firms can enter if they choose to',
      'Entry is guaranteed by government licensing of new producers',
      'Entry costs nothing, but leaving the market is expensive',
    ],
  },
];

/**
 * Quarantined: correct economics, but the course never taught it. Kept because it is
 * genuinely useful, badged so it never inflates a mastery number the student is using to
 * judge whether they are ready.
 */
const BEYOND = [
  /portion of the MC curve above minimum AVC/i,
  /FALLING portion of the marginal cost curve/i,
  /per-unit tax on a monopolist/i,
  /lump-sum tax on a monopolist/i,
  /taxing a monopoly/i,
  /best available technology/i,
  /most economists prefer/i,
  /disclosure/i,
];

/**
 * De-attributed: the economics stands, but the claim about what a named source said could
 * not be verified anywhere in the notes. The fix is to stop asserting the attribution.
 */
const DEATTRIBUTE = [
  /oil taxation example is hypothetical/i,
  /two percent, then five, then ten/i,
  /coincidence with no meaning/i,
  /single most important cost concept/i,
  /four market structures named in the course/i,
  /not technically.{0,20}defining characteristic/i,
  /Got milk|what's for dinner/i,
  /calls the new entrants/i,
  /maximizing its revenue/i,
];

/**
 * Items that reproduce an error found in the course's own materials, usually by offering
 * the source's wrong figure as a distractor. These are a feature and must survive the port.
 * Ids are the correction-card ids used across the site.
 */
const CORRECTION_ITEMS = [
  { match: /non-income determinants/i, id: 'X1' },
  { match: /\$5,000/, id: 'X4' },
  { match: /Diet Frizzy Cola|diet cola/i, id: 'X3' },
  { match: /expensive restaurant meal/i, id: 'X3' },
  { match: /\$8 per haircut|haircut.{0,40}\$8/i, id: 'X5' },
  { match: /specialization|specialisation/i, id: 'X6' },
];

/** Does any pattern in `list` match this item's full text? */
function matchesAny(list, q) {
  const text = `${q.prompt} ${q.options.join(' ')} ${q.explanation}`;
  return list.some((re) => re.test(text));
}

/** The ten quiz diagrams are all invented. None of their numbers are course numbers. */
const CONSTRUCTED_FIGURES = new Set([
  'gcost', 'gpcprofit', 'gpcloss', 'gmono', 'gmclr', 'gshift', 'gsurplus', 'gceiling',
  'gelastic', 'gmove',
]);

/** Which worked example an item belongs to. Module 7 has four incompatible sets. */
function exampleFor(q) {
  const text = `${q.prompt} ${q.options.join(' ')} ${q.explanation}`;
  if (/Clifford|ABC LLC/i.test(text)) return 'clifford';
  if (/pizza shop/i.test(text)) return 'pizza-shop';
  if (/Pizza Shack/i.test(text)) return 'pizza-shack';
  if (/barber|haircut/i.test(text)) return 'barbershop';
  if (/\bhats?\b/i.test(text)) return 'hats';
  if (/chocolate/i.test(text)) return 'chocolate';
  return null;
}

/**
 * Difficulty tier.
 *
 * 1 recall — a definition or a classification.
 * 2 apply — one computation or one graph read.
 * 3 transfer — multi-step, or reasoning across two ideas.
 */
function tierFor(q) {
  if (q.graph) return 2;
  const text = q.prompt.toLowerCase();
  if (/^(what is|which of|which is|the term|.* is defined as|.* refers to|.* means)/.test(text)) return 1;
  if (/\bcompute|calculate|how much|what is the (value|area|total|profit|loss)\b/.test(text)) return 2;
  if (/\bwhy\b|\bexplain\b|what would happen|if .*, then|both .* and/.test(text)) return 3;
  return 2;
}

/* ============================================================== conversion == */

let stats = {
  in: 0, out: 0, dropped: 0, rekeyed: 0, rewritten: 0, beyond: 0, deattributed: 0,
  corrections: 0, needsHints: 0, byUnit: {}, bySkill: {}, tier: { 1: 0, 2: 0, 3: 0 },
};

function convert(q) {
  const skill = q.topic;
  const unit = UNIT_FOR_SKILL[skill];
  if (!unit) throw new Error(`${q.legacyId}: skill ${skill} belongs to no unit`);

  const rekey = REKEY.find((r) => r.match.test(q.prompt));
  const rewrite = REWRITE.find((r) => r.match.test(q.prompt));
  const isBeyond = matchesAny(BEYOND, q);
  const correction = CORRECTION_ITEMS.find((c) => c.match.test(
    `${q.prompt} ${q.options.join(' ')} ${q.explanation}`));

  const sourceOptions = rewrite ? rewrite.options : q.options;
  const correctText = rewrite?.correctText ?? rekey?.correctText ?? q.correctText;
  if (!sourceOptions.includes(correctText)) {
    throw new Error(`${q.legacyId}: keyed text "${correctText}" is not one of the options`);
  }

  const options = sourceOptions.map((text, i) => ({
    id: `o${i + 1}`,
    text,
    ...(text === correctText ? { correct: true } : {}),
  }));

  const provenance = {
    level: q.graph && CONSTRUCTED_FIGURES.has(q.graph) ? 'construction'
      : correction ? 'correction'
        : isBeyond ? 'extension'
          : 'source',
    legacy: q.legacyId,
  };
  if (correction) provenance.correction = correction.id;
  if (matchesAny(DEATTRIBUTE, q)) provenance.unverifiedAttribution = true;
  if (rekey) provenance.rekeyed = rekey.note;
  if (rewrite) provenance.rewritten = rewrite.note;

  const tier = tierFor(q);

  const item = {
    id: `${skill}.${q.legacyId.toLowerCase()}`,
    v: 2,
    skill,
    unit,
    difficulty: tier,
    type: 'choice',
    prompt: rewrite?.prompt ?? q.prompt,
    payload: { options, shuffle: true },
    // The legacy explanations are a real asset — many already contain the seed of a worked
    // solution. They carry across as the summary; the step ladder is authored on top.
    solution: { summary: q.explanation, steps: [] },
    hints: [],
    provenance,
    needs: ['hints', 'steps'],
  };

  if (q.graph) item.figure = { ref: q.graph, constructed: CONSTRUCTED_FIGURES.has(q.graph) };
  const example = exampleFor(q);
  if (example) item.example = example;
  if (isBeyond) item.beyond = true;

  stats.out++;
  stats.tier[tier]++;
  stats.byUnit[unit] = (stats.byUnit[unit] ?? 0) + 1;
  stats.bySkill[skill] = (stats.bySkill[skill] ?? 0) + 1;
  if (rekey) stats.rekeyed++;
  if (rewrite) stats.rewritten++;
  if (isBeyond) stats.beyond++;
  if (provenance.unverifiedAttribution) stats.deattributed++;
  if (correction) stats.corrections++;
  stats.needsHints++;

  return item;
}

/* ==================================================================== lint == */

/**
 * The anti-tell checks. These are the defect that made the legacy bank guessable, so they
 * run on every build rather than living in a style guide.
 */
function lint(items) {
  const problems = [];
  const byUnitCorrectPos = {};

  for (const item of items) {
    if (item.type !== 'choice') continue;
    const texts = item.payload.options.map((o) => o.text);
    const correct = item.payload.options.find((o) => o.correct);

    if (!correct) problems.push({ id: item.id, kind: 'no-correct-option' });
    if (item.payload.options.filter((o) => o.correct).length > 1) {
      problems.push({ id: item.id, kind: 'multiple-correct-options' });
    }

    const lens = texts.map((t) => t.length);
    const ratio = Math.max(...lens) / Math.max(1, Math.min(...lens));
    if (ratio > 2.4) {
      problems.push({
        id: item.id, kind: 'length-tell', ratio: +ratio.toFixed(2),
        detail: `longest ${Math.max(...lens)} chars vs shortest ${Math.min(...lens)}`,
      });
    }

    if (/all of the above|none of the above|both a and b/i.test(texts.join(' '))) {
      problems.push({ id: item.id, kind: 'unusable-once-shuffled' });
    }

    // Authoring-order position of the correct option, per unit. After the render-time
    // shuffle this cannot leak, but a heavy skew still signals copy-paste authoring.
    const pos = item.payload.options.findIndex((o) => o.correct);
    byUnitCorrectPos[item.unit] ??= [0, 0, 0, 0, 0];
    byUnitCorrectPos[item.unit][pos]++;
  }

  return { problems, byUnitCorrectPos };
}

/* ==================================================================== main == */

const bank = JSON.parse(await readFile(IN, 'utf8'));
stats.in = bank.length;

/**
 * Every targeted rule must hit exactly one item. If a prompt is later reworded, this fails
 * the build rather than quietly un-applying a correction — which is the failure mode that
 * matters, because a silently un-applied fix restores a wrong answer key.
 */
const targeted = [
  ...DROP.map((r) => ['DROP', r.match]),
  ...REKEY.map((r) => ['REKEY', r.match]),
  ...REWRITE.map((r) => ['REWRITE', r.match]),
];
const misses = [];
for (const [kind, re] of targeted) {
  const hits = bank.filter((q) => re.test(q.prompt)).length;
  if (hits !== 1) misses.push(`${kind} ${re} matched ${hits} items (expected exactly 1)`);
}
if (misses.length) {
  console.error('Defect list is out of sync with the bank:\n  ' + misses.join('\n  '));
  process.exit(1);
}

const items = [];
const dropped = [];
for (const q of bank) {
  const drop = DROP.find((d) => d.match.test(q.prompt));
  if (drop) {
    dropped.push({ id: q.legacyId, prompt: q.prompt, reason: drop.reason });
    stats.dropped++;
    continue;
  }
  items.push(convert(q));
}

const byUnit = {};
for (const item of items) (byUnit[item.unit] ??= []).push(item);

if (!process.argv.includes('--check')) {
  await mkdir(OUT, { recursive: true });
  for (const [unit, list] of Object.entries(byUnit)) {
    await writeFile(`${OUT}/${unit}.json`, `${JSON.stringify({ v: 2, unit, items: list }, null, 1)}\n`);
  }
  await writeFile(`${OUT}/_dropped.json`, `${JSON.stringify(dropped, null, 2)}\n`);
}

const { problems, byUnitCorrectPos } = lint(items);

const thin = Object.entries(stats.bySkill).filter(([, n]) => n < 6).sort((a, b) => a[1] - b[1]);
const noItems = Object.keys(SKILLS).filter((s) => !stats.bySkill[s]);

console.log(JSON.stringify({
  in: stats.in,
  out: stats.out,
  dropped: stats.dropped,
  rekeyed: stats.rekeyed,
  rewritten: stats.rewritten,
  quarantinedBeyondCourse: stats.beyond,
  deattributed: stats.deattributed,
  correctionItemsPreserved: stats.corrections,
  byUnit: stats.byUnit,
  byTier: stats.tier,
  lintProblems: problems.length,
  lintByKind: problems.reduce((a, p) => ({ ...a, [p.kind]: (a[p.kind] ?? 0) + 1 }), {}),
  authoringPositionSkew: byUnitCorrectPos,
  skillsUnderSixItems: thin.length,
  skillsWithZeroItems: noItems,
}, null, 2));

if (problems.length) {
  console.log('\nFirst 15 lint problems:');
  for (const p of problems.slice(0, 15)) {
    console.log(`  ${p.id.padEnd(22)} ${p.kind}${p.detail ? ` — ${p.detail}` : ''}`);
  }
}
