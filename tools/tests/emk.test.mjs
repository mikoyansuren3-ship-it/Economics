import { test } from 'node:test';
import assert from 'node:assert/strict';

/**
 * emk builds DOM nodes, so these run against a tiny stub rather than pulling in a DOM
 * library. The stub only has to support what dom.js touches.
 */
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

// dom.js uses `child instanceof Node` to decide whether to wrap a value in a text node.
globalThis.Node = class Node {};
Object.setPrototypeOf(El.prototype, globalThis.Node.prototype);
Object.setPrototypeOf(TextNode.prototype, globalThis.Node.prototype);

globalThis.document = {
  createElement: (tag) => new El(tag),
  createElementNS: (_ns, tag) => new El(tag),
  createTextNode: (v) => new TextNode(v),
};

const { emk, emkText } = await import('../../site/js/lib/emk.js');

/** Flatten to text, and collect the tag of every element with a class. */
function render(src) {
  const nodes = emk(src);
  const root = new El('span');
  nodes.forEach((n) => root.appendChild(n));
  return root;
}

const text = (src) => render(src).textContent;

function classesIn(node, acc = []) {
  for (const child of node.children ?? []) {
    if (child.attrs?.class) acc.push(child.attrs.class);
    classesIn(child, acc);
  }
  return acc;
}

/* ------------------------------------------------------------ currency -- */

test('a price is never treated as the start of a math span', () => {
  // This is the shape that appears in hundreds of content strings. Treating the text
  // between two prices as maths renders "160 fixed + 2 x" in mono and bolds "fixed".
  const src = 'TC = $160 fixed + 2 × $80 of wages = $320 for the day.';
  assert.equal(text(src), src);
  assert.equal(classesIn(render(src)).filter((c) => c.includes('emk-math')).length, 0);
});

test('several prices in one sentence all survive', () => {
  const src = 'At ATC $3 the firm makes $100; at $5 it breaks even; at $7 it loses $100.';
  assert.equal(text(src), src);
});

test('a lone price is literal', () => {
  assert.equal(text('The ceiling is $6.'), 'The ceiling is $6.');
  assert.equal(text('$16,000'), '$16,000');
});

/* ---------------------------------------------------------------- math -- */

test('an authored math span still renders as maths', () => {
  const out = render('$MC = MR$ is the golden rule.');
  assert.ok(classesIn(out).some((c) => c.includes('emk-math')), 'a math span was produced');
  assert.match(out.textContent, /^MC = MR is the golden rule\.$/);
});

test('a math span may contain prices without closing early', () => {
  const out = render('$CS = 1/2 times 4,000 times $8 = $16,000$');
  assert.ok(classesIn(out).some((c) => c.includes('emk-math')));
  // The outer delimiters are consumed; the prices inside keep their dollar signs.
  assert.equal(out.textContent, 'CS = 1/2 × 4,000 × $8 = $16,000');
});

test('an escaped currency sign inside a math span is unescaped', () => {
  // Formulas about money carry escaped dollars so the price does not close the span early.
  // Without escape handling inside the span, the backslash reached the page.
  assert.equal(text('$\\$5Q = \\$2,000,000$'), '$5Q = $2,000,000');
  assert.equal(text('breaks even where $\\$25Q = \\$2,000,000 + \\$20Q$ holds'),
    'breaks even where $25Q = $2,000,000 + $20Q holds');
});

test('cost abbreviations stay upright and single letters stay italic', () => {
  const out = render('$P >= AVC$');
  const classes = classesIn(out);
  assert.ok(classes.some((c) => c.includes('emk-abbr')), 'AVC is an abbreviation, not a product');
  assert.ok(classes.some((c) => c.includes('emk-var')), 'P is a variable');
  assert.equal(out.textContent, 'P ≥ AVC');
});

test('curve subscripts render, because the instructor grades the notation', () => {
  assert.equal(text('$D_1 -> D_2$'), 'D1 → D2');
  assert.equal(text('$S_1$ shifts to $S_2$'), 'S1 shifts to S2');
});

test('starred equilibrium values render', () => {
  assert.equal(text('$P*$ and $Q*$'), 'P∗ and Q∗');
});

test('a starred value can also carry a subscript, written either way round', () => {
  // The course writes the starting equilibrium as both "P star one" and "P1 star". Accepting
  // only one order rendered the other's underscore literally, and the page still drew.
  assert.equal(text('$P*_1$'), 'P∗1');
  assert.equal(text('$P_1*$'), 'P∗1');
  assert.equal(text('$Q*_2 -> Q*_1$'), 'Q∗2 → Q∗1');
});

test('fractions stack', () => {
  const out = render('$MC = frac(Delta TC, Delta Q)$');
  assert.ok(classesIn(out).some((c) => c.includes('emk-frac')));
  assert.match(out.textContent, /ΔTC/);
  assert.match(out.textContent, /ΔQ/);
});

test('symbol words become symbols', () => {
  assert.equal(text('$Delta Q times 2 div 4 >= inf$'), 'ΔQ × 2 ÷ 4 ≥ ∞');
});

/* ------------------------------------------------------------- inline -- */

test('bold, italic and mono', () => {
  const out = render('**right** is _not_ `up`');
  assert.equal(out.textContent, 'right is not up');
  const tags = out.children.map((c) => c.tag);
  assert.ok(tags.includes('strong'));
  assert.ok(tags.includes('em'));
  assert.ok(tags.includes('code'));
});

test('arrows in prose', () => {
  assert.equal(text('cost falls -> supply rises'), 'cost falls → supply rises');
  assert.equal(text('a => b'), 'a ⇒ b');
});

test('escapes produce literals', () => {
  assert.equal(text('A \\$6 ceiling'), 'A $6 ceiling');
  assert.equal(text('\\*not bold\\*'), '*not bold*');
  assert.equal(text('a \\_ b'), 'a _ b');
});

test('an unmatched delimiter is left alone rather than swallowing the rest', () => {
  assert.equal(text('cost is $ and rising'), 'cost is $ and rising');
  assert.equal(text('**unclosed bold'), '**unclosed bold');
});

test('emkText strips markup for aria labels', () => {
  assert.equal(emkText('**Total cost** is $TC = FC + VC$'), 'Total cost is TC = FC + VC');
});

/* ------------------------------------------------------- content sweep -- */

test('no authored string in the bank renders differently from its plain text', async () => {
  // A regression net over the real content: any string with no markup in it must come out
  // byte-identical. Catches a parser change quietly mangling prices or punctuation.
  const { readFileSync, readdirSync } = await import('node:fs');
  const dir = new URL('../../site/content/items/', import.meta.url);

  let checked = 0;
  const broken = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json') && !f.startsWith('_'))) {
    const data = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    const walk = (v) => {
      if (typeof v === 'string') {
        // Only strings with no intentional markup should round-trip exactly.
        if (/\*\*|`|\[\[|\(\(|->|=>|\\/.test(v)) return;
        const hasMathSpan = /\$(?![\d\s])/.test(v);
        if (hasMathSpan) return;
        checked++;
        if (emkText(v) !== v) broken.push(v.slice(0, 90));
      } else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object') Object.values(v).forEach(walk);
    };
    walk(data.items);
  }

  assert.ok(checked > 1000, `sweep should cover the bank, checked ${checked}`);
  assert.deepEqual(broken.slice(0, 5), [], `${broken.length} strings render differently`);
});
