#!/usr/bin/env node
/**
 * Insert widget blocks into lesson articles.
 *
 * The articles were written before these diagrams existed, so a few lessons that should
 * carry one do not. Rather than hand-editing generated content files, this places each
 * widget after a named anchor block and is idempotent — running it twice does nothing.
 *
 * Usage: node tools/place-widgets.mjs [--check]
 */

import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(ROOT, 'site/content/lessons');

/**
 * Match the nth block of a given type and return the offset just past it.
 *
 * The authoring pass emitted two formats — some files put a block on one line, others spread
 * it over several — so the block's end is found by matching braces rather than by a regex
 * that would have to guess. String literals are skipped so a brace inside prose cannot end
 * the scan early.
 */
function afterBlock(type, occurrence = 1) {
  return (body) => {
    const opener = new RegExp(`\\{\\s*t: '${type}'[,\\s]`, 'g');
    let seen = 0;

    for (const match of body.matchAll(opener)) {
      if (++seen !== occurrence) continue;

      let depth = 0;
      let quote = null;
      let escaped = false;

      for (let i = match.index; i < body.length; i++) {
        const c = body[i];
        if (quote) {
          if (escaped) escaped = false;
          else if (c === '\\') escaped = true;
          else if (c === quote) quote = null;
          continue;
        }
        if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
        if (c === '{' || c === '[') depth++;
        else if (c === '}' || c === ']') {
          depth--;
          if (depth === 0) {
            // Step past the block's own trailing comma and newline.
            let end = i + 1;
            if (body[end] === ',') end++;
            if (body[end] === '\n') end++;
            return end;
          }
        }
      }
    }
    return -1;
  };
}

/**
 * Each placement names the lesson, the widget, and the block it should follow. Anchoring on
 * structure rather than an absolute index means a re-authored article moves the diagram with
 * its explanation instead of stranding it.
 */
const PLACEMENTS = [
  {
    unit: 'elasticity',
    lesson: 'elasticity-extremes',
    widget: 'elasticity-explorer',
    after: afterBlock('key'),
    why: 'elasticity varying along one line is the point of the lesson and cannot be shown statically',
  },
  {
    unit: 'elasticity',
    lesson: 'total-revenue-test',
    widget: 'elasticity-explorer',
    after: afterBlock('chain'),
    why: 'the revenue hill peaks exactly where elasticity is 1',
  },
  {
    unit: 'costs',
    lesson: 'the-averages',
    widget: 'cost-curves',
    after: afterBlock('key'),
    why: 'the identity AFC + AVC = ATC becomes checkable rather than assertable',
  },
  {
    unit: 'costs',
    lesson: 'curve-shapes',
    widget: 'cost-curves',
    after: afterBlock('key'),
    why: 'the crossings move when the table changes',
  },
];

const check = process.argv.includes('--check');
let inserted = 0;
const report = [];

/** Slice out one lesson's array body so a placement cannot leak into a neighbour. */
function lessonBounds(src, lesson) {
  const start = src.indexOf(`'${lesson}': [`);
  if (start === -1) return null;
  let depth = 0;
  for (let i = src.indexOf('[', start); i < src.length; i++) {
    if (src[i] === '[') depth++;
    else if (src[i] === ']') {
      depth--;
      if (depth === 0) return { start, end: i };
    }
  }
  return null;
}

const byUnit = {};
for (const p of PLACEMENTS) (byUnit[p.unit] ??= []).push(p);

for (const [unit, placements] of Object.entries(byUnit)) {
  const path = resolve(DIR, `${unit}.js`);
  let src = await readFile(path, 'utf8');

  for (const p of placements) {
    const bounds = lessonBounds(src, p.lesson);
    if (!bounds) { report.push(`SKIP ${p.unit}/${p.lesson} — lesson not found`); continue; }

    const body = src.slice(bounds.start, bounds.end);
    if (body.includes(`id: '${p.widget}'`)) {
      report.push(`ok   ${p.unit}/${p.lesson} — ${p.widget} already placed`);
      continue;
    }

    const offset = p.after(body);
    if (offset === -1) { report.push(`SKIP ${p.unit}/${p.lesson} — anchor not found`); continue; }

    const at = bounds.start + offset;
    const indent = '    ';
    const block = `${indent}{ t: 'widget', id: '${p.widget}' },\n`;
    src = src.slice(0, at) + block + src.slice(at);
    inserted++;
    report.push(`ADD  ${p.unit}/${p.lesson} — ${p.widget}`);
  }

  if (!check) await writeFile(path, src);
}

console.log(report.join('\n'));
console.log(`\n${inserted} inserted${check ? ' (check only, nothing written)' : ''}`);
