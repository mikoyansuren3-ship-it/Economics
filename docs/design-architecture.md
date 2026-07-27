# Design: Application Architecture, Mastery Engine, and File Layout

**Target repo:** `/Users/Suro/Economics`
**Status:** implementation specification. No code files are produced by this document.
**Companion docs:** `docs/recon-content-inventory.md`, `docs/recon-bank-audit.md`, `docs/recon-pedagogy-gaps.md`

---

## Table of contents

- [0. Decisions at a glance](#0-decisions-at-a-glance)
- [1. File layout](#1-file-layout)
  - [1.1 The multi-file vs single-file decision](#11-the-multi-file-vs-single-file-decision)
  - [1.2 The tree](#12-the-tree)
  - [1.3 Module layering rule](#13-module-layering-rule)
  - [1.4 Deployment: Vercel and GitHub Pages](#14-deployment-vercel-and-github-pages)
  - [1.5 The offline bundle build script](#15-the-offline-bundle-build-script)
- [2. Routing](#2-routing)
- [3. The mastery engine](#3-the-mastery-engine)
- [4. Persistence](#4-persistence)
- [5. State and render without a framework](#5-state-and-render-without-a-framework)
- [6. Performance](#6-performance)
- [7. Testing](#7-testing)
- [8. Build order](#8-build-order)

---

## 0. Decisions at a glance

| # | Decision | Choice | One-line reason |
|---|---|---|---|
| D1 | Source layout | Multi-file, native ES modules, no bundler for dev/prod | 392→~450 items with hints and worked solutions is ~1 MB of data; one file becomes unmaintainable and unparseable-fast |
| D2 | Offline artifact | `node tools/build-offline.mjs` → `dist/econ-offline.html`, single classic `<script>` | Guaranteed to run from `file://`; inline `type="module"` and `import.meta` are not |
| D3 | Routing | Hash routing, `#/`-prefixed | `history.pushState` throws `SecurityError` on `file://`; GitHub Pages has no rewrite config |
| D4 | Mastery unit | The **skill** (98 of them: 63 legacy topic ids + 35 new), not the module | Legacy `TOPICS` map already tags all 392 items to 63 ids; keep the convention |
| D5 | Mastery representation | Continuous `p ∈ [0,100]` + hard gates, state derived from `p` | Streaks, partial credit and hint discounts compose additively; state alone doesn't |
| D6 | Anti-cram | Mastery is unreachable in one sitting (3-day gate) | Prevents grinding tier-1 items to a fake 100% |
| D7 | Streak miss | Streak drops by 2, not to 0 | Full reset is punitive; the recon's tier-escalation ladder still works |
| D8 | Spaced repetition | SM-2-flavored, `ease ∈ [1.3, 2.6]`, interval capped at **60 days**, exam-mode override | One semester; a 6-month interval is useless before a final |
| D9 | Persistence | `localStorage`, 6 namespaced keys, versioned with a migration ladder | Split keys keep the hot write path (~35 KB) off the cold data |
| D10 | Render | `h()` → real DOM, container swap per view, no diffing, no VDOM | Views are 200–400 nodes; diffing costs more than it saves |
| D11 | Content safety | Rich text is a **token array**, never an HTML string | Removes the entire escaping surface the legacy file hand-rolls with `esc()` |
| D12 | Grader | `grade(item, response)` is pure — no DOM, no globals, no `Math.random` | Makes the highest-risk code testable in Node with zero shims |
| D13 | Time | No `Date.now()` below the view layer; `now` is always injected | Makes the scheduler and the 3-day gate deterministically testable |
| D14 | Test runner | `node --test`, zero dependencies, plus a 120-line DOM shim | Node v24.14.1 is installed; jsdom would be the only dependency in the repo |
| D15 | Service worker | **Deferred, not in v1** | Stale-question bugs are the classic failure mode; the offline bundle already covers offline |

---

## 1. File layout

### 1.1 The multi-file vs single-file decision

**Chosen: multi-file ES-module static site as the source of truth; a build script emits the single-file offline artifact.**

The measured facts that force this:

| Measurement | Legacy `site/legacy-reference.html` | Projected rebuild |
|---|---|---|
| Total file | 332 KB / 2542 lines | — |
| `BANK` (392 items, 4-option MCQ only) | **103 KB** of JSON | ~450 items × ~2.2 KB (prompt + 3-step hint ladder + worked solution + misconception map + richer answer types) ≈ **1.0 MB** |
| `GRAPHS` (10 hand-authored SVGs) | **39 KB** | ~30 figures, several parameterized/interactive → code, not data |
| Article prose | inline across 18 `<section class="view">` blocks | ~200 KB across 15 units |

A single file would land at 1.6–2.0 MB. That is three separate problems:

1. **First paint.** The browser must download and parse the entire question bank before rendering the home screen, on a phone, every visit. Splitting per unit means the home screen needs 18 KB of course spine and nothing else.
2. **Editing.** Every content fix rewrites one 2 MB file. Git diffs become useless, and the recon docs list **20 source corrections, 20 open items, 12 notes↔HTML conflicts to adjudicate, ~300 items needing option-array rewrites, and ~80–90 net-new items**. That is hundreds of small, reviewable edits. They must land in small files.
3. **Testing.** `tools/tests/test-bank-integrity.mjs` must assert things like "MCQ correct-answer position is within 5 points of uniform" (the legacy bank is 84.9% option B) and "no item mixes the FC = $10 and FC = $20 parameter sets". Those tests read `data/bank/*.json` directly. Data embedded in an HTML string literal is not testable without a parser.

The counter-argument — "single file is portable" — is real, and it is satisfied by D2 rather than by the source layout. The build script produces a genuinely self-contained `dist/econ-offline.html` with zero network references, verified by a test.

**No bundler, no npm dependency, in either mode.** Native ES modules are served directly in dev (`python3 -m http.server`) and in production (Vercel / GitHub Pages both speak HTTP/2). The only build step is the offline bundler, which is plain Node with no `require` of anything outside `node:fs`, `node:path`, `node:url`, `node:crypto`.

### 1.2 The tree

```
/Users/Suro/Economics
├── README.md                            Project overview, how to run, how to build the offline file
├── package.json                         Scripts only. No runtime deps. `vercel` stays an optional devDep
├── vercel.json                          Static config: output dir, cache headers, no build command
├── .nojekyll                            Stops GitHub Pages from running Jekyll over the site
├── .gitignore                           Adds dist/ and .vercel/
├── .github/
│   └── workflows/
│       ├── pages.yml                    Publishes site/ to GitHub Pages; no npm install
│       └── test.yml                     Runs `node --test tools/tests/` on push
│
├── notes/                               VENDORED verbatim copy of /Users/Suro/Downloads/econ-notes
│   ├── 00-README.md … 10-module-11-market-failure.md
│   ├── open-items.md
│   ├── reference/{formula-sheet,glossary,graphing-conventions,
│   │              market-structure-comparison,source-corrections,source-index}.md
│   └── assignments/completed-assignments-log.md
│                                        Source of truth. Every content item carries an `src`
│                                        pointing here; test-bank-integrity.mjs resolves them.
│
├── docs/
│   ├── recon-content-inventory.md       Input: ~330 concepts, 17 reproducible numeric examples, 20 corrections
│   ├── recon-bank-audit.md              Input: per-item verdicts on all 392 legacy questions
│   ├── recon-pedagogy-gaps.md           Input: dependency graph, 15 misconception traps, 35 new skill ids
│   ├── design-architecture.md           THIS FILE
│   ├── design-content-model.md          Sibling spec: unit/lesson/article schema, corrections surfacing
│   ├── design-exercises.md              Sibling spec: item types, hint ladders, generators, diagrams
│   └── design-visual.md                 Sibling spec: tokens, typography, diagram grammar, mobile layout
│
├── site/                                ★ THE DEPLOYED ROOT. Everything below is static.
│   ├── index.html                       App shell: inlined critical CSS, boot script, nav rail, #view
│   ├── legacy-reference.html            Frozen 332 KB snapshot, kept reachable for comparison
│   ├── manifest.webmanifest             Name, theme #f1f4f6, icons, display standalone
│   ├── 404.html                         Copy of index.html; harmless, helps if a stray path is hit
│   │
│   ├── assets/
│   │   ├── css/
│   │   │   ├── tokens.css               CSS custom properties: paper #f1f4f6, demand #c0326b, supply #12796b, flag #a56410, fonts, spacing scale
│   │   │   ├── base.css                 Reset, typography, focus rings, prefers-reduced-motion
│   │   │   ├── layout.css               App shell grid, nav rail 250px, ≤720px bottom tab bar
│   │   │   ├── components.css           Cards, buttons, mastery rings, streak dots, chips, banners
│   │   │   ├── exercise.css             Player chrome, option rows, hint stack, solution panel
│   │   │   ├── diagram.css              SVG classes: .ax .gx .curve-d .curve-s .shade-cs .shade-dwl .lbl
│   │   │   └── print.css                Formula sheet / corrections printable; hides nav
│   │   ├── fonts/                       Self-hosted subset woff2: Bricolage Grotesque 400/700, Source Serif 4 400/600, IBM Plex Mono 400
│   │   └── icons/                       SVG sprite source + favicon PNGs
│   │
│   ├── js/
│   │   ├── main.js                      Entry: boot store, install 2 delegated listeners, start router
│   │   │
│   │   ├── core/
│   │   │   ├── router.js                Hash parse, nav lifecycle, scroll+focus restore, alias table
│   │   │   ├── store.js                 Namespaced localStorage, migration ladder, ephemeral fallback
│   │   │   ├── bus.js                   ~20-line on/off/emit event bus
│   │   │   ├── dom.js                   h(), svg(), frag(), setText(), renderRich(tokens)
│   │   │   ├── loader.js                need()/warm() for data + dynamic modules; inline-data fallback
│   │   │   ├── rng.js                   Seeded mulberry32 + hashString; used by shuffle and generators
│   │   │   ├── fmt.js                   Money, percent, ordinal, "3 days ago", tolerant number parse
│   │   │   ├── time.js                  dayStart04(), daysBetween(), all take `now` as an argument
│   │   │   └── a11y.js                  Live-region announcer, focus trap, roving tabindex helper
│   │   │
│   │   ├── data/
│   │   │   ├── course.js                Typed accessors over course.json: units(), unit(slug), lesson(id)
│   │   │   ├── skills.js                Accessors over skills.json: skill(id), prereqs(id), weight(id)
│   │   │   └── bank.js                  Item lookup + per-unit lazy load + pool queries by (skill, tier)
│   │   │
│   │   ├── mastery/
│   │   │   ├── model.js                 SkillRecord shape, deriveState(), blank(), constants table
│   │   │   ├── transitions.js           Pure: applyAnswer(record, event, now) → record. THE core math
│   │   │   ├── scheduler.js             Pure: reviewOutcome(record, q, now) → {iv, ease, due, lapses}
│   │   │   ├── rollup.js                Unit % and course %, memoized on a dirtyUnits Set
│   │   │   ├── recommend.js             "Up next" scoring; returns ≤5 typed cards
│   │   │   └── index.js                 Bus subscriber wiring transitions+scheduler to session:answer
│   │   │
│   │   ├── exercise/
│   │   │   ├── session.js               Builds the queue: which items, what order, what seed
│   │   │   ├── player.js                Runs the queue: streak, hints, timer, correction mode
│   │   │   ├── shuffle.js               Render-time Fisher–Yates over options with index remap
│   │   │   ├── hints.js                 Hint ladder state machine; credit decay bookkeeping
│   │   │   ├── registry.js              type string → type module; the player's only coupling
│   │   │   └── types/
│   │   │       ├── mcq.js               4-option single choice
│   │   │       ├── multiselect.js       "Select all that apply", replaces the 6 "which is NOT" stems
│   │   │       ├── numeric.js           Free numeric entry with tolerance, units, sign rules
│   │   │       ├── dropdown.js          Dropdown-in-sentence (the four simultaneous-shift cases)
│   │   │       ├── ordering.js          Drag/keyboard reorder (McGlasson's four-step, the three-step)
│   │   │       ├── clickgraph.js        Click a region or point on an SVG (click the DWL triangle)
│   │   │       ├── dragdrop.js          Drag labels onto a diagram or into bins
│   │   │       └── table.js             Fill-the-table (Clifford's FC = $10 table, multi-cell)
│   │   │
│   │   ├── generators/
│   │   │   ├── index.js                 id → generator; every generator exports gen(rng) and verify(item)
│   │   │   ├── gen-midpoint.js          Midpoint elasticity with integer-friendly parameters
│   │   │   ├── gen-surplus.js           CS/PS/total from linear intercepts; hats-shaped by default
│   │   │   ├── gen-dwl-ceiling.js       Price ceiling → shortage, traded quantity, DWL
│   │   │   ├── gen-costtable.js         FC/VC → TC/AFC/AVC/ATC/MC rows; tags its parameter set
│   │   │   ├── gen-profitrect.js        (P − ATC) × Q profit/loss/breakeven triples
│   │   │   ├── gen-shutdown.js          P vs AVC vs ATC three-way decision cases
│   │   │   └── gen-shift.js             Determinant → curve, direction, new P*/Q*
│   │   │
│   │   ├── diagrams/
│   │   │   ├── svg.js                   Minimal SVG element builder + viewBox/scale helpers
│   │   │   ├── axes.js                  Axes, gridlines, tick labels, "Price ↑ / Quantity →"
│   │   │   ├── curves.js                Linear and curved D/S/MC/ATC/AVC/AFC/MR path generators
│   │   │   ├── shade.js                 Triangle/rectangle/trapezoid fills for CS, PS, DWL, profit
│   │   │   ├── interact.js              Draggable handles, pointer events, keyboard arrows, rect caching
│   │   │   ├── cache.js                 Map<figureKey, SVGElement>; re-show uses cloneNode(true)
│   │   │   └── figures/                 One module per named figure, lazily imported per unit
│   │   │       ├── fig-demand-shift.js        fig-supply-shift.js       fig-two-market.js
│   │   │       ├── fig-equilibrium.js         fig-simultaneous.js       fig-elastic-panels.js
│   │   │       ├── fig-surplus-hats.js        fig-ceiling-hats.js       fig-floor.js
│   │   │       ├── fig-total-cost.js          fig-perunit-cost.js       fig-product-curves.js
│   │   │       ├── fig-pc-firm-market.js      fig-pc-profit.js          fig-pc-loss.js
│   │   │       ├── fig-pc-shutdown.js         fig-monopoly.js           fig-monopoly-dwl.js
│   │   │       ├── fig-natural-monopoly.js    fig-mc-short-run.js       fig-mc-long-run.js
│   │   │       └── fig-externality-neg.js     fig-externality-pos.js    fig-pigou.js
│   │   │
│   │   ├── views/
│   │   │   ├── home.js                  Course map: 15 unit cards with mastery rings, Module 1 gap label
│   │   │   ├── dashboard.js             Progress: course %, per-unit bars, due-review list, streak history
│   │   │   ├── unit.js                  Unit overview: lesson list, per-skill rings, unit test CTA
│   │   │   ├── lesson.js                Article + inline "check your understanding" items
│   │   │   ├── exercise.js              Hosts the player for practice / review sets (lazy)
│   │   │   ├── unittest.js              12–15 item no-hint test (lazy)
│   │   │   ├── challenge.js             30-item course challenge (lazy)
│   │   │   ├── skill.js                 One skill: state, history sparkline, prereqs, practice CTA
│   │   │   ├── review.js                Due-reviews session launcher
│   │   │   ├── reference.js             Formula sheet, glossary, conventions, structure comparison
│   │   │   ├── corrections.js           The 20 source corrections, each linking to its skill
│   │   │   ├── openitems.js             The 20 open items, each individually markable resolved
│   │   │   ├── search.js                Results over the prebuilt inverted index
│   │   │   ├── settings.js              Exam date, theme, export/import, reset paths
│   │   │   └── notfound.js              Unknown route, with a link back to the course map
│   │   │
│   │   └── ui/
│   │       ├── shell.js                 Header, nav rail / bottom tab bar, review-count chip
│   │       ├── masteryring.js           4-segment ring component with update(state, freshness)
│   │       ├── streakdots.js            "3 of 5 in a row" dots with update(n, goal)
│   │       ├── progressbar.js           Unit % bar with the mastered/proficient/familiar breakdown
│   │       ├── provenance.js            🔒 source-stated / 🧠 derived / ⚠️ source error / 🧪 constructed badges
│   │       ├── correctioncard.js        "The source said X · why it's wrong · write Y on the exam"
│   │       ├── toast.js                 Transient, polite-announced messages
│   │       ├── modal.js                 Focus-trapped dialog (reset confirm, import merge)
│   │       └── keyboard.js              Shortcut sheet (?) and the global keymap table
│   │
│   └── data/
│       ├── course.json                  Spine: 15 units, lessons, skill ids, item counts, prereq edges
│       ├── skills.json                  98 skills: name, unit, weight, streakGoal, prereq, softPrereq, badged
│       ├── corrections.json             X1–X20: source claim, why wrong, correct version, exam guidance, skill
│       ├── openitems.json               O1–O20: text, category, resolvable flag
│       ├── glossary.json                Terms → definition tokens → skill links
│       ├── formulas.json                28 formulas grouped revenue/cost/profit/elasticity/surplus
│       ├── structures.json              PC vs monopoly vs monopolistic competition comparison matrix
│       ├── conventions.json             McGlasson's graded formatting rules, kept OUT of mastery
│       ├── content/
│       │   └── u00.json … u12.json      Lesson article bodies per unit, as token arrays
│       └── bank/
│           ├── index.json               itemId → {unit, skill, tier, type} + per-file content hashes
│           └── u00.json … u12.json      Exercise items per unit
│
├── tools/
│   ├── build-offline.mjs                Emits dist/econ-offline.html. Plain node, zero deps
│   ├── lint-modules.mjs                 Enforces the import/export syntax subset the bundler relies on
│   ├── validate-content.mjs             Schema-checks every JSON under site/data against inline schemas
│   ├── build-index.mjs                  Generates search.json, bank/index.json, modulepreload tags, inlined critical CSS
│   ├── notes-diff.mjs                   Reports items whose `src` anchor no longer exists in notes/
│   ├── stats.mjs                        Prints coverage: items per skill per tier, option-position histogram
│   └── tests/
│       ├── run.mjs                      Convenience wrapper; `npm test` uses node --test directly
│       ├── helpers/
│       │   ├── dom.js                   ~120-line DOM shim (createElement…closest, listener counting)
│       │   ├── storage.js               Fake localStorage with quota simulation and throw-on-write mode
│       │   ├── clock.js                 Fixed-time helper: at('2026-07-27T09:00'), plusDays(n)
│       │   └── fixtures/                store-v1..v3.json, profile fixtures, sample items
│       ├── test-grade.mjs               Every type module's pure grade()
│       ├── test-transitions.mjs         Mastery point math, gates, demotions, property test
│       ├── test-scheduler.mjs           Interval ladder, ease clamps, 04:00 snap, exam-mode cap
│       ├── test-rollup.mjs              Unit % and course % against hand-computed fixtures
│       ├── test-recommend.mjs           "Up next" ordering and prereq substitution
│       ├── test-generators.mjs          500 seeds per generator; verify(), niceness, uniqueness
│       ├── test-bank-integrity.mjs      Data invariants incl. option-position and contamination guards
│       ├── test-migrations.mjs          v1→CURRENT ladder, idempotence, restore-on-throw
│       ├── test-router.mjs              Every URL shape in §2, aliases, replaceState vs push
│       ├── test-render.mjs              Views mount/unmount with zero leaked listeners
│       ├── test-player.mjs              Full session drive → emitted events → real transitions
│       ├── test-nodate.mjs              Greps mastery/ and exercise/ for Date.now(; fails if found
│       ├── test-bundle.mjs              Builds the offline file and asserts self-containment
│       └── manual-checklist.md          The things honestly not automated (VoiceOver, touch drag, print)
│
└── dist/                                gitignored
    └── econ-offline.html                The portable single-file build
```

`package.json` scripts:

```json
{
  "scripts": {
    "dev":           "python3 -m http.server 4173 --directory site",
    "test":          "node tools/lint-modules.mjs && node tools/validate-content.mjs && node --test tools/tests/",
    "build:index":   "node tools/build-index.mjs",
    "build:offline": "node tools/build-index.mjs && node tools/build-offline.mjs",
    "stats":         "node tools/stats.mjs",
    "deploy":        "vercel deploy --prod"
  }
}
```

### 1.3 Module layering rule

Imports may only point **down** this list. `lint-modules.mjs` enforces it, and it is what makes the bundler's topological sort acyclic:

```
core/        ← depends on nothing but the DOM
data/        ← core
mastery/     ← core, data
generators/  ← core, data
diagrams/    ← core
exercise/    ← core, data, generators, diagrams        (NOT mastery — see §5.5)
views/       ← everything above
ui/          ← core, data, mastery (read-only)
main.js      ← everything
```

`exercise/` not importing `mastery/` is deliberate and load-bearing: the player emits events, the mastery engine subscribes. That single edge removal is what lets `test-player.mjs` run a full session with the mastery engine unplugged, and lets `test-transitions.mjs` run the mastery engine with no DOM at all.

### 1.4 Deployment: Vercel and GitHub Pages

**All asset paths are relative** (`./js/main.js`, `../data/course.json`), never root-absolute. GitHub Pages serves the project at `https://user.github.io/Economics/`, where `/js/main.js` is a 404. Relative paths also happen to be exactly what the `file://` offline bundle needs, so this constraint pays twice.

`loader.js` resolves data URLs against a computed base:

```js
// In modules this is import.meta.url. The offline bundler rewrites the literal
// token `import.meta.url` to `__moduleUrl('<id>')`, which returns document.baseURI,
// because `import.meta` is a syntax error inside a classic script.
const DATA_BASE = new URL('../data/', import.meta.url);
```

`vercel.json`:

```json
{
  "outputDirectory": "site",
  "cleanUrls": false,
  "trailingSlash": false,
  "headers": [
    { "source": "/assets/(.*)",     "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
    { "source": "/data/(.*)",       "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
    { "source": "/js/(.*)",         "headers": [{ "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }] },
    { "source": "/index.html",      "headers": [{ "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }] }
  ]
}
```

`data/` can be `immutable` because every data URL is hash-stamped: `loader.js` requests `./data/bank/u07.json?v=a91c3f` where the hash comes from `bank/index.json`, and `bank/index.json` itself is fetched from `index.html`'s inlined manifest, which is `must-revalidate`. `tools/build-index.mjs` writes those hashes; nothing is hand-maintained. (If Vercel's project Root Directory is set to `site/` in the dashboard instead, drop `outputDirectory` and keep the headers with the same paths.)

`.github/workflows/pages.yml` uploads `site/` with `actions/upload-pages-artifact` and deploys with `actions/deploy-pages`. No `npm install` step — there is nothing to install. `test.yml` runs `node --test tools/tests/` on `ubuntu-latest` with `actions/setup-node@v4` and no cache, because there is no lockfile to cache.

### 1.5 The offline bundle build script

```
node tools/build-offline.mjs [--out dist/econ-offline.html] [--with-fonts] [--minify]
```

Zero dependencies: `node:fs`, `node:path`, `node:url`, `node:crypto` only.

**Step 1 — read the shell.** Load `site/index.html` as a string. Record the order of `<link rel="stylesheet">` hrefs and the `<script type="module" src>` entry point.

**Step 2 — resolve the module graph.** Start at `site/js/main.js`. For each file, `parseModule(src, file)` accepts only this syntax subset, one statement per line, all imports before any other statement:

| Accepted import | Rewritten to |
|---|---|
| `import x from './p.js';` | `var x = __req('p.js').default;` |
| `import { a, b as c } from './p.js';` | `var { a, b: c } = __req('p.js');` |
| `import * as ns from './p.js';` | `var ns = __req('p.js');` |
| `import './p.js';` | `__req('p.js');` |
| `await import('./p.js')` (dynamic) | `Promise.resolve(__req('p.js'))` |

| Accepted export | Rewritten to |
|---|---|
| `export function f(` / `export async function f(` | `function f(` + appended `exports.f = f;` at module end (hoisting-safe) |
| `export const A = …` / `export let A = …` | declaration unchanged + `exports.A = A;` **immediately after** |
| `export class C` | `class C` + `exports.C = C;` immediately after |
| `export default …` | `exports.default = …;` |
| trailing `export { a, b as c };` | `exports.a = a; exports.c = b;` |

Anything else throws with `file:line`. `lint-modules.mjs` runs the identical parser in `npm test`, so a violation is caught at commit time, not at build time. Two additional lint rules make the rewrite safe: **no export may be reassigned after declaration** (live bindings are not emulated), and **no import cycles** (guaranteed by §1.3, checked anyway).

The token `import.meta.url` is rewritten to `__moduleUrl('<id>')`.

Topologically sort; a cycle is a build error.

**Step 3 — emit the runtime.**

```js
(function () {
  var __m = {}, __c = {};
  function __req(id) {
    var e = __c[id]; if (e) return e.exports;
    e = __c[id] = { exports: {} };
    __m[id](e.exports, __req);
    return e.exports;
  }
  function __moduleUrl() { return document.baseURI; }
  __m['core/bus.js'] = function (exports, __req) { /* rewritten body */ };
  __m['core/dom.js'] = function (exports, __req) { /* rewritten body */ };
  /* … topological order … */
  __req('main.js');
})();
```

Emitted as a plain `<script>` — **not** `type="module"`. Inline module scripts on `file://` are inconsistently supported and dynamic `import()` inside them is not supported at all; a classic script is universally safe.

**Step 4 — inline data.** Walk `site/data/**/*.json`. Key each by its path relative to `site/data` minus the extension (`course`, `skills`, `bank/u07`, `content/u07`). Emit each **as a string**, not as an object literal:

```html
<script>window.__ECON_DATA_RAW__ = {"course":"{\"units\":[…]}","bank/u07":"[…]"};</script>
```

Two reasons the values are strings: `JSON.parse` of one large string is roughly 3× faster in V8 than evaluating the equivalent object literal, and it lets `loader.need('bank/u07')` parse **only** the unit the learner opened, so opening the site offline parses 18 KB, not 1.0 MB. Escaping: `JSON.stringify` the map, then replace `</` → `<\/`, ` ` → `\\u2028`, ` ` → `\\u2029`.

`loader.js` branch:

```js
if (globalThis.__ECON_DATA_RAW__ && key in globalThis.__ECON_DATA_RAW__)
  return cache[key] ??= JSON.parse(globalThis.__ECON_DATA_RAW__[key]);
return fetch(new URL(key + '.json?v=' + hash(key), DATA_BASE)).then(r => r.json());
```

**Step 5 — inline CSS.** Concatenate `assets/css/*.css` in `<link>` order, rewrite any `url(...)` to a data URI, drop the `<link>` tags, insert one `<style>` in their place.

**Step 6 — fonts.** `--with-fonts` base64-inlines the five `.woff2` files into their `@font-face src`. **Default is off**: the `@font-face` blocks are deleted entirely, so `--display`, `--body` and `--mono` fall through to `Helvetica Neue`, `Georgia`, `ui-monospace`. Base64 inflates fonts 33%, and the offline file is for a laptop on a plane, not a design portfolio. Both sizes are printed.

**Step 7 — icons.** Inline the SVG sprite as a hidden `<svg><symbol>` block. Favicon PNG → data URI in `<link rel="icon">`.

**Step 8 — patch the shell.** Remove every `<link rel="modulepreload">`. Replace the module `<script>` with the emitted classic script. Add `<meta name="econ:build" content="offline|<git sha>|<ISO date>">`. Set `document.documentElement.dataset.offline = '1'` in the boot script so the shell can render the separate-progress note (§4.6).

**Step 9 — `--minify` (off by default).** A conservative hand-rolled pass: strip `//` line comments not inside string/template/regex literals, strip `/* */` blocks, collapse leading whitespace, drop blank lines. **No identifier mangling. No semicolon-insertion rewrites.** The bundle is ~75% JSON, which JS minification does not touch, and a subtly wrong hand-rolled minifier is a far worse outcome than a 12% larger local file.

**Step 10 — write and verify.** Write `dist/econ-offline.html`. Print a size table (js / css / data per unit / fonts / total). **Fail the build** if:
- total > 2.0 MB, or
- the output matches `/\b(?:src|href)\s*=\s*["']https?:/` or `/url\(\s*["']?https?:/` (a remote reference would break the offline guarantee), or
- any `site/data/**` key is missing from `__ECON_DATA_RAW__`, or
- `new Function(scriptBody)` throws (the bundle does not parse).

Expected output: ~1.35 MB without fonts, ~1.6 MB with.

---

## 2. Routing

### 2.1 Hash, not History API

**Chosen: hash routing with a `#/` prefix.** Three hard constraints decide it:

1. **`file://`.** `history.pushState` throws `SecurityError: Failed to execute 'pushState' on 'History': A history state object with URL 'file:///…' cannot be created in a document with origin 'null'`. The offline bundle is a stated requirement, and History API would make deep links inside it impossible.
2. **GitHub Pages.** No rewrite configuration. History-API routes require the `404.html`-redirect hack, which flashes and corrupts the back stack.
3. **Cost of the alternative is zero.** The URLs are shared by one student with themselves across two devices. `#/unit/costs/practice/m7.mc` is not meaningfully worse than `/unit/costs/practice/m7.mc`, and it is identical on Vercel, Pages, and a local file.

History API *is* used, but only for `replaceState` — never `pushState` — and every call is guarded by a `try/catch` that degrades to a plain hash assignment, so `file://` never throws.

### 2.2 URL shapes

| URL | View | Notes |
|---|---|---|
| `#/` | `home` | Course map, 15 unit cards |
| `#/dashboard` | `dashboard` | Course %, per-unit bars, due list, history |
| `#/unit/costs` | `unit` | Unit overview |
| `#/unit/costs/lesson/mc-shape` | `lesson` | Article + inline checks |
| `#/unit/costs/practice/m7.mc` | `exercise` | Streak set for one skill |
| `#/unit/costs/practice/m7.mc?i=3` | `exercise` | Deep link to item index 3 |
| `#/unit/costs/practice/m7.mc?i=3&s=48219` | `exercise` | …with the session seed, so the queue reconstructs exactly |
| `#/unit/costs/quiz` | `exercise` | 8-item mixed-skill unit quiz, hints allowed |
| `#/unit/costs/test` | `unittest` | 12–15 item unit test, no hints |
| `#/challenge` | `challenge` | 30-item course challenge |
| `#/review` | `review` → `exercise` | Due-review session |
| `#/skill/m7.mc` | `skill` | State, history, prereqs, practice CTA |
| `#/item/m7.mc.n04` | `exercise` | Canonical single-item link (used by corrections, search, bug reports) |
| `#/reference/formulas` | `reference` | Also `/glossary`, `/conventions`, `/structures` |
| `#/corrections` · `#/corrections/x06` | `corrections` | X06 is the Module 6 "$5,000 shortage" correction |
| `#/open-items` · `#/open-items/o03` | `openitems` | O03 is the unidentified episode-numbered series |
| `#/search?q=deadweight+loss` | `search` | |
| `#/settings` | `settings` | Exam date, export/import, reset |

**Unit slugs are stable and never numeric.** Two of the fifteen units have no module number (`area-geometry`, `production`), and Modules 9 and 10 are a confirmed joint module, so numbering in the URL would encode a lie:

`graph-reading · demand · supply · equilibrium · elasticity · area-geometry · surplus · production · costs · perfect-competition · monopoly · monopolistic-competition · natural-monopoly · market-failure · oligopoly`

Module numbers still appear in the UI ("Module 7 · Short-Run Costs") because that is what the syllabus and the exam use.

**Alias table** in `router.js`, applied before matching, so the student's mental model works: `#/m2 → #/unit/demand`, `#/m7 → #/unit/costs`, `#/m9 → #/unit/monopoly`, `#/m10 → #/unit/monopolistic-competition`, plus legacy hashes from the old file (`#v-m7 → #/unit/costs`, `#v-practice → #/dashboard`, `#v-corrections → #/corrections`) so old bookmarks survive. Aliases resolve with `location.replace()` so they do not add a history entry.

### 2.3 Parsing

`new URL(location.href).searchParams` does **not** see a query that lives after the hash. `parseHash()` is hand-rolled:

```
raw   = location.hash.replace(/^#\/?/, '')          // "unit/costs/practice/m7.mc?i=3&s=48219"
[path, qs] = raw.split('?')                          // split on FIRST '?'
segs  = path.split('/').filter(Boolean).map(decodeURIComponent)
query = Object.fromEntries((qs||'').split('&').filter(Boolean)
          .map(kv => kv.split('=').map(decodeURIComponent)))
```

Matching is a small ordered table of segment patterns (`['unit', ':slug', 'practice', ':skill']`), not regex over the whole string — easier to test exhaustively, which `test-router.mjs` does.

### 2.4 Back-button behavior

The rules, in order of importance:

1. **`hashchange` is the only render trigger.** Programmatic navigation sets `location.hash` and returns; it never calls `render()`. Link clicks are plain `<a href="#/…">` with no JS at all. This guarantees that clicking a link, pressing Back, pressing Forward, and pasting a URL all execute the same code path — which is where hand-rolled routers usually diverge and break.

2. **View-to-view navigation pushes.** Setting `location.hash` creates a history entry. Normal.

3. **Item-to-item inside a session replaces.** Advancing from item 3 to item 4 calls `history.replaceState(null, '', '#/unit/costs/practice/m7.mc?i=4&s=48219')`. Rationale: after 10 questions, Back must exit the exercise, not walk backwards through 10 answered items. Stepping "back" into an already-graded item is meaningless when the mastery event has already fired. The results screen also replaces. Net effect: the entire session occupies **one** history entry, and Back from anywhere in it lands on the unit page.

4. **Leaving mid-session checkpoints, never discards.** There is no `confirm()` and no `beforeunload` (which does not fire on same-document hash changes anyway). The router's `unmount` path writes `sessions.active` (§4.2). The unit page and the dashboard then show a resume card: *"Resume — Marginal cost · 4 of 10 · 2 in a row"*. Leaving is cheap and reversible, which is the correct trade for a study tool used in five-minute bursts on a phone.

5. **Cold deep links work.** `#/unit/costs/practice/m7.mc?i=3` with no in-memory session and no matching `s=` seed builds a **single-item session** containing exactly that item, in review-only mode, with a "Practice the whole set" button. With a matching `s=`, the queue is reconstructed deterministically from the seed (§3.5) and fast-forwarded to index 3. This is the path used by correction cards ("see the item that tests this"), by search results, and by a link the student sends themselves.

6. **Scroll and focus restoration.** `history.scrollRestoration = 'manual'`. Because a hash-created entry always has `state === null`, the router stamps every entry on arrival: `history.replaceState({ k: ++seq }, '')`. On the next `hashchange` it reads the new entry's `history.state?.k` — present means a Back/Forward to a visited entry (restore `scrollMap.get(k)`), absent means a fresh forward navigation (scroll to top). Scroll positions live in an in-memory `Map` capped at 30 entries; they are deliberately not persisted.

7. **Focus.** After every route change, focus moves to the new view's `<h1 tabindex="-1">`, `document.title` is updated, and `a11y.announce()` writes the title into a `role="status"` live region. A skip link targets `#view`. This is the difference between an SPA that is usable with a screen reader and one that silently swaps content underneath the cursor.

8. **Out-of-order async.** Each navigation increments `navId`. `mount(root, params, ctx)` receives `ctx.stale()`; every `await` inside a view is followed by `if (ctx.stale()) return;`. The router holds an `AbortController` per navigation and aborts in-flight `fetch`es when the route changes.

---

## 3. The mastery engine

### 3.1 Vocabulary

- **Skill** — the atom. 98 of them: the 63 legacy `TOPICS` ids unchanged (`m2.dq`, `m7.mc`, `m9.step`, …) plus the 35 the pedagogy recon specifies (`m0.read`, `m0.area`, `m7.prod`, `m7.dmr`, `m7.bridge`, `m7.lrac`, `m8.supply`, `m9.mrdraw`, `m9.reg`, `m11.pub`, `m12.oli`, …).
- **Item** — one exercise. Carries exactly one primary `skill`, a `tier`, a `type`, and optionally `secondary: ["m6.dwl"]` for cross-cutting items.
- **Set** — a streak-goal run over one skill.
- **Session** — one contiguous run: a set, a review, a unit test, or the challenge.

**Difficulty tiers** (every item declares one):

| Tier | Name | What it asks | Typical types |
|---|---|---|---|
| 1 | Recognize | Definition, classification, which-one-is-it | mcq, dropdown, multiselect |
| 2 | Apply | One computation or one graph read | numeric, clickgraph, table |
| 3 | Transfer | Multi-step, multi-part, or cross-skill | table, ordering, multi-part numeric, clickgraph |

Example ladder for `m6.dwl`:
- **T1** — "Deadweight loss is best described as value that is: destroyed / transferred to producers / transferred to government / redistributed to consumers."
- **T2** — "In the hats market, the $6 ceiling gives QD = 6,000 and QS = 2,000. How many units actually trade? __" (answer 2,000; the misconception map catches 6,000 → *"That is quantity demanded. The short side of the market determines what trades."*)
- **T3** — "Total surplus at equilibrium was $32,000. Under the ceiling CS = $20,000 and PS = $4,000. Compute DWL, then state whether the market became more efficient." (answer $8,000; No — and the explanation names the trap the screencast makes twice: CS *rose* from $16,000 to $20,000 and that is not efficiency.)

### 3.2 Skill states

| Code | State | Meaning | Ring |
|---|---|---|---|
| 0 | Not started | zero attempts | empty outline |
| 1 | Attempted | tried, not yet reliable | 1 of 4 segments |
| 2 | Familiar | reliably right at tier 1 | 2 of 4 |
| 3 | Proficient | reliably right at tier 2, unhinted | 3 of 4 |
| 4 | Mastered | tier 3 unhinted **and** it survived a night | 4 of 4, filled |

### 3.3 The point model

Each skill carries `p ∈ [0, 100]`, stored to one decimal.

**Thresholds:** `p < 40` attempted · `40 ≤ p < 65` familiar · `65 ≤ p < 90` proficient · `p ≥ 90` mastered.

**Gain on a correct answer:**

```
base(tier)      = { 1: 8, 2: 14, 3: 22 }

hintFactor      = 0 hints 1.00 · 1 hint 0.60 · 2 hints 0.35 · 3+ hints 0.15
                  · 0.00 if the full worked solution was revealed before answering
retryFactor     = 1st try on this item this session 1.00 · 2nd 0.50 · 3rd+ 0.25
freshness       = never seen before 1.00 · seen within the last 7 days 0.70
contextBonus    = practice 1.00 · unit test or challenge 1.25 · due spaced review 1.35

gain = round1( base(tier) × hintFactor × retryFactor × freshness × contextBonus )
p    = min(100, p + gain)
```

`freshness` exists because the recon found skills with only 3 items (`m4.both`, `m6.ps`, `m10.cap`). Without it, a small pool is memorized rather than learned, and `p` climbs on recall of *those three items*. The 0.70 discount plus the integrity test's "≥ 6 items per skill" floor together make that hard.

`contextBonus` of 1.35 on a due review encodes the pedagogically correct claim: getting a decayed skill right after two weeks is stronger evidence of durable learning than getting a fresh one right two minutes after reading the lesson.

**Loss on a wrong answer** (only on the first submit for that item in that session):

```
loss(tier, state) = base(tier) × 0.90   if state ≥ proficient
                  = base(tier) × 0.60   if state == familiar
                  = base(tier) × 0.35   if state ≤ attempted
p = max(0, p − loss)
```

The penalty scales with what you claimed to know. A beginner missing a tier-3 transfer item is not evidence of decay and should not be punished as such. **Hints reduce credit, never increase penalty** — otherwise the hint button becomes a trap and nobody presses it, which defeats the entire point of a hint ladder.

**Hard gates.** State can never exceed these regardless of `p`:

```
deriveState(rec, now):
  if rec.att === 0                                 → 0  not started
  s = rec.p >= 90 ? 4 : rec.p >= 65 ? 3 : rec.p >= 40 ? 2 : 1
  if s >= 2 && rec.cor < 3                         → s = 1   // ≥3 corrects for familiar
  if s >= 3 && !(rec.u2 >= 2)                      → s = 2   // ≥2 UNHINTED correct at tier ≥2
  if s >= 4 && rec.masteredAt == null              → s = 3
  if rec.cap != null                               → s = min(s, rec.cap)
  return s
```

`masteredAt` is set by `transitions.js` only when **all** of these hold simultaneously:

1. `p ≥ 90`
2. `rec.u3 ≥ 1` — at least one unhinted correct answer at tier 3
3. `now − rec.first ≥ 3 days` — the **anti-cram gate**
4. `rec.recent.slice(-5)` contains no `'0'` — no miss in the last five attempts

Gate 3 is the most important rule in the engine. **Mastery is not obtainable in one sitting.** A perfect first session lands at proficient and the UI says so plainly: *"Proficient. Come back tomorrow to finish this one."* A study tool whose top state is reachable by grinding for twenty minutes teaches the student that they are ready when they are not.

**Worked trace** (fresh skill, no hints, practice context, tier ladder from §3.4):

| # | Tier | Result | gain | `p` | State |
|---|---|---|---|---|---|
| 1 | 1 | ✓ | 8.0 | 8.0 | attempted |
| 2 | 1 | ✓ | 8.0 | 16.0 | attempted |
| 3 | 2 | ✓ | 14.0 | 30.0 | attempted (`cor`=3, but `p`<40) |
| 4 | 2 | ✓ | 14.0 | 44.0 | **familiar** |
| 5 | 3 | ✓ | 22.0 | 66.0 | **proficient** (`u2`=2 ✓, `u3`=1) |

Streak goal of 5 met → set ends at proficient. `masteredAt` blocked by gate 3. A second clean set two days later (with `freshness` 0.70 on repeats) adds roughly +34 → `p` = 100, and on day 3+ the skill flips to **mastered**. That is a deliberate 3-session, 3-day arc for one skill.

Same five items with one hint each: `0.6 × 66 = 39.6` → still **attempted**. Hints cost real progress without costing morale.

**Hard demotions**, applied independently of the point math:

| Trigger | Effect |
|---|---|
| Wrong on a **due review** while proficient or mastered | `p = min(p, 62)` → familiar · `masteredAt = null` · `iv = 1` |
| Two consecutive wrong on the skill (any tier) | `p = min(p, 60)` · `cap = 2` until two consecutive correct clear it |
| Wrong on a **unit test** item at a mastered skill | `p = min(p, 80)` → proficient · `masteredAt = null` |

Mastery is **never lost to time alone.** Decay makes a review *due*; only a *missed* review demotes. A ring that quietly empties itself while you sleep is demoralizing and, worse, is not evidence of anything.

### 3.4 Streak goals

An exercise set is one skill, drawn from that skill's pool.

- **Goal `N`** comes from `skills.json → streakGoal`. Default **5**. **3** where the pool is under 8 items. **7** for the three skills the recon flags as the hardest synthesis points: `m9.reg` (regulating a natural monopoly), `m6.dwl2` (DWL derived from missing units), `m8.supply` (firm supply is MC above min AVC).
- **Tier escalation by streak position:** streak 0–1 → tier 1; streak 2–3 → tier 2; streak 4+ → tier 3. Falls back one tier when that tier's pool is exhausted. This is why `test-bank-integrity.mjs` enforces ≥2 items at tier 1, ≥2 at tier 2, ≥1 at tier 3 for every skill — without it, escalation silently degrades into "ask tier 1 forever" and every mastery number becomes a lie.
- **On a miss: `streak = max(0, streak − 2)`.** Not zero. A full reset after four correct answers is punishing out of proportion to the information a single miss carries, and it makes the tier ladder oscillate.
- **Correction mode.** A miss immediately shows the full worked solution, and the learner must act before continuing: click *"I've read this"* for choice-type items, or **retype the correct value** for numeric items. The retype earns no credit — it exists because typing `$8,000` yourself is a materially better memory trace than reading it.
- **Requeue.** The missed item returns 3 items later, with regenerated parameters if it came from a generator, or as a sibling item on the same skill and tier if it is authored.
- **Ceiling.** A set never exceeds **16 items**. If the goal is unmet at 16, the set ends honestly — *"You got 3 in a row, 2 short. Here's what tripped you up:"* with the two most-missed items listed and a link to the lesson. Points earned are kept.
- **Level-up screen** on success names the new state and, if the 3-day gate is what is blocking mastery, says so explicitly.

### 3.5 Session queue construction and seeding

`session.js` builds the queue from `(kind, skill|unit, seed)` where `seed` is a 32-bit integer generated at session start and written into both the URL (`?s=`) and the checkpoint. `rng.js` is a seeded mulberry32; every draw derives its own stream via `hash(seed, skillId, slotIndex)`.

This buys three things: a reloaded checkpoint reconstructs the identical queue including generated parameters; a `?s=` deep link reproduces exactly what the student saw; and `test-player.mjs` runs deterministically.

**Render-time option shuffling** (`shuffle.js`) is separate and mandatory. The recon's single most damaging finding is that **84.9% of the legacy bank's correct answers are option B**, and the correct option is on average **1.93× longer** than the distractors. Both defects are fixed at two layers:

- **Data layer** — distractor rewriting is a content task (see `design-content-model.md`), enforced here by `test-bank-integrity.mjs`.
- **Render layer** — a Fisher–Yates over `[0,1,2,3]` seeded by `hash(itemId, profileSalt)`, so the layout is *stable per learner per item* (revisiting an item does not reshuffle, which would be disorienting) but uncorrelated with the authored index. The stored `correctIndex` is remapped through the permutation. `profileSalt` is a random 32-bit value written once at profile creation.

### 3.6 Spaced repetition

Stored per skill: `iv` (interval in days), `ease ∈ [1.3, 2.6]`, `due` (epoch ms), `lapses`.

**Initialization.** The moment a skill first reaches **familiar**: `iv = 1`, `ease = 2.0`, `due = dayStart04(now + 1 day)`.

**Review outcome.** Grade the review by unhinted-first-try accuracy on that skill within the session: `q = correctFirstTryUnhinted / itemsSeenForThisSkill`.

| `q` | ease | interval |
|---|---|---|
| `q ≥ 0.85` | `ease = min(2.6, ease + 0.12)` | `iv = clamp(round(iv × ease), 1, 60)` |
| `0.60 ≤ q < 0.85` | unchanged | `iv = clamp(round(iv × 1.3), 1, 60)` |
| `q < 0.60` | `ease = max(1.3, ease − 0.25)`, `lapses++` | `iv = 1` |

`due = dayStart04(now + iv days)` — snapped to **04:00 local** so "due today" is stable for anyone studying at 1 a.m.

Ladder from `iv=1, ease=2.0` with clean reviews: **1 → 2 → 4 → 9 → 19 → 41 → 60 → 60 …**

The **60-day cap** is deliberate. This is a one-semester course with a dated final; an SM-2 interval that grows to 8 months is correct for lifelong retention and useless here.

**Exam mode.** `profile.examDate`. When set and within 21 days, every interval is additionally capped:

```
iv = min(iv, max(1, floor(daysUntilExam / 4)))
```

so every familiar-or-better skill comes due at least ~4 more times before the exam. Four lines of code, and for this student — with a real instructor, a real syllabus, and real dated deadlines (the notes record "July 26 at 11:00pm" for Module 11) — it is the single highest-value scheduling feature in the engine.

**Freshness dimming** (cosmetic only, no state effect): `freshness = clamp(1 − (now − lastCor) / (due − lastCor), 0, 1)`. A mastered ring fades from solid to 40% opacity as its review comes due, then shows a small dot when overdue.

**How due reviews surface** — four channels, none of them blocking:

1. **Nav-rail chip** — "Review · 7" where 7 is `skills where due ≤ now`. Recomputed on route change, never on a timer.
2. **`#/review`** — builds a session: due skills sorted by `(overdueDays desc, state desc)`, capped at 12 skills; 1 item per skill, 2 if `lapses > 0`; total capped at 15 items.
3. **Silent injection** — any practice set or unit test injects up to 2 due items from *other* skills in the same unit at positions 4 and 9. They carry `context: 'review'` (so the 1.35 bonus and the demotion rule apply) and render with a small "review" tag so the learner is not confused by an off-topic question.
4. **Dashboard card** — the highest-priority "up next" card whenever anything is due.

Nothing is ever gated behind a review. It is an offer, ranked first.

### 3.7 Unit mastery % and course mastery %

Weights live in `skills.json`:

- **2.0** — load-bearing skills named by the recon dependency graph: `m0.area`, `m2.sm`, `m4.four`, `m6.dwl`, `m7.avg`, `m7.mc`, `m8.max`, `m8.shut`, `m9.mr`, `m9.step`.
- **1.0** — default.
- **0.5** and `badged: true` — explicit beyond-the-course extensions: `m5.mid`, `m6.inc`, `m11.club`, `m12.oli`. Excluded from unit completion and from both percentages; they show as a separate "Extras" row.

```
stateValue = { 0: 0, 1: 0.15, 2: 0.50, 3: 0.80, 4: 1.00 }

unitMastery(u)  = Σ w_s · stateValue(state_s)  /  Σ w_s      over non-badged skills in u
courseMastery   = Σ w_s · stateValue(state_s)  /  Σ w_s      over ALL non-badged skills, course-wide
```

`courseMastery` is a **skill-weighted total, not the mean of the unit percentages.** The mean would let the 3-skill `graph-reading` unit count as much as the 12-skill `perfect-competition` unit, which would make the headline number wrong in exactly the direction that flatters the learner.

A percentage alone is unreadable, so every bar ships with counts: **"Costs · 62% · 3 mastered · 2 proficient · 1 familiar · 2 not started"**.

**Unit complete** = every non-badged skill in the unit is ≥ proficient **and** the unit test has been passed once at ≥ 80%.

### 3.8 "Up next"

`recommend(now)` scores every skill and returns at most 5 typed cards.

```
if (!prereqsMet(skill))                             score = -1     // never recommend a gated skill
else {
  score = 0
  if (due != null && due <= now)      score += 100 + min(30, overdueDays * 3)
  else if (state === 1 /*attempted*/) score += 60                  // finish what you started
  else if (state === 2 /*familiar*/)  score += 45
  else if (state === 3 && canMasterToday(skill, now)) score += 40  // 3-day gate has passed
  else if (state === 0 && unitStarted) score += 30
  else if (state === 0)                score += 18

  if (skill.unit === mostRecentUnit)   score += 12
  score += 8 * (weight - 1)                                        // load-bearing first
  if (lastAttempt > now - 6h && !due)  score -= 20                 // don't re-serve what was just done
  if (lastTwoSessionsFellShort)        score -= 35                 // don't grind a wall
}
```

`canMasterToday(s, now)` = `s.first != null && now − s.first ≥ 3 days` — i.e. the anti-cram gate is satisfied, so finishing this skill today is actually possible. Surfacing that produces the best card in the product: *"You can finish **Marginal cost** today — one clean run and it's mastered."*

**Prereq substitution.** If a skill's score would be high but `prereqsMet` is false, the recommender emits the **blocking prereq** instead, with a reason string: *"**Average total cost** — needed before *Profit, loss, breakeven*."* Only the four hard gates from the recon block:

- **Gate A** — `m7.avg` ⇒ `m8.plb` · `m7.avg` ⇒ `m8.max` · `m7.fv`+`m7.avg` ⇒ `m8.shut` · `m7.mc` ⇒ `m8.max`
- **Gate B** — `m8.*` ⇒ `m9.step` ⇒ `m10.sr`/`m10.lr`
- **Gate C** — `m0.area` ⇒ `m6.cs`, `m6.ps`, `m6.dwl`, `m8.plb`, `m9.dwl`, `m11.pigou`
- **Gate D** — `m7.prod`, `m7.dmr` ⇒ `m7.mc`, `m7.shape`

Everything else from the dependency graph is `softPrereq`: it shifts score, never blocks. "Blocked" means `state < familiar` on the prereq, not `< mastered` — a hard gate that demands mastery would deadlock the whole course behind `m0.area`.

**Card types, in emission priority:**

1. `review` — "7 skills are due · 11 questions · about 6 min"
2. `continue` — resume the checkpointed session
3. `lesson` — emitted instead of `skill` when `state === 0` and the lesson has never been opened
4. `skill` — practice one skill
5. `unittest` — every non-badged skill in the unit is ≥ familiar and the test is unpassed
6. `challenge` — ≥ 8 units complete

---

## 4. Persistence

### 4.1 Storage medium

`localStorage`, synchronous, one origin. Not IndexedDB: the total payload is under 100 KB, IndexedDB's async API would leak into every call site, and its private-browsing behavior is *worse*, not better. Not cookies (4 KB). Not `sessionStorage` (defeats the purpose).

### 4.2 Schema

Six namespaced keys, all prefixed `econ:`:

| Key | Contents | Write frequency |
|---|---|---|
| `econ:schema` | `"4"` — an integer as a string, read first, before anything else | on migration only |
| `econ:profile` | settings, `examDate`, `theme`, `profileSalt`, `createdAt`, `lastSeenAt`, a11y prefs | rare |
| `econ:skills` | `{ "m7.mc": SkillRecord, … }` ~98 entries | **every answer** |
| `econ:items` | `{ "m7.mc.n04": ItemRecord, … }` | **every answer** |
| `econ:sessions` | `{ active: SessionCheckpoint\|null, recent: SessionSummary[≤50] }` | every answer + session end |
| `econ:tests` | `{ "unit:costs": Attempt[≤10], "challenge": Attempt[≤10] }` | test end only |
| `econ:flags` | `{ openItemsResolved: ["O3"], correctionsAck: ["X6"], dismissedCards: [] }` | rare |

Splitting rather than one blob is a performance decision: the hot write path touches `skills` + `items` + `sessions` (~35 KB serialized), and keeping `profile`, `tests` and `flags` out of it means an answer costs ~0.5 ms of `JSON.stringify`, not 2 ms.

```js
SkillRecord = {
  p:        0..100,        // mastery points, 1 decimal
  st:       0..4,          // cached derived state; revalidated against deriveState() on load
  att:      int,           // total attempts
  cor:      int,           // total correct
  t:        [c1, c2, c3],  // correct count by tier
  u2:       int,           // UNHINTED correct at tier >= 2   (gate for proficient)
  u3:       int,           // UNHINTED correct at tier 3      (gate for mastered)
  h:        int,           // answers taken with >= 1 hint
  streak:   int,           // current in-a-row in the active set
  best:     int,           // best streak ever
  cap:      2|null,        // temporary state ceiling from the two-consecutive-wrong rule
  first:    epochMs|null,  // first CORRECT answer  (anti-cram gate reads this)
  last:     epochMs|null,
  lastCor:  epochMs|null,
  masteredAt: epochMs|null,
  iv:       number,        // review interval, days
  ease:     1.3..2.6,
  due:      epochMs|null,
  lapses:   int,
  recent:   "110111"       // last <=12 outcomes as a 0/1 string — 12 bytes, diffable, greppable
}

ItemRecord      = { seen: int, lastAt: epochMs, lastOk: 0|1, hints: int, ms: int }  // ms = median time

SessionCheckpoint = {
  kind: 'practice'|'review'|'quiz'|'unittest'|'challenge',
  route: '#/unit/costs/practice/m7.mc',
  skill: 'm7.mc'|null, unit: 'costs'|null,
  seed: int,                       // reconstructs the queue AND generated parameters exactly
  queue: ['m7.mc.n04', 'gen:costtable#3', …],
  idx: int, streak: int, hintsThisItem: int,
  answered: [{ id, ok, hints, ms }],
  startedAt: epochMs
}

Attempt = { at: epochMs, score: 0..1, n: int, perSkill: { 'm7.mc': 0|1, … }, durationMs: int }
```

**Size:** 98 skills × ~210 B ≈ 21 KB · ~500 items × ~60 B ≈ 30 KB · sessions ≈ 15 KB · everything else ≈ 8 KB. **~75 KB total**, against a 5 MB quota. Boot read + parse is under 5 ms.

**Write discipline.** `store.update(ns, fn)` mutates, marks the namespace dirty, and schedules a **400 ms debounced** flush. Forced synchronous flush on `visibilitychange → hidden` and on `pagehide` — not `beforeunload`, which is unreliable on mobile Safari and blocks the bfcache. On quota exceeded: trim `items` to the 200 most recent, then `sessions.recent` to 10, retry once, and on a second failure fall through to ephemeral mode with a banner.

### 4.3 Migration

`store.js` owns an ordered ladder. Index `i` migrates schema `i` → `i+1`:

```js
const CURRENT = 4;
const MIGRATIONS = [null, m1to2, m2to3, m3to4];   // MIGRATIONS[1] takes v1 -> v2
```

Boot sequence:

1. Read `econ:schema`. Absent but some `econ:*` key exists → assume `1`. Absent and nothing exists → fresh profile at `CURRENT`.
2. Write the untouched blob to a single backup slot `econ:backup` = `{ v, at, data }` (overwritten each upgrade — one slot, not a history).
3. `while (v < CURRENT) { data = MIGRATIONS[v](data, { now }); v++ }`
4. Write all namespaces, then `econ:schema = String(CURRENT)`.
5. On any throw: restore from `econ:backup`, leave `econ:schema` at the old value, and show a **non-blocking** banner — *"Your saved progress couldn't be upgraded. Nothing was deleted. Export it below and it can be recovered."* — with a live Export button. **Never silently wipe. Never silently continue with half-migrated data.**

Rules for migration authors, stated in the file header and enforced by `test-migrations.mjs`:

- A migration is **pure**: `(data, { now }) => data`. No `localStorage` access, no `Date.now()`, no `Math.random()`.
- **Unknown keys are preserved**, never dropped. A newer export imported into an older build must not lose fields.
- Every migration ships with `tools/tests/helpers/fixtures/store-v{n}.json` and a test asserting the full `v{n} → CURRENT` path preserves a named list of fields.
- Migrations are **idempotent-checked**: running the ladder twice must produce a deep-equal result.

Realistic near-term migrations: v1→v2 adds `u2`/`u3` (derived conservatively from `t` and `h` — assume hinted when unknown, which under-credits rather than over-credits); v2→v3 adds the review fields (`iv`, `ease`, `due`, `lapses`), initializing `due = dayStart04(now + 1d)` for any skill already ≥ familiar; v3→v4 renames legacy topic ids where the content model splits one into two (e.g. `m6.dwl` → `m6.dwl` + `m6.dwl2`), carrying `p` forward to the parent and starting the new child at zero.

### 4.4 Export

`#/settings` → **Export progress**:

```json
{
  "format": "econ-progress",
  "version": 4,
  "exportedAt": "2026-07-27T21:14:03.221Z",
  "app": "econ-course",
  "courseHash": "a91c3f2e",
  "data": { "profile": {…}, "skills": {…}, "items": {…},
            "sessions": {…}, "tests": {…}, "flags": {…} }
}
```

Delivered with `new Blob([json], {type:'application/json'})` → `URL.createObjectURL` → a synthetic `<a download="econ-progress-2026-07-27.json">` → `revokeObjectURL`. Works on `https:` and on `file://`.

`courseHash` is the hash of `bank/index.json`, so an import can warn when the content has changed since the export.

### 4.5 Import

`<input type="file" accept="application/json,.json">` → `FileReader.readAsText` — **not** `fetch`, which fails on `file://` and would break import inside the offline bundle, which is precisely where it is most needed.

Validation: `format === 'econ-progress'`, `version ≤ CURRENT` (a newer file is refused with a clear message), then run the migration ladder on the imported payload.

Then a three-choice dialog:

- **Merge, keep the best** *(default)* — per skill: `p = max`, counters (`att`, `cor`, `t`, `u2`, `u3`, `h`) summed, `best = max`, `first = min(non-null)`, `last`/`lastCor`/`masteredAt` = `max`, `due = min(non-null)` (an earlier review wins), `ease` = the one belonging to the larger `iv`, `recent` = the more recent record's string. `flags` arrays unioned. `sessions.recent` concatenated, deduped by `startedAt`, trimmed to 50. `tests` attempts concatenated and trimmed to 10 per key. This is what makes phone ↔ laptop usable with no server.
- **Replace everything** — full overwrite, itself preceded by a silent auto-export.
- **Cancel.**

`courseHash` mismatch is a **warning, not a block**. Unknown skill ids go into a reported `orphans` bucket rather than being discarded, so a future rename can recover them.

### 4.6 Reset

`#/settings` → **Reset progress**, deliberately two-step:

1. Type the literal word `reset` into a text field (not a checkbox — a checkbox is one mis-tap).
2. Confirm in a focus-trapped modal.

Before deleting, the app **silently triggers the same export download**, so a mis-click is recoverable from the Downloads folder without the student knowing to ask.

Deletion iterates `Object.keys(localStorage)` and removes only keys matching `/^econ:/` — never `localStorage.clear()`, which would nuke anything else on the origin (relevant on `github.io`, a shared origin across every project on that account).

Two narrower resets are offered next to it, because they are what is actually wanted 90% of the time:

- **Reset one unit** — zeroes the skills in one unit, leaves the rest.
- **Reset review schedule only** — clears `iv`/`ease`/`due`/`lapses`, keeps `p` and state. The escape hatch for "I let 200 reviews pile up and I want to start the schedule clean."

### 4.7 Private browsing and blocked storage

Probed once at boot, in the inline boot script, before the module app loads:

```js
var STORAGE_OK = false;
try {
  localStorage.setItem('econ:probe', '1');
  STORAGE_OK = localStorage.getItem('econ:probe') === '1';   // write-then-read-back
  localStorage.removeItem('econ:probe');
} catch (e) { STORAGE_OK = false; }
```

The read-back check matters: some embedded webviews (in-app browsers in Instagram, some Android WebViews) accept `setItem` silently and store nothing. A `try/catch` alone does not catch that.

**On failure**, `store.js` swaps its sink for an in-memory `Map` with an identical API, sets `store.ephemeral = true`, and emits `store:ephemeral`. Nothing else in the app changes — all mastery math, all sessions, all rollups work normally for the life of the tab. The shell renders a persistent, dismissible strip:

> **Progress won't be saved.** This browser is blocking storage — a private window will do that. You can still practise. Use **Export** before you close the tab.

with a live Export button. Additionally, in ephemeral mode `#/settings` renders the export JSON into a `<textarea readonly>` alongside the download button, because some locked-down environments block downloads too and copy-paste is the last resort that always works.

Browser-specific behavior worth naming:

- **Safari private:** historically threw on `setItem` at quota 0; modern Safari grants a small ephemeral quota cleared when the tab closes. Both land in the fallback path (the second silently — data appears to save, then vanishes), so the banner is shown whenever `!STORAGE_OK` **or** `document.visibilityState`-based heuristics are unavailable. Safari also caps all script-writable storage at **7 days** of no interaction under ITP; `profile.lastSeenAt` is written on every boot, and if the gap since the previous `lastSeenAt` is over 7 days while `skills` is empty, the app shows a one-time "it looks like your browser cleared your progress — import a backup?" card.
- **Firefox private:** localStorage works, is discarded on session end. Same banner.
- **Chrome incognito:** works, partitioned, discarded on close. Same banner.
- **`file://` (the offline bundle):** Chrome shares one `file://` localStorage across all local files; Firefox partitions per file; Safari blocks it. Where the probe succeeds, the offline build shows a one-time note: *"This offline copy keeps its own progress, separate from the website. Export from one and import into the other to sync."* Where it fails, the ephemeral banner covers it.

---

## 5. State and render without a framework

### 5.1 Shape

One store, one bus, view modules with `mount`/`unmount`, real DOM built by `h()`, exactly two delegated listeners. No virtual DOM, no diffing, no reactivity, no proxies.

That is a defensible choice at this scale, not a nostalgic one: a lesson view is ~200 nodes and the dashboard is ~400. A diffing layer costs more code than it saves, and every framework-free bug it prevents is replaced by a framework-free bug in the framework.

### 5.2 Store

```js
store.get(ns)                  // 'skills' | 'profile' | 'items' | 'sessions' | 'tests' | 'flags'
store.update(ns, mutatorFn)    // apply, mark dirty, debounce-write, emit 'change:' + ns
store.subscribe(ns, fn)        // returns an unsubscribe function
store.flush()                  // synchronous write; called on pagehide / visibilitychange
store.ephemeral                // boolean
```

Mutations are explicit and always pass through `update`. Reads return the live object — the discipline is enforced by convention plus a test (`test-render.mjs` snapshots a namespace before and after a render pass and asserts nothing changed).

### 5.3 Bus

`core/bus.js` is ~20 lines of `on` / `off` / `emit` over a `Map<string, Set<fn>>`. The complete event vocabulary:

`route:change` · `session:answer` · `session:end` · `skill:updated` · `store:ephemeral` · `toast` · `figure:interact`

Keeping the list this short is itself the design: an event bus with 40 events is a global mutable namespace with extra steps.

### 5.4 View lifecycle

Every view module exports exactly this contract:

```js
export const meta = {
  title(params) { return 'Marginal cost · Costs'; },
  needs: ['course', 'skills', 'content/u07'],      // data keys the loader must resolve first
  lazy: false                                       // true → imported via dynamic import()
};
export async function mount(root, params, ctx) { /* build DOM into root */ }
export function unmount() { /* optional; router also runs registered cleanups */ }
```

The router's navigation sequence:

1. Parse hash → `{ name, params, query }`; resolve aliases.
2. `prev.unmount?.()`; run every cleanup registered via `ctx.onCleanup(fn)`; abort the previous `AbortController`.
3. `viewRoot.replaceChildren()` — one container swap. No reconciliation.
4. `await loader.need(meta.needs)`, showing a skeleton **only after 120 ms** (an instant load must not flash a skeleton — the flash reads as slower than the load).
5. `await mount(viewRoot, params, ctx)`, with `if (ctx.stale()) return;` after every await.
6. Set `document.title`, move focus to `h1[tabindex="-1"]`, `a11y.announce(title)`, restore or reset scroll.

### 5.5 DOM construction and content safety

`core/dom.js`, roughly 60 lines: `h(tag, props, ...children)` returning real elements, `svg(tag, props, ...)` for the SVG namespace, `frag(...)`, `setText(el, s)`, `renderRich(tokens)`.

**All user-visible text is set via `textContent`.** There is no `innerHTML` anywhere in the application, which deletes the entire escaping surface that the legacy file hand-rolls twice (it defines `esc()` at line 2182 and again at 2328 — two copies of the same function, which is exactly how escaping bugs happen).

Rich content is a **token array in JSON, never an HTML string**:

```json
["p", "Consumer surplus is ",
      ["b", "what a buyer was willing to pay"],
      " minus ",
      ["b", "what they actually paid"],
      ". Read the demand curve ",
      ["em", "in reverse"],
      ": at a given quantity it gives the maximum a buyer will pay."]
```

Supported node kinds: `p`, `b`, `em`, `code`, `var` (renders `P*`, `Q*`, `ΔTC/ΔQ` in the mono face), `sub`, `link` (`["link", "m7.avg", "average total cost"]` → `#/skill/m7.avg`), `formula`, `list`/`item`, `table`, `figure` (`["figure", "fig-surplus-hats", {"P": 10}]`), `callout` with a variant (`star`, `warn`, `note`), and `correction` (`["correction", "X6"]` → renders `ui/correctioncard.js` inline from `corrections.json`).

`renderRich` walks the array and builds nodes. Three payoffs: content is diffable and lintable as data; the same tokens render to DOM, to plain text for the search index, and to a print stylesheet; and a content file can never inject markup.

Two components exist specifically so that fine-grained updates do not force a re-mount — `ui/masteryring.js` and `ui/streakdots.js`. Each is `{ el, update(state) }`, held in the view's closure, subscribed to the store, and disposed in `unmount`.

### 5.6 Event delegation

Exactly **two** listeners, installed once in `main.js`:

**Click.** `document.addEventListener('click', ...)` resolves `e.target.closest('[data-act]')`, reads `data-act` plus any `data-*` payload, and dispatches through a scoped action table:

```html
<button data-act="check">Check</button>
<button data-act="hint" data-level="1">Get a hint</button>
<button data-act="opt" data-k="2">Substitutes are on the list; complements are not</button>
```

Views register their handlers into `ACTIONS[viewName]` on mount and the router clears that scope on unmount, so a click landing on a stale node from an unmounted view is a no-op instead of a crash.

**Keydown.** `document.addEventListener('keydown', ...)` implements the global keymap: `/` focus search · `Esc` close overlay / clear search · `1`–`9` select option n · `Enter` check, then next · `h` reveal next hint · `?` shortcut sheet · `g` then `u`/`d`/`r` jump to units / dashboard / review. Guarded by `if (e.target.matches('input, textarea, select, [contenteditable]')) return;`, with `Enter` and `Escape` exempted from the guard.

**Direct binding** is used for anything owning continuous state: pointer drag on an SVG handle, `input` on a numeric field, `IntersectionObserver` sentinels. The stated rule: *delegate anything that can appear more than once or be re-rendered; bind directly to anything that owns continuous state, and tear it down in `unmount`.*

**Navigation is plain HTML.** Every link is `<a href="#/unit/costs">` with no click handler at all. Middle-click, ⌘-click, "copy link address" and "open in new tab" all work for free, and the router only ever listens to `hashchange`.

### 5.7 Mobile and accessibility, in the render layer

- Nav rail (250 px) collapses to a **bottom tab bar** under 720 px: Course · Practice · Review · Progress. Thumb-reachable, which matters because this is a phone-first study tool.
- Minimum touch target 44×44 px; option rows are full-width and at least 56 px tall.
- **`pointerdown`/`pointermove`/`pointerup`**, never `mouse*`; `touch-action: none` on drag surfaces; `setPointerCapture` so a drag survives leaving the element.
- Every drag interaction has a **keyboard equivalent**: arrow keys nudge a graph handle by one grid step, Shift+arrow by five; `dragdrop` items expose a "move to bin" listbox fallback; `clickgraph` items expose a numbered-region list.
- No hover-only affordance anywhere.
- `prefers-reduced-motion: reduce` disables ring-fill and streak animations; the boot script stamps `data-reduced-motion` on `<html>` before first paint.
- Theme is stamped by the boot script from `econ:profile` before first paint, so there is no flash.

### 5.8 Decoupling the exercise player from the question data

Three layers with hard boundaries. This is the most important seam in the codebase.

**Layer 1 — the item is inert data.** No DOM, no HTML, no functions:

```json
{
  "id": "m7.mc.n04",
  "skill": "m7.mc",
  "tier": 2,
  "type": "numeric",
  "prompt": [["p", "Using Clifford's table (", ["b", "FC = $10"],
              "), what is marginal cost at Q = 4?"]],
  "figure": { "kind": "table", "ref": "clifford-fc10", "rows": [0,1,2,3,4] },
  "answer": { "value": 15, "unit": "$", "tol": 0, "acceptFraction": false },
  "hints": [
    [["p", "Marginal cost is the change in ", ["b","total"], " cost from one more unit: MC = ΔTC / ΔQ."]],
    [["p", "Read TC at Q = 3 and at Q = 4 off the table. TC(3) = $35, TC(4) = $50."]],
    [["p", "Now subtract: $50 − $35 = ?"]]
  ],
  "solution": [
    ["step", "MC = ΔTC / ΔQ."],
    ["step", "TC(3) = FC + VC = $10 + $25 = $35."],
    ["step", "TC(4) = FC + VC = $10 + $40 = $50."],
    ["step", "MC = ($50 − $35) / (4 − 3) = ", ["b", "$15"], "."]
  ],
  "misconceptions": {
    "40": "That's VC at Q = 4, not the change in total cost.",
    "50": "That's TC at Q = 4. Marginal cost is the difference between two totals.",
    "12.5": "That's ATC at Q = 4 — an average, not a marginal."
  },
  "provenance": "source",
  "paramSet": "clifford-fc10",
  "src": "notes/06-module-07-short-run-costs.md#cliffords-worked-table"
}
```

`paramSet` is not decoration. The notes warn explicitly that Module 7 runs **four mutually incompatible parameter sets** (Clifford FC = $10, pizza shop FC = $20, the barbershop, Pizza Shack) and that cross-contaminating them is how questions get lost. `test-bank-integrity.mjs` asserts that an item's text mentions at most one parameter set and that `paramSet` matches it; the player renders the set's name as a persistent chip above the figure — the *"which example are we in?"* affordance the recon requires.

**Layer 2 — type modules own behavior and know nothing else.** Every `exercise/types/*.js` exports the same five members and imports nothing from `mastery/`, `views/`, or `store`:

```js
export const type = 'numeric';
export function render(item, host, api)   // build inputs; call api.answerable(bool) when ready
export function read(host)                // → a JSON-serializable response
export function grade(item, response)     // PURE → { correct, partial, feedback?, focus? }
export function reveal(item, host)        // put the right answer in the UI (correction mode)
export function describe(item)            // → plain-text form, for the search index and print
```

**`grade` is pure.** No DOM, no globals, no `Math.random`, no `Date.now`. `(item, response) => result`. That one constraint is what makes the highest-risk code in the application testable in Node with zero shims, and it is enforced by `test-nodate.mjs` plus review.

**Layer 3 — the player orchestrates and emits.** `exercise/player.js` owns the queue position, the streak, the hint index, and the timer. It resolves the type module through `registry.js` and never imports a type directly. On every submit it emits one event:

```js
bus.emit('session:answer', {
  itemId: 'm7.mc.n04', skill: 'm7.mc', secondary: [], tier: 2,
  correct: true, partial: 1, hintsUsed: 1, solutionRevealed: false,
  attemptInItem: 1, ms: 8412, context: 'practice'   // 'practice'|'review'|'unittest'|'challenge'
});
```

**The player never imports the mastery engine.** `mastery/index.js` subscribes to `session:answer` and applies `transitions.applyAnswer` and `scheduler.reviewOutcome`. Consequences, both of which the test suite depends on:

- `test-player.mjs` drives a full 10-item session with the mastery subscriber unregistered, and asserts the exact event stream.
- `test-transitions.mjs` feeds synthetic event streams into the real mastery engine with no DOM whatsoever.

`session.js` sits above the player and owns *what to ask*; the player owns *how to ask it*. That split is why "add a course challenge" is a new queue builder rather than a change to the player.

**Generators** are `(rng, params) => item` and produce exactly the schema above, so the player cannot tell an authored item from a generated one. Each generator also exports `verify(item)`, which recomputes the answer from the item's own parameters — used only by the test suite, and the reason a wrong generated answer cannot ship.

---

## 6. Performance

### 6.1 Budget

| Metric | Target |
|---|---|
| First meaningful paint, mid-range phone, 4G | **< 400 ms** |
| Repeat visit (warm HTTP cache) | **< 120 ms** |
| Bytes transferred for the first route | **≤ 120 KB** |
| Bytes for opening a unit and starting practice | **≤ 200 KB additional** |
| Answer → feedback rendered | **< 16 ms** (one frame) |
| Offline bundle total | **< 2.0 MB** (expected ~1.35 MB) |

### 6.2 Data splitting

| File | Size | Loaded |
|---|---|---|
| `data/course.json` | ~18 KB | always — nav, home, dashboard, unit list, item counts |
| `data/skills.json` | ~14 KB | always — weights, prereqs, streak goals |
| `data/bank/index.json` | ~6 KB | always — `itemId → {unit, skill, tier, type}` + content hashes |
| `data/content/u{NN}.json` | 25–60 KB | on entering a unit |
| `data/bank/u{NN}.json` | 60–130 KB | on starting an exercise in that unit |
| `data/search.json` | ~70 KB | on first `/` keypress or `#/search` |
| `data/{corrections,openitems,glossary,formulas,structures,conventions}.json` | 8–30 KB each | on visiting that reference page |

`bank/index.json` is the piece that makes cross-unit sessions cheap: the course challenge and the review queue are built entirely from the index (which items exist, for which skills, at which tier), and only the 3–5 unit bank files that the chosen items actually live in are then fetched. A 30-item challenge spanning 8 units loads roughly 400 KB, not 1.0 MB — and it loads them in parallel while the first item, whose unit is fetched first, is already on screen.

### 6.3 Loading

`core/loader.js`:

```js
loader.need(keys)     // → Promise; in-flight de-dupe Map + resolved cache + AbortController
loader.warm(keys)     // fire-and-forget prefetch, requestIdleCallback-scheduled
loader.has(key)       // sync check, used to decide whether to show a skeleton at all
```

- **De-dupe.** Two views asking for `bank/u07` concurrently share one request.
- **Hash-stamped URLs.** `./data/bank/u07.json?v=a91c3f`, hash from `bank/index.json`. Lets `data/` be `immutable` and still update instantly on deploy.
- **Prefetch on intent.** `pointerenter` and `focus` on any `<a href="#/unit/…">` warms that unit's **content** file only — never the bank, which is 3× larger and only needed if practice actually starts. Scheduled with `requestIdleCallback` (fallback `setTimeout(…, 200)`), and skipped entirely when `navigator.connection.saveData` is true.
- **Inline-data branch** for the offline bundle, per §1.5 step 4.

### 6.4 Code splitting

Static imports for the common path — `home`, `dashboard`, `unit`, `lesson`, `core/*`, `ui/*`. Splitting these would add a round trip to the route every user hits first.

Dynamic `import()` for the heavy leaves:

- `views/exercise.js`, `views/unittest.js`, `views/challenge.js`
- `exercise/types/{clickgraph,dragdrop,table,ordering}.js` — loaded on first use of that type, which is why the type registry is `type → () => import(...)`
- `diagrams/figures/*` — per figure, on first render
- `generators/*` — per generator
- `views/search.js` together with `search.json`

The real risk with native modules is a **request waterfall**, not request count. `index.html` therefore carries `<link rel="modulepreload">` for the nine first-paint modules — `main`, `core/{router,store,bus,dom,loader,rng}`, `ui/shell`, `views/home` — generated by `tools/build-index.mjs` from the actual import graph, so it cannot drift out of sync with the code.

### 6.5 What must be inlined in `index.html`

1. **Critical CSS**, ~4 KB in a `<style>`: the token block, the shell grid, the nav rail / tab bar, the skeleton. Extracted from `assets/css/tokens.css` and `layout.css` by `build-index.mjs` — never hand-copied, because a hand-maintained duplicate of the token values will drift on the first color change.
2. **The boot script**, ~1.5 KB inline classic script, before the module app: reads `econ:profile` for `theme` and `reducedMotion` and stamps `data-theme` / `data-reduced-motion` on `<html>` **before first paint** (no flash), runs the storage probe (§4.7), and records `performance.now()` as a baseline.
3. **Fonts.** Self-hosted `.woff2`, `font-display: swap`, `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the two faces used above the fold (Bricolage Grotesque 700, Source Serif 4 400). The full Bricolage variable font is ~90 KB; a Latin-basic subset is ~22 KB, so `build-index.mjs` should subset if a subsetter is available and otherwise ship the full file with only those two preloaded. The other three faces load unpreloaded.
4. **The app shell markup** — header, nav rail, `#view` with a skeleton — as static HTML, so something meaningful is painted before a single byte of JS executes.
5. **Nothing else.** No course data, no bank, no figures, no glossary.

### 6.6 Runtime

- **Dashboard** renders ~98 skill rows: built into a `DocumentFragment`, one `replaceChildren`. Zero per-row listeners (delegation).
- **Rollups memoized** on a `dirtyUnits: Set<string>`; `session:answer` marks one unit dirty, so the dashboard recomputes one unit's percentage, not fifteen.
- **Figures cached** in `Map<figureKey, SVGElement>`; re-showing uses `cloneNode(true)`. The legacy file's ten SVGs are 39 KB of markup; rebuilding them per render is the obvious waste to avoid.
- **Long lists** (glossary ~200 terms, the all-items browser) render 40 rows plus an `IntersectionObserver` sentinel that appends 40 more. Simpler than a virtual list, and correct for lists that are hundreds long rather than tens of thousands.
- **`content-visibility: auto`** with `contain-intrinsic-size` on off-screen unit cards and glossary entries.
- **No layout thrash in interactions.** Any drag on an SVG caches `getBoundingClientRect()` on `pointerdown` and never re-reads until `pointerup`; pointer positions are converted through the cached rect and the viewBox scale.
- **Store writes debounced 400 ms.** `JSON.stringify` of `skills` (~21 KB) is ~0.3 ms, so nothing cleverer than a debounce is warranted.
- **The answer→feedback path** must stay under one frame: `grade()` is pure arithmetic, the feedback panel is ~15 nodes, and the mastery update is O(1) on one record. Nothing on that path touches storage synchronously.

### 6.7 Offline bundle performance

Everything inlined is ~1.35 MB, of which ~1.0 MB is the question bank. Parsing 1 MB of JSON at boot would cost 40–80 ms on a phone — survivable but pointless. The bundle therefore stores each data key as a **string**, and `loader.need()` `JSON.parse`s only the keys actually requested. Opening the offline file parses `course` + `skills` + `bank/index` = ~38 KB. Starting a Module 7 practice set parses one more unit file.

---

## 7. Testing

`node --test tools/tests/` on Node v24.14.1. **Zero dependencies.** `npm test` runs `lint-modules.mjs` and `validate-content.mjs` first, so a syntax-subset violation or a schema break fails before any test executes.

### 7.1 Layer 1 — pure functions, no shims

This is where the bulk of the value is, because §5.8 made the grader and §3 made the mastery engine pure by construction.

**`test-grade.mjs` — every type module's `grade()`.** Table-driven `[item, response, expected]`. Concrete cases that must be covered, each drawn from a real trap in the course:

- **numeric tolerance and formatting** — for `{value: 15}`: `"15"`, `"15.0"`, `"$15"`, `" 15 "`, `"15 dollars"` all correct; `"1,500"` correct for `{value: 1500}`; `"-15"` and `"−15"` (U+2212) both wrong; `{value: 0.333, tol: 0.01}` accepts `0.33` and `0.34`, rejects `0.3`.
- **percent vs fraction** — an elasticity item with `acceptFraction: false` accepts `40` and `40%` but **rejects** `0.4`. This is the actual `m5.calc` trap and it must be an explicit test, not an accident of the parser.
- **elasticity sign** — `|Ed|` items accept both `1.5` and `-1.5`; **cross-elasticity** items accept only the signed value, because `m5.sign` exists precisely to teach that a negative cross-elasticity means complements.
- **multiselect** — exact set required by default; `partialCredit: true` scores `max(0, (hits − falsePositives) / required)`; selecting all four options on a "select all that apply" with two correct scores 0, not 0.5.
- **dropdown-in-sentence** — per-blank grading, `partial = correctBlanks / total`, `correct` only at `partial === 1`. Fixture: the four simultaneous-shift cases — *"If demand rises and supply rises, quantity [rises] and price [is ambiguous]"* — including the case where the student gets quantity right and ambiguity wrong.
- **clickgraph** — point-in-polygon against the item's `regions`, plus a 12 px slop radius for `point` targets. Must assert that clicking the **transfer rectangle** when asked for the **DWL triangle** returns the specific misconception feedback, not a generic "incorrect".
- **ordering** — exact sequence for `correct`; `partial` = longest common subsequence / n. Fixture: McGlasson's four-step process and the monopoly three-step method.

**`test-transitions.mjs` — the mastery math.** Written as named scenarios, not as unit tests of individual multipliers:

| Scenario | Assertion |
|---|---|
| Ten tier-1 corrects in one sitting | final state ≤ `proficient`, `masteredAt === null` |
| The §3.3 worked trace | after item 5, `p === 66.0`, state `proficient`, `u2 === 2`, `u3 === 1` |
| Same trace, one hint per item | `p === 39.6`, state `attempted` |
| Full mastery path over 3 calendar days | state `mastered`, `masteredAt` set, `due` set |
| Wrong on a due review while mastered | state `familiar`, `masteredAt === null`, `iv === 1` |
| Hints never increase penalty | `loss(3 hints) === loss(0 hints)` for the same item and state |
| Clamping | 200 corrects → `p === 100`; 200 wrongs → `p === 0`, state `attempted`, **not** `notstarted` |
| Two consecutive wrongs then two corrects | `cap` set to 2 then cleared |

Plus a hand-rolled property test: a seeded LCG generates 20,000 random event sequences and asserts three invariants after every event — `p ∈ [0, 100]`; `st === deriveState(rec, now)`; and `masteredAt !== null ⟹ (now − first) ≥ 3 days`.

**`test-scheduler.mjs`.** Golden ladder from `(iv=1, ease=2.0)` with `q = 1.0` five times: `[2, 4, 9, 19, 41]`, then `60`, then `60` forever. `q = 0.5` resets `iv` to 1 and drops `ease` by 0.25 with a 1.3 floor. `due` always lands exactly on 04:00 local. Exam mode with `examDate = now + 10 days` forces `iv ≤ 2` for every skill.

All time is injected — every function in `mastery/` and `exercise/` takes `now` as an argument. **`test-nodate.mjs` greps `js/mastery/` and `js/exercise/` for `Date.now(` and `new Date(` and fails on any hit.** That single grep is what keeps the whole layer deterministic.

**`test-rollup.mjs`.** Hand-computed fixture: unit `costs` with 4 non-badged skills at weights 2, 1, 1, 1 in states mastered / proficient / familiar / not-started → `(2×1.0 + 0.8 + 0.5 + 0) / 5 = 0.66`. Asserts badged skills are excluded, and asserts `courseMastery !== mean(unitMastery)` on a fixture engineered so the two differ.

**`test-recommend.mjs`.** A gated skill is never returned. A blocked high-scorer is replaced by its prereq with the right reason string. A due review outranks a fresh lesson. A skill practised 10 minutes ago and not due is deprioritized below one practised last week.

**`test-generators.mjs`.** For every generator, 500 seeds, asserting: `verify(item)` passes; the stated answer is not also present among the distractors; all values satisfy the generator's own niceness constraints (the surplus generator never yields a non-integer triangle area; the midpoint generator never yields a zero denominator; the cost-table generator's MC column always equals ΔTC); no two of the 500 are byte-identical; and every item validates against the item schema.

**`test-migrations.mjs`.** For each `fixtures/store-v{n}.json`: run the ladder to CURRENT, assert a named field list survives, assert idempotence (running the ladder twice is deep-equal), and assert that a deliberately throwing migration triggers restore-from-`econ:backup` with `econ:schema` unchanged.

### 7.2 Layer 2 — data integrity

`test-bank-integrity.mjs` is the highest-value file in the suite, because it turns every defect the recon found into a permanent regression test. It reads `data/bank/*.json`, `data/course.json`, `data/skills.json`, `data/corrections.json` and asserts:

1. Every `item.skill` exists in `skills.json`; every non-badged skill has **≥ 6 items**, with **≥ 2 at tier 1, ≥ 2 at tier 2, ≥ 1 at tier 3**. Without this the streak tier-escalation silently degrades — the recon found `m4.both`, `m6.ps` and `m10.cap` sitting at 3 items each.
2. Every item has `hints.length ≥ 2` and a non-empty `solution`.
3. **MCQ correct-answer position** across the whole bank is within 5 percentage points of uniform per position. The direct regression test for the legacy bank's **84.9%-is-option-B**.
4. **MCQ correct-option character length** is within 15% of the mean distractor length in the same item. The regression test for the **1.93× length tell**.
5. No duplicate stems after normalization (lowercase, strip punctuation and whitespace). Catches the Q171/Q331 verbatim-duplicate class.
6. **Cross-contamination guard.** An item whose text matches `/FC\s*=\s*\$?10\b/` must declare `paramSet: "clifford-fc10"`; `/FC\s*=\s*\$?20\b/` must declare `"pizza-shop-fc20"`. No item may reference two parameter sets. This encodes the notes' own standing principle — *never cross-contaminate numerical examples between sources* — as a build failure.
7. Every `src` path resolves to a file under `notes/` and the named anchor exists in it. `notes-diff.mjs` reports drift when the notes are updated.
8. Every correction `X1`–`X20` in `corrections.json` is referenced by at least one item or lesson. This enforces the recon's rule that **corrections live at the point of use, not only in an appendix** — the diet-cola correction has to be attached to `m5.det`, not filed away.
9. Every `figure.ref` resolves to a registered builder in `diagrams/figures/`.
10. Every `misconceptions` key is a plausible response for that item's type (a numeric key parses as a number; an MCQ key is a valid option index).
11. The files parse. (`JSON.parse` is the test — no NaN, no `undefined`, no trailing commas.)

`validate-content.mjs` does the same job for `content/*.json`: every `renderRich` token kind is known, every `["link", id, …]` target exists, every `["correction", id]` and `["figure", ref]` resolves.

### 7.3 Layer 3 — DOM code, with a 120-line shim

`tools/tests/helpers/dom.js` implements only what the app uses: `createElement`, `createTextNode`, `createElementNS`, `appendChild`, `replaceChildren`, `remove`, `setAttribute`, `classList`, `dataset`, `textContent`, `closest`, a `querySelector` limited to `#id` / `.class` / `tag` / `[attr]`, and `addEventListener` / `removeEventListener` / `dispatchEvent` with bubbling. It **counts live listeners and live store subscriptions**. It is ~120 lines and it has its own test.

- **`test-render.mjs`** — mounts every view against fixture data and asserts structure and text. Critically, after `unmount()` it asserts **zero leaked listeners and zero leaked store subscriptions**. That one assertion catches the leak class that eventually kills every long-lived hand-rolled SPA, and it is impossible to catch by manual testing.
- **`test-player.mjs`** — the integration test, with no browser. Drives a full 10-item session with scripted responses (including a miss at item 4 to exercise correction mode and the requeue), asserts the exact `session:answer` event stream, then feeds that stream into the **real** `transitions.js` and asserts the resulting `SkillRecord`. End-to-end coverage of the seam described in §5.8.
- **`test-router.mjs`** — a fake `location` / `history`. Asserts every URL shape in §2.2 parses to the right `{name, params, query}`; unknown routes → `notfound`; aliases `#/m7` and `#v-m7` both resolve to `#/unit/costs` via `location.replace` (no extra history entry); mid-session advance calls `replaceState`, not a hash assignment; a `?s=` deep link reconstructs the identical queue.

### 7.4 Layer 4 — build verification

`test-bundle.mjs` runs `build-offline.mjs` into a temp directory and asserts:

- `new Function(extractedScriptBody)` does not throw — the bundle parses, catching a bad module rewrite.
- Zero `import ` / `export ` tokens at statement position; zero `import.meta` occurrences.
- Zero `fetch(` calls against a `data/` path.
- Every key under `site/data/**` appears in `window.__ECON_DATA_RAW__`, and each value `JSON.parse`s.
- No `https?:` in any `src=`, `href=`, or `url(` — the offline guarantee.
- Total size < 2.0 MB.

`lint-modules.mjs` runs the bundler's own parser over every file in `site/js/`, so the syntax subset is enforced at commit time rather than discovered at build time, and it additionally fails on an import cycle or a reassigned export.

### 7.5 What stays manual

Listed honestly in `tools/tests/manual-checklist.md` so nobody mistakes silence for coverage: real font rendering and fallback metrics; drag on a physical touchscreen; VoiceOver and TalkBack announcement order through a full exercise; the print stylesheet for the formula sheet and corrections page; `file://` behavior of the offline bundle in Chrome, Firefox and Safari; and Safari private-window storage behavior.

---

## 8. Build order

Sequenced so that something is usable at every checkpoint and the riskiest seams are exercised first.

| Phase | Deliverable | Done when |
|---|---|---|
| **1** | `core/` + shell + router + `home`/`unit`/`lesson` views, with **one** unit's content (Module 7, the richest and most error-laden) | `#/unit/costs/lesson/mc-shape` renders from `content/u07.json`, Back works, `test-router.mjs` green |
| **2** | `store.js` + migrations + settings export/import/reset + ephemeral fallback | `test-migrations.mjs` green; a private window shows the banner and still works |
| **3** | Item schema + `mcq`/`numeric` types + `player` + `session` + render-time shuffle | 20 Module 7 items playable; `test-grade.mjs` and `test-player.mjs` green |
| **4** | `mastery/` — transitions, scheduler, rollup, recommend | `test-transitions.mjs` property test green; dashboard shows a real percentage |
| **5** | `tools/build-offline.mjs` + `lint-modules.mjs` + `test-bundle.mjs` | `dist/econ-offline.html` opens from Finder, deep links work, nothing is fetched |
| **6** | Remaining item types, generators, `diagrams/figures/*` | `test-generators.mjs` green over 500 seeds each |
| **7** | Bank port: ~300 items with rewritten option arrays, ~65 re-authored as richer types, ~85 net-new | `test-bank-integrity.mjs` green, including the option-position and contamination guards |
| **8** | Reference pages, corrections, open items, search index | Every X1–X20 is reachable both from its skill and from `#/corrections` |
| **9** | Unit tests, course challenge, exam mode | A full mock run end to end |

Phase 5 lands before the content bulk deliberately: the offline bundler constrains the module syntax, and discovering that after writing 60 files is expensive.
