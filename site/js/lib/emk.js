/**
 * emk — the inline markup used by every piece of authored content.
 *
 * Content is never raw HTML. Authors write a small marked-up string and this returns DOM
 * nodes, so there is no innerHTML anywhere in the content path and nothing to escape.
 *
 *   **bold**        _italic_        `mono`        $math$
 *   [[2]]           answer slot (cloze items)
 *   ((skill|text))  glossary chip linking to a skill
 *   ->  =>          arrows
 *   \*  \_  \$  \[  literals
 *
 * Inside $...$ the notation follows the course's own conventions: multi-letter cost and
 * revenue abbreviations (MC, ATC, QD) stay upright because they are names, not products of
 * variables; single letters are italic because they are variables. D_1 / S_2 subscripts are
 * McGlasson's required curve notation and are graded, so they render properly rather than
 * as literal underscores.
 */

import { h } from './dom.js';

/** Abbreviations that are names, not products — never italicised. */
const UPRIGHT = new Set([
  'MC', 'ATC', 'AVC', 'AFC', 'TC', 'FC', 'VC', 'TFC', 'TVC',
  'TR', 'MR', 'AR', 'QD', 'QS', 'CS', 'PS', 'TS', 'DWL',
  'LRATC', 'SRATC', 'MP', 'AP', 'MPL', 'Ed', 'Ei', 'Exy',
]);

const SYMBOL = {
  Delta: 'Δ', delta: 'δ', inf: '∞',
  '>=': '≥', '<=': '≤', '!=': '≠', '~=': '≈',
  times: '×', div: '÷', pct: '%',
  '->': '→', '=>': '⇒', '<-': '←',
};

/**
 * Parse an emk string into an array of DOM nodes.
 *
 * @param {string} src
 * @param {object} [opts]
 * @param {(n:number)=>Node} [opts.slot] renderer for [[n]] answer slots
 * @param {(skill:string,text:string)=>Node} [opts.chip] renderer for ((skill|text)) chips
 */
export function emk(src, opts = {}) {
  if (src == null) return [];
  const out = [];
  let buffer = '';

  const flush = () => {
    if (buffer) { out.push(document.createTextNode(buffer)); buffer = ''; }
  };

  let i = 0;
  while (i < src.length) {
    const c = src[i];

    // Escapes win over everything.
    if (c === '\\' && i + 1 < src.length) { buffer += src[i + 1]; i += 2; continue; }

    if (c === '*' && src[i + 1] === '*') {
      const end = src.indexOf('**', i + 2);
      if (end > -1) {
        flush();
        out.push(h('strong', {}, ...emk(src.slice(i + 2, end), opts)));
        i = end + 2; continue;
      }
    }

    // Underscores are emphasis between words and a subscript inside one. Curve names like
    // `S_private` and `S_social` appear in prose, and treating the first as an opener
    // italicises everything up to the second.
    // A run of two or more underscores is a fill-in-the-blank ("price ___"), not emphasis.
    if (c === '_' && src[i + 1] === '_') {
      const run = /^_+/.exec(src.slice(i))[0];
      buffer += run;
      i += run.length;
      continue;
    }

    if (c === '_' && !/[A-Za-z0-9]/.test(src[i - 1] ?? '') && !/\s/.test(src[i + 1] ?? '')) {
      const end = findEmphasisClose(src, i + 1);
      if (end > -1) {
        flush();
        out.push(h('em', {}, ...emk(src.slice(i + 1, end), opts)));
        i = end + 1; continue;
      }
    }

    if (c === '`') {
      const end = src.indexOf('`', i + 1);
      if (end > -1) {
        flush();
        out.push(h('code.emk-mono', {}, src.slice(i + 1, end)));
        i = end + 1; continue;
      }
    }

    // `$` opens a math span only when it is not a currency amount. Prices are by far the
    // most common thing in this content — "TC = $160 + 2 x $80 = $320" appears in hundreds
    // of strings — and treating the text between two prices as math mangles it. Currency is
    // always a dollar sign directly followed by a digit; an authored math span always
    // starts with a letter or a bracket.
    if (c === '$' && !/[\d\s]/.test(src[i + 1] ?? '')) {
      const end = closeOfMath(src, i + 1);
      if (end > -1) {
        flush();
        out.push(math(src.slice(i + 1, end)));
        i = end + 1; continue;
      }
    }

    if (c === '[' && src[i + 1] === '[') {
      const end = src.indexOf(']]', i + 2);
      if (end > -1) {
        flush();
        const n = parseInt(src.slice(i + 2, end), 10);
        out.push(opts.slot ? opts.slot(n) : h('span.emk-slot', { 'data-slot': n }, ' '));
        i = end + 2; continue;
      }
    }

    if (c === '(' && src[i + 1] === '(') {
      const end = src.indexOf('))', i + 2);
      if (end > -1) {
        flush();
        const [skill, text = skill] = src.slice(i + 2, end).split('|');
        out.push(opts.chip ? opts.chip(skill, text) : h('span.emk-term', { 'data-skill': skill }, text));
        i = end + 2; continue;
      }
    }

    // Bare arrows in prose.
    const pair = src.slice(i, i + 2);
    if (pair === '->' || pair === '=>') { buffer += SYMBOL[pair]; i += 2; continue; }

    buffer += c;
    i++;
  }

  flush();
  return out;
}

