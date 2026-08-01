#!/usr/bin/env node
/**
 * Build a single self-contained HTML file.
 *
 * The site is authored as native ES modules loaded over HTTP, which is right for the hosted
 * version but cannot run from a `file://` URL — module fetches are blocked by CORS there,
 * and so is the `fetch()` of the question JSON. This produces one file you can put on a USB
 * stick, email to yourself, or open on a plane.
 *
 * The approach is deliberately dumb: resolve the import graph, strip import/export syntax,
 * concatenate in dependency order inside one classic <script>, and inline the JSON content
 * as a preloaded cache. No bundler, no dependencies, nothing to keep up to date.
 *
 * Usage: node tools/build-offline.mjs [--out dist/econ-offline.html]
 */

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = resolve(ROOT, 'site');

const outArg = process.argv.indexOf('--out');
const OUT = resolve(ROOT, outArg > -1 ? process.argv[outArg + 1] : 'dist/econ-offline.html');

/* ------------------------------------------------------ module graph ---- */

const IMPORT_RE = /^\s*import\s+(?:([\w*\s{},$]+)\s+from\s+)?['"]([^'"]+)['"];?\s*$/gm;
const EXPORT_RE = /^\s*export\s+(?=(const|let|var|function|class|async))/gm;
const EXPORT_LIST_RE = /^\s*export\s*\{[^}]*\}\s*;?\s*$/gm;

const seen = new Set();
const ordered = [];

async function visit(file) {
  const abs = resolve(file);
  if (seen.has(abs)) return;
  seen.add(abs);

  const src = await readFile(abs, 'utf8');
  const dir = dirname(abs);

  // Any binding that exists only because of an import clause disappears when the clause is
  // stripped, and the failure is silent: function declarations still hoist, so the page
  // renders its shell and everything *looks* defined while the script has actually aborted
  // partway through. Refuse to build rather than ship that.
  const namespaced = /^\s*import\s+\*\s+as\s+(\w+)\s+from/m.exec(src);
  if (namespaced) {
    throw new Error(
      `${relative(ROOT, abs)} uses "import * as ${namespaced[1]}", which this bundler cannot `
      + 'represent. Use plain named imports and build the namespace object by hand.',
    );
  }

  const aliased = /^\s*import\s*\{[^}]*?\b(\w+)\s+as\s+(\w+)/m.exec(src);
  if (aliased) {
    throw new Error(
      `${relative(ROOT, abs)} renames an import ("${aliased[1]} as ${aliased[2]}"), which this `
      + 'bundler cannot represent. Import the name as published and rename locally if needed.',
    );
  }

  // Depth first, so a module's dependencies are emitted before it.
  for (const match of src.matchAll(IMPORT_RE)) {
    const spec = match[2];
    if (!spec.startsWith('.')) continue;
    await visit(resolve(dir, spec));
  }

  ordered.push({ abs, src });
}

/** Strip module syntax. Everything ends up in one scope, so bindings are already shared. */
function strip(src) {
  return src
    .replace(IMPORT_RE, '')
    .replace(EXPORT_LIST_RE, '')
    .replace(EXPORT_RE, '');
}

/* ----------------------------------------------------------- content ---- */

async function inlineContent() {
  const itemsDir = resolve(SITE, 'content/items');
  const items = {};
  for (const file of (await readdir(itemsDir)).filter((f) => f.endsWith('.json') && !f.startsWith('_'))) {
    const unit = file.replace(/\.json$/, '');
    items[unit] = JSON.parse(await readFile(resolve(itemsDir, file), 'utf8')).items;
  }
  return items;
}

/* -------------------------------------------------------------- build ---- */

const entries = [
  resolve(SITE, 'js/app.js'),
  resolve(SITE, 'js/views.js'),
];
for (const entry of entries) await visit(entry);

const items = await inlineContent();

/**
 * Every module ends up in one scope, so two files declaring the same top-level name is a
 * duplicate declaration. Node's own error says only "Identifier 'X' has already been
 * declared" with no file, which is a poor starting point in a 1 MB concatenation — so the
 * collision is found here, where both filenames are still known.
 */
function topLevelNames(src) {
  const names = new Set();
  // Only column-zero declarations are top level; anything indented is inside something.
  for (const match of src.matchAll(/^(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/gm)) {
    names.add(match[1]);
  }
  for (const match of src.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/gm)) {
    names.add(match[1]);
  }
  return names;
}

const owner = new Map();
const collisions = [];
for (const { abs, src } of ordered) {
  for (const name of topLevelNames(strip(src))) {
    const previous = owner.get(name);
    if (previous) collisions.push({ name, a: relative(SITE, previous), b: relative(SITE, abs) });
    else owner.set(name, abs);
  }
}
if (collisions.length) {
  const lines = collisions.map((c) => `  "${c.name}" — declared in both ${c.a} and ${c.b}`);
  throw new Error(
    `top-level name collisions would break the single-scope bundle:\n${lines.join('\n')}\n\n`
    + 'Rename one of each pair, or move the shared value into a module both import.',
  );
}

const bundle = ordered
  .map(({ abs, src }) => `\n/* ===== ${relative(SITE, abs)} ===== */\n${strip(src)}`)
  .join('\n');

