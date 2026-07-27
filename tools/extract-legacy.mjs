#!/usr/bin/env node
/**
 * Pull TOPICS, GRAPHS and BANK out of the legacy single-file study reference.
 *
 * The legacy file stores its question bank as three bare `var` statements near the end of the
 * document, so there is nothing to import — we locate each assignment and bracket-match to its
 * close, skipping over string literals so a `]` or `}` inside a prompt cannot end the scan early.
 *
 * Usage: node tools/extract-legacy.mjs [--out build/legacy]
 */

import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = resolve(ROOT, 'site/legacy-reference.html');

/** Matching close bracket for each opener we care about. */
const CLOSER = { '[': ']', '{': '}' };

/**
 * Scan forward from an opening bracket to its match, ignoring brackets inside string literals.
 * Returns the index of the matching close bracket.
 */
function matchBracket(src, openIndex) {
  const open = src[openIndex];
  const close = CLOSER[open];
  if (!close) throw new Error(`not a bracket at ${openIndex}: ${JSON.stringify(open)}`);

  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let i = openIndex; i < src.length; i++) {
    const c = src[i];

    if (quote) {
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === quote) quote = null;
      continue;
    }

    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) return i;
    }
  }
  throw new Error(`unterminated ${open} starting at ${openIndex}`);
}

/** Extract the literal assigned to `var <name>=` and JSON.parse it. */
function extractVar(src, name) {
  const marker = `var ${name}=`;
  const at = src.indexOf(marker);
  if (at === -1) throw new Error(`\`${marker}\` not found in source`);

  const openIndex = at + marker.length;
  const end = matchBracket(src, openIndex);
  const literal = src.slice(openIndex, end + 1);

  try {
    return JSON.parse(literal);
  } catch (err) {
    // GRAPHS uses single-quoted SVG strings, which JSON rejects. Fall back to a Function
    // evaluation — the input is a local file we control, not untrusted network content.
    return Function(`"use strict"; return (${literal});`)();
  }
}

/** Legacy rows are positional; name the fields so downstream code stops counting indices. */
function toRecord(row, i) {
  const [module, topic, prompt, options, correctIndex, explanation, graph] = row;
  return {
    legacyId: `Q${String(i + 1).padStart(3, '0')}`,
    module,
    topic,
    prompt,
    options,
    correctIndex,
    correctText: options[correctIndex],
    explanation,
    graph: graph ?? null,
  };
}

async function main() {
  const outArg = process.argv.indexOf('--out');
  const outDir = resolve(ROOT, outArg > -1 ? process.argv[outArg + 1] : 'build/legacy');

  const src = await readFile(SOURCE, 'utf8');

  const topics = extractVar(src, 'TOPICS');
  const graphs = extractVar(src, 'GRAPHS');
  const bank = extractVar(src, 'BANK').map(toRecord);

  await mkdir(outDir, { recursive: true });
  await writeFile(`${outDir}/topics.json`, JSON.stringify(topics, null, 2));
  await writeFile(`${outDir}/graphs.json`, JSON.stringify(graphs, null, 2));
  await writeFile(`${outDir}/bank.json`, JSON.stringify(bank, null, 2));

  // Answer-position distribution — the defect that makes the legacy bank guessable.
  const byPosition = [0, 0, 0, 0];
  for (const q of bank) byPosition[q.correctIndex]++;

  const lenOf = (s) => s.length;
  let correctLen = 0;
  let distractorLen = 0;
  let distractorCount = 0;
  for (const q of bank) {
    correctLen += lenOf(q.correctText);
    q.options.forEach((o, k) => {
      if (k !== q.correctIndex) { distractorLen += lenOf(o); distractorCount++; }
    });
  }

  const report = {
    counts: { items: bank.length, topics: Object.keys(topics).length, graphs: Object.keys(graphs).length },
    byModule: bank.reduce((acc, q) => ({ ...acc, [q.module]: (acc[q.module] ?? 0) + 1 }), {}),
    answerPosition: {
      A: byPosition[0], B: byPosition[1], C: byPosition[2], D: byPosition[3],
      pctB: +((byPosition[1] / bank.length) * 100).toFixed(1),
    },
    optionLength: {
      meanCorrect: +(correctLen / bank.length).toFixed(1),
      meanDistractor: +(distractorLen / distractorCount).toFixed(1),
      ratio: +((correctLen / bank.length) / (distractorLen / distractorCount)).toFixed(2),
    },
    graphLinked: bank.filter((q) => q.graph).length,
  };
  await writeFile(`${outDir}/report.json`, JSON.stringify(report, null, 2));

  console.log(`extracted -> ${outDir}`);
  console.log(JSON.stringify(report, null, 2));
}

main().catch((err) => { console.error(err); process.exit(1); });
