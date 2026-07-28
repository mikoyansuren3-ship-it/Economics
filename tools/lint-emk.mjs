#!/usr/bin/env node
/**
 * Dollar-sign lint for authored content.
 *
 * `$` is overloaded: it opens a math span in emk, and it is also the most common literal
 * character in a course full of prices. The two content sets resolve that differently, and
 * both are legitimate:
 *
 *   items/*.json    bare currency — "P* = $10". emk's guard (a `$` followed by a digit or a
 *                   space is never an opener) keeps these out of the math parser.
 *   lessons/*.js    escaped currency — "P* = \$10", so that genuine spans like $P*$ and
 *                   $MC = MR$ can sit in the same sentence as a price.
 *
 * What must hold in both is the same: every `$` is either a literal or half of a matched
 * pair, and no pair ever closes so far away that it has swallowed prose. That is what this
 * checks. The failure it exists to prevent is silent — a stray opener eats the text up to the
 * next `$` and the page still renders, just wrong.
 *
 * The span list comes from the real parser rather than a copy of its rules, so the lint
 * cannot drift away from emk. A local scanner mirrors those rules to report positions, and
 * disagreeing with the parser is itself a failure.
 *
 * Usage: node tools/lint-emk.mjs [--quiet]     exit 1 on any error
 */

import { readdir, readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ITEMS = resolve(ROOT, 'site/content/items');
const LESSONS = resolve(ROOT, 'site/content/lessons');

/** Longest genuine span in the bank is 49 chars ("Ed = frac(Delta QD div avg QD, ...)"). */
const MAX_SPAN = 80;

/** Never appear inside authored maths, and all of them are strong markers of running prose. */
const PROSE_MARKERS = /[;:?!"\n]/;

/**
 * The only all-lowercase words that belong inside a math span — emk's operator names.
 *
 * Every other token the authored maths uses carries a capital: the abbreviations (ATC, MC,
 * QD, LRATC), the named quantities (Profit, Income) and the coefficient forms (aQ, bQ). That
 * asymmetry is the tell. Prose smuggled into a span by a stray delimiter is almost all
 * lowercase — "M in revenue and pays " — so a lowercase word that is not an operator means
 * the span has eaten a sentence. Verified against all 1,000 genuine spans in the lessons:
 * the only lowercase words any of them contain are these seven.
 */
const MATH_WORDS = new Set(['times', 'div', 'pct', 'frac', 'avg', 'delta', 'inf']);

/** Fields that are rendered as plain text, not through emk (player.js numericArea). */
const NOT_EMK = new Set(['prefix', 'unit']);

/* ------------------------------------------------------------------ dom -- */

/** emk builds DOM nodes; this is the smallest stub that dom.js is happy with. */
class El {
  constructor(tag) { this.tag = tag; this.children = []; this.attrs = {}; this.style = {}; }
  setAttribute(k, v) { this.attrs[k] = v; }
  appendChild(n) { this.children.push(n); return n; }
  get textContent() {
    return this.children.map((c) => (c.nodeValue !== undefined ? c.nodeValue : c.textContent)).join('');
  }
  get className() { return this.attrs.class ?? ''; }
  set className(v) { this.attrs.class = v; }
  set id(v) { this.attrs.id = v; }
}
class TextNode {
  constructor(nodeValue) { this.nodeValue = nodeValue; }
  get textContent() { return this.nodeValue; }
}
globalThis.Node = class Node {};
Object.setPrototypeOf(El.prototype, globalThis.Node.prototype);
Object.setPrototypeOf(TextNode.prototype, globalThis.Node.prototype);
globalThis.document = {
  createElement: (tag) => new El(tag),
  createElementNS: (_ns, tag) => new El(tag),
  createTextNode: (v) => new TextNode(v),
};

const { emk } = await import(resolve(ROOT, 'site/js/lib/emk.js'));

/** The math spans the real parser produces for a string. */
function renderedSpans(src) {
  const root = new El('span');
  emk(src).forEach((n) => root.appendChild(n));
  const found = [];
  (function walk(node) {
    for (const child of node.children ?? []) {
      if (child.attrs?.class?.includes('emk-math')) found.push(child.textContent);
      else walk(child);
    }
  }(root));
  return found;
}

/* -------------------------------------------------------------- scanner -- */

/**
 * Classify every `$` in a string using emk's own rules, so the lint can say *where* a
 * problem is. Mirrors emk.js: a backslash escapes the next character, a `$` followed by a
 * digit or a space is a literal, and a span closes at the next `$` that is not a price.
 */
function scanDollars(src) {
  const spans = [];
  const unpaired = [];
  let i = 0;

  while (i < src.length) {
    if (src[i] === '\\' && i + 1 < src.length) { i += 2; continue; }
    if (src[i] !== '$') { i++; continue; }

    // emk's currency guard: `$10`, `$ `, and a trailing `$` never open a span.
    if (/[\d\s]/.test(src[i + 1] ?? '')) { i++; continue; }

    let close = -1;
    for (let j = i + 1; j < src.length; j++) {
      if (src[j] === '$' && !/\d/.test(src[j + 1] ?? '')) { close = j; break; }
    }
    if (close === -1) { unpaired.push(i); i++; continue; }

    spans.push({ at: i, text: src.slice(i + 1, close) });
    i = close + 1;
  }

  return { spans, unpaired };
}

/* ---------------------------------------------------------------- walk -- */

/** Every rule, for one string. Pure, so the tests can aim each rule at a fixture. */
export function checkOne(src, where = '<string>') {
  const found = [];
  if (!src.includes('$')) return found;

  const { spans, unpaired } = scanDollars(src);

  // The requested rule, stated precisely: strip the escapes, and every `$` that emk would
  // treat as a delimiter has to pair up. A price is a literal, not half of a pair.
  for (const at of unpaired) {
    found.push({
      where,
      kind: 'unpaired-math-delimiter',
      detail: `'$' at ${at} opens a math span that never closes — escape it as \\$ if it is a price`,
      src,
    });
  }

  for (const span of spans) {
    const stray = (span.text.match(/\b[a-z]{2,}\b/g) ?? []).filter((w) => !MATH_WORDS.has(w));

    if (span.text.length > MAX_SPAN) {
      found.push({
        where,
        kind: 'math-span-too-long',
        detail: `${span.text.length} chars from the '$' at ${span.at} — a delimiter pair has almost certainly swallowed prose`,
        src,
      });
    } else if (stray.length || PROSE_MARKERS.test(span.text)) {
      found.push({
        where,
        kind: 'math-span-holds-prose',
        detail: stray.length
          ? `span ${JSON.stringify(span.text)} contains the word${stray.length > 1 ? 's' : ''} ${stray.map((w) => `"${w}"`).join(', ')} — a '$' meant as a price has opened a math span`
          : `span ${JSON.stringify(span.text)} reads as prose, not maths`,
        src,
      });
    }
  }

  // The scanner and the parser must agree. If they ever stop agreeing, emk changed and this
  // lint is no longer checking what it claims to.
  const actual = renderedSpans(src);
  if (actual.length !== spans.length) {
    found.push({
      where,
      kind: 'lint-out-of-step-with-parser',
      detail: `emk rendered ${actual.length} math spans, the lint predicted ${spans.length}`,
      src,
    });
  }

  return found;
}

const problems = [];
let checked = 0;
let spansSeen = 0;

function checkString(where, src) {
  if (!src.includes('$')) return;
  checked++;
  spansSeen += renderedSpans(src).length;
  problems.push(...checkOne(src, where));
}

function walk(value, path) {
  if (typeof value === 'string') checkString(path, value);
  else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
  else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      if (NOT_EMK.has(key)) continue;
      walk(v, `${path}.${key}`);
    }
  }
}