const html = await readFile(resolve(SITE, 'index.html'), 'utf8');

const css = (await Promise.all(
  ['tokens.css', 'app.css', 'plot.css'].map((f) => readFile(resolve(SITE, 'assets/css', f), 'utf8')),
)).join('\n');

/**
 * Two shims make the bundled code work unchanged:
 *  - `fetch` of a content path is answered from the inlined cache.
 *  - dynamic `import()` of a lesson module is answered from a registry the bundle populates.
 * Both keep app.js identical between the hosted and offline builds.
 */
const shim = `
const __ITEMS__ = ${JSON.stringify(items)};
const __REAL_FETCH__ = typeof fetch === 'function' ? fetch.bind(globalThis) : null;
globalThis.fetch = function (input, init) {
  const url = String(input);
  const hit = /content\\/items\\/([a-z]+)\\.json$/.exec(url);
  if (hit && __ITEMS__[hit[1]]) {
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ v: 2, unit: hit[1], items: __ITEMS__[hit[1]] }),
    });
  }
  if (!__REAL_FETCH__) return Promise.reject(new Error('offline build: ' + url));
  return __REAL_FETCH__(input, init);
};
`;

const lessonsDir = resolve(SITE, 'content/lessons');
const lessonFiles = (await readdir(lessonsDir)).filter((f) => f.endsWith('.js'));
const lessonSources = [];
for (const file of lessonFiles) {
  const unit = file.replace(/\.js$/, '');
  const src = strip(await readFile(resolve(lessonsDir, file), 'utf8'));
  // Each lessons module exports `LESSONS`; rename per unit and register it.
  lessonSources.push(
    `/* ===== content/lessons/${file} ===== */\n`
    + `${src.replace(/\bLESSONS\b/, `LESSONS_${unit}`)}\n`
    + `__LESSONS__[${JSON.stringify(unit)}] = LESSONS_${unit};\n`,
  );
}

const lessonShim = `
const __LESSONS__ = {};
${lessonSources.join('\n')}
`;

// app.js reaches lessons through a dynamic import; point it at the registry instead.
const patched = bundle.replace(
  /const mod = await import\(`\.\.\/content\/lessons\/\$\{unitId\}\.js`\);\s*\n\s*lessonCache\.set\(unitId, mod\.LESSONS \?\? \{\}\);/,
  () => 'lessonCache.set(unitId, __LESSONS__[unitId] ?? {});',
);

if (patched === bundle) {
  console.warn('warning: lesson import site not found — the offline build may not load articles');
}

// Replacements are passed as functions, never as strings. In a string replacement `$&`,
// `$'` and friends are substitution patterns, and this content is full of dollar signs —
// `$TFC$',` contains `$'`, which would splice the tail of the document into the middle of
// the script and produce a bundle that fails to parse.
const offline = html
  .replace(/<link rel="stylesheet" href="assets\/css\/[^"]+">\s*/g, '')
  .replace(/<link rel="preconnect"[^>]*>\s*/g, '')
  .replace(/<link rel="stylesheet" media="print"[\s\S]*?>\s*/g, '')
  .replace('</head>', () => `<style>\n${css}\n</style>\n</head>`)
  .replace(
    /<script type="module">[\s\S]*?<\/script>/,
    () => `<script>\n${shim}\n${lessonShim}\n${patched}\n${bootTail()}\n</script>`,
  );

// Verify the emitted script actually parses. A bundle that fails to parse renders its
// shell and then silently does nothing, which looks like a content problem rather than a
// build problem and is miserable to chase.
const emitted = /<script>([\s\S]*?)<\/script>/.exec(offline);
if (!emitted) throw new Error('no script block in the generated file');
try {
  // eslint-disable-next-line no-new-func
  new Function(emitted[1]);
} catch (err) {
  const line = Number(/(?:<anonymous>|Function):(\d+)/.exec(err.stack ?? '')?.[1] ?? 0);
  const context = emitted[1].split('\n').slice(Math.max(0, line - 3), line + 2).join('\n');
  throw new Error(`generated bundle does not parse: ${err.message}\n\nnear line ${line}:\n${context}`);
}

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, offline);

const kb = (offline.length / 1024).toFixed(0);
console.log(`wrote ${relative(ROOT, OUT)} — ${kb} KB, ${ordered.length} modules, ${Object.values(items).flat().length} items`);
console.log('open it directly in a browser; no server needed.');

function bootTail() {
  return `
/* ===== boot ===== */
const saved = localStorage.getItem('econ:theme');
if (saved) document.documentElement.dataset.theme = saved;
document.getElementById('themetoggle').addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme === 'dark'
    || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  const next = isDark ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('econ:theme', next);
});
const rail = document.getElementById('rail');
const railToggle = document.getElementById('railtoggle');
railToggle.addEventListener('click', () => {
  const open = rail.classList.toggle('is-open');
  railToggle.setAttribute('aria-expanded', String(open));
});
addEventListener('hashchange', () => {
  rail.classList.remove('is-open');
  railToggle.setAttribute('aria-expanded', 'false');
});
boot();
`;
}
