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

    if (c === '_') {
      const end = findClose(src, i + 1, '_');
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

    if (c === '$') {
      const end = src.indexOf('$', i + 1);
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
 * `_` is also a subscript marker inside math, and prose sometimes contains a lone
 * underscore. Only treat it as emphasis if a close appears before the next whitespace run.
 */
function findClose(src, from, ch) {
  const end = src.indexOf(ch, from);
  if (end === -1) return -1;
  if (src.slice(from, end).includes('\n')) return -1;
  return end;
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
      if (SYMBOL[token] !== undefined) { buffer += SYMBOL[token]; i += token.length; continue; }

      flush();
      let j = i + token.length;

      // Subscript: D_1, S_2, P_1
      let sub = null;
      if (src[j] === '_') {
        const digits = /^[0-9]+/.exec(src.slice(j + 1));
        if (digits) { sub = digits[0]; j += 1 + digits[0].length; }
      }

      // Star: P*, Q*, q*
      let star = false;
      if (src[j] === '*') { star = true; j += 1; }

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
