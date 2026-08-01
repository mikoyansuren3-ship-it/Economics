#!/usr/bin/env node
/**
 * Remove `flag` blocks from the lesson articles.
 *
 * A `flag` block is the amber "Error in the source" callout. Removing them by hand across
 * six generated files is error-prone, and the blocks are written in two different formats
 * (single-line and multi-line), so the end of each one is found by matching braces rather
 * than by a regex that would have to guess.
 *
 * Usage: node tools/strip-flags.mjs [--check]
 */

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = resolve(ROOT, 'site/content/lessons');

const check = process.argv.includes('--check');

/**
 * End offset of the object literal starting at `open`, skipping string contents so a brace
 * inside prose cannot terminate the scan early. Includes a trailing comma and newline.
 */
function endOfBlock(src, open) {
  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let i = open; i < src.length; i++) {
    const c = src[i];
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
        let end = i + 1;
        if (src[end] === ',') end++;
        // Consume the rest of the line, including its indentation-only remainder.
        while (src[end] === ' ' || src[end] === '\t') end++;
        if (src[end] === '\n') end++;
        return end;
      }
    }
  }
  return -1;
}

/** Start offset of the line the block opens on, so its indentation goes with it. */
function startOfLine(src, at) {
  const nl = src.lastIndexOf('\n', at);
  return nl === -1 ? 0 : nl + 1;
}

let removed = 0;
const report = [];

for (const file of (await readdir(DIR)).filter((f) => f.endsWith('.js'))) {
  const path = resolve(DIR, file);
  let src = await readFile(path, 'utf8');
  let count = 0;

  for (;;) {
    const match = /\{\s*t: 'flag'[,\s]/.exec(src);
    if (!match) break;

    const open = src.indexOf('{', match.index);
    const end = endOfBlock(src, open);
    if (end === -1) throw new Error(`${file}: unterminated flag block at ${match.index}`);

    src = src.slice(0, startOfLine(src, open)) + src.slice(end);
    count++;
  }

  if (count) {
    removed += count;
    report.push(`${file}: ${count} removed`);
    if (!check) await writeFile(path, src);
  }
}

console.log(report.join('\n') || 'no flag blocks found');
console.log(`\n${removed} removed${check ? ' (check only, nothing written)' : ''}`);