/** Convenience: parse into a wrapper element. */
export function emkEl(src, tag = 'span', opts = {}) {
  return h(tag, {}, ...emk(src, opts));
}

/** Plain-text rendering, for aria-labels and for lint rules that check hint leakage. */
export function emkText(src) {
  const frag = h('span', {}, ...emk(src));
  return frag.textContent;
}

/**
 * Find the `$` that closes a math span.
 *
 * A math span may legitimately contain currency — `$CS = 1/2 times 4,000 times $8 = $16,000$`
 * — so the closing delimiter is the next `$` that is NOT itself the start of a price.
 */
function closeOfMath(src, from) {
  for (let i = from; i < src.length; i++) {
    if (src[i] !== '$') continue;
    if (/\d/.test(src[i + 1] ?? '')) continue;   // a price inside the span
    return i;
  }
  return -1;
}

/**
 * The `_` that closes emphasis: preceded by a non-space, and not followed by a word
 * character — so `S_social` cannot accidentally terminate a span opened earlier.
 */
function findEmphasisClose(src, from) {
  for (let i = from; i < src.length; i++) {
    if (src[i] === '\n') return -1;
    if (src[i] !== '_') continue;
    if (/\s/.test(src[i - 1] ?? '')) continue;
    if (/[A-Za-z0-9]/.test(src[i + 1] ?? '')) continue;
    return i;
  }
  return -1;
}

/* ---------------------------------------------------------------- math ---- */

function math(src) {
  return h('span.emk-math', {}, ...mathNodes(src));
}

function mathNodes(src) {
  const out = [];
  let i = 0;
  let buffer = '';

  const flush = () => {
    if (buffer) { out.push(document.createTextNode(buffer)); buffer = ''; }
  };

  while (i < src.length) {
    // Escapes work inside a math span too. A formula about money routinely contains an
    // escaped currency sign — `$\$5Q = \$2,000,000$` — and without this the backslash
    // renders literally.
    if (src[i] === '\\' && i + 1 < src.length) { buffer += src[i + 1]; i += 2; continue; }

    // frac(a,b) — split on the top-level comma so frac(Delta TC, Delta Q) works.
    if (src.startsWith('frac(', i)) {
      const close = matchParen(src, i + 4);
      if (close > -1) {
        const inner = src.slice(i + 5, close);
        const comma = topLevelComma(inner);
        if (comma > -1) {
          flush();
          out.push(h('span.emk-frac', {},
            h('span.emk-num', {}, ...mathNodes(inner.slice(0, comma).trim())),
            h('span.emk-den', {}, ...mathNodes(inner.slice(comma + 1).trim())),
          ));
          i = close + 1; continue;
        }
      }
    }

    // Multi-character symbols before single characters.
    const three = src.slice(i, i + 3);
    const two = src.slice(i, i + 2);
    if (SYMBOL[three] !== undefined) { buffer += SYMBOL[three]; i += 3; continue; }
    if (SYMBOL[two] !== undefined) { buffer += SYMBOL[two]; i += 2; continue; }

    // Word-shaped tokens: abbreviations, named symbols, subscripted curve labels.
    const word = /^[A-Za-z]+/.exec(src.slice(i));
    if (word) {
      const token = word[0];
      if (SYMBOL[token] !== undefined) {
        buffer += SYMBOL[token];
        i += token.length;
        // Delta binds to what it measures: "Delta TC" is written with a space but reads as
        // a single quantity, so drop the gap.
        if ((token === 'Delta' || token === 'delta') && src[i] === ' ') i += 1;
        continue;
      }

      flush();
      let j = i + token.length;

      // Subscript (D_1, S_2) and star (P*, Q*), in either order. The course writes the
      // starting equilibrium both ways — "P star one" and "P1 star" — so `P*_1` and `P_1*`
      // have to mean the same symbol. Accepting only one order left the other rendering a
      // literal underscore, which is the silent kind of wrong: the page still draws.
      let sub = null;
      let star = false;
      for (let moved = true; moved;) {
        moved = false;
        if (!star && src[j] === '*') { star = true; j += 1; moved = true; }
        if (sub === null && src[j] === '_') {
          const digits = /^[0-9]+/.exec(src.slice(j + 1));
          if (digits) { sub = digits[0]; j += 1 + digits[0].length; moved = true; }
        }
      }

      const upright = UPRIGHT.has(token) || token.length > 1;
      const node = h(upright ? 'span.emk-abbr' : 'span.emk-var', {}, token);
      out.push(node);
      if (star) out.push(h('span.emk-star', {}, '∗'));
      if (sub) out.push(h('sub', {}, sub));
      i = j; continue;
    }

    buffer += src[i];
    i++;
  }

  flush();
  return out;
}

function matchParen(src, openIndex) {
  let depth = 0;
  for (let i = openIndex; i < src.length; i++) {
    if (src[i] === '(') depth++;
    else if (src[i] === ')') { depth--; if (depth === 0) return i; }
  }
  return -1;
}

function topLevelComma(src) {
  let depth = 0;
  for (let i = 0; i < src.length; i++) {
    if (src[i] === '(') depth++;
    else if (src[i] === ')') depth--;
    else if (src[i] === ',' && depth === 0) return i;
  }
  return -1;
}