/* ------------------------------------------------------------------ run -- */

export async function lintEmk() {
  problems.length = 0;
  checked = 0;
  spansSeen = 0;

  const itemFiles = (await readdir(ITEMS)).filter((f) => f.endsWith('.json') && !f.startsWith('_'));
  for (const file of itemFiles) {
    walk(JSON.parse(await readFile(resolve(ITEMS, file), 'utf8')), file);
  }

  const lessonFiles = (await readdir(LESSONS)).filter((f) => f.endsWith('.js'));
  for (const file of lessonFiles) {
    const mod = await import(resolve(LESSONS, file));
    walk(mod.LESSONS ?? mod.default ?? mod, file);
  }

  return {
    files: itemFiles.length + lessonFiles.length,
    stringsWithDollars: checked,
    mathSpans: spansSeen,
    errors: problems.length,
    problems,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const result = await lintEmk();

  if (!process.argv.includes('--quiet')) {
    const byKind = result.problems.reduce((a, p) => ({ ...a, [p.kind]: (a[p.kind] ?? 0) + 1 }), {});
    console.log(JSON.stringify({
      files: result.files,
      stringsWithDollars: result.stringsWithDollars,
      mathSpans: result.mathSpans,
      errors: result.errors,
      errorsByKind: byKind,
    }, null, 2));
  }

  if (result.errors) {
    console.log('\nFirst 25 errors:');
    for (const p of result.problems.slice(0, 25)) {
      console.log(`  ${p.where}\n    ${p.kind} — ${p.detail}\n    ${JSON.stringify(p.src.slice(0, 110))}`);
    }
  }

  process.exit(result.errors ? 1 : 0);
}
