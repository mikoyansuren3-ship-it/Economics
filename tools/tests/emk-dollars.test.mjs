import { test } from 'node:test';
import assert from 'node:assert/strict';

/**
 * The dollar-sign lint, and the cases it exists to catch.
 *
 * Half of these fixtures are deliberately broken. A lint that has only ever been run against
 * clean content is not evidence of anything, so each rule is aimed at a string that should
 * trip it as well as at one that should not.
 */

const { lintEmk, checkOne } = await import('../lint-emk.mjs');

const kinds = (src) => checkOne(src).map((p) => p.kind);

/* --------------------------------------------------------- the real bank -- */

test('every authored string in items and lessons passes', async () => {
  const result = await lintEmk();
  assert.deepEqual(
    result.problems.slice(0, 10).map((p) => `${p.where}: ${p.kind} — ${p.detail}`),
    [],
    `${result.errors} dollar-sign problems`,
  );
  // Guard the guard: if the walk stops reaching content, the clean result means nothing.
  assert.ok(result.stringsWithDollars > 1000, `swept ${result.stringsWithDollars} strings`);
  assert.ok(result.mathSpans > 500, `saw ${result.mathSpans} math spans`);
});

/* ------------------------------------------------------ prices are fine -- */

test('bare currency is a literal, not a delimiter', () => {
  // The items convention. This is the string from the bug report.
  assert.deepEqual(kinds('a demand intercept of $18, P* = $10 and Q* = 4,000'), []);
  assert.deepEqual(kinds('TC = $160 + 2 x $80 = $320'), []);
  assert.deepEqual(kinds('The ceiling is $6.'), []);
  assert.deepEqual(kinds('$16,000'), []);
});

test('escaped currency is a literal', () => {
  // The lessons convention.
  assert.deepEqual(kinds('At \\$10 buyers want 4,000 hats.'), []);
  assert.deepEqual(kinds('\\$18 − \\$10 = \\$8'), []);
});

test('a lone trailing dollar sign is left alone', () => {
  assert.deepEqual(kinds('cost is $ and rising'), []);
});

/* ------------------------------------------------- genuine maths is fine -- */

test('real math spans pass', () => {
  assert.deepEqual(kinds('$MC = MR$ is the golden rule.'), []);
  assert.deepEqual(kinds('$P*$ = \\$10 and $Q*$ = 4,000'), []);
  assert.deepEqual(kinds('$Ed = frac(Delta QD div avg QD, Delta P div avg P)$'), []);
  assert.deepEqual(kinds('$CS = 1/2 times 4,000 times $8 = $16,000$'), []);
});

/* ------------------------------------------------------- what it catches -- */

test('an opener with no closer is caught', () => {
  // The shape that would actually break: a stray `$` before a letter.
  assert.deepEqual(kinds('the firm earns $M per year'), ['unpaired-math-delimiter']);
});

test('a pair that swallows a sentence is caught', () => {
  // Two stray openers pair up with each other and eat everything between them.
  const src = 'the firm earns $M in revenue and pays $N in wages, so profit is the difference.';
  assert.ok(kinds(src).includes('math-span-holds-prose') || kinds(src).includes('math-span-too-long'));
});

test('a pair that swallows a paragraph is caught by length', () => {
  const src = `revenue of $M ${'and more prose '.repeat(8)}wages of $N`;
  assert.deepEqual(kinds(src), ['math-span-too-long']);
});

test('sentence punctuation inside a span is caught', () => {
  assert.deepEqual(kinds('costs $X: the firm pays $Y'), ['math-span-holds-prose']);
});

test('the escape is what makes the difference', () => {
  // Same sentence, escaped — and the rule stops firing. This is the fix the lint asks for.
  assert.deepEqual(kinds('the firm earns \\$M per year'), []);
});
