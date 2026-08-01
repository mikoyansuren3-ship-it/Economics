# Principles of Microeconomics

An interactive course rebuilt from a semester of notes — lesson articles, manipulable
diagrams, and 468 exercises with hint ladders and worked solutions.

```bash
npm run dev            # serve at http://localhost:4173
npm test               # 82 tests, no dependencies
npm run build:offline  # one self-contained HTML file in dist/
```

## What this is

The course is Modules 1–11 of a Principles of Microeconomics class: the economic way of
thinking, then demand, supply, equilibrium, elasticity, surplus and deadweight loss,
short-run costs, and the three market structures, finishing with market failure. It is rebuilt from the student's own notes, so it
teaches the course **as taught**, including its idiosyncrasies — the instructor's determinant
lists, her graded graphing conventions, and the specific worked examples she uses.

Errors found in the course materials themselves are flagged inline in the lesson where they
occur, and where possible the source's wrong figure is used as a distractor, so the mistake
gets recognised rather than absorbed.

## Layout

```
site/
  index.html              app shell
  assets/css/             tokens.css (design system) · app.css · plot.css
  js/
    app.js                boot, hash routing, progress store
    views.js              course home, unit, lesson, practice, dashboard
    player.js             the exercise player
    core/mastery.js       skill state machine        (pure, no DOM)
    core/grade.js         answer grading, 10 types   (pure, no DOM)
    lib/                  dom · emk markup · seeded rng · localStorage
    plot/engine.js        SVG plotting               (no economics)
    plot/econ.js          economic models            (no DOM)
    widgets/              interactive diagrams
  content/
    course.js             7 units, 48 lessons, 70 skills
    items/<unit>.json     the exercise bank
    lessons/<unit>.js     lesson articles
tools/
  extract-legacy.mjs      pull the bank out of the original single-file site
  migrate-bank.mjs        port it into the new schema, applying the defect list
  lint-items.mjs          anti-tell and completeness rules
  lint-emk.mjs            every `$` is a literal or half of a matched pair
  guessability.mjs        measure whether the bank can be beaten without economics
  build-offline.mjs       emit the single-file build
  tests/
```

`plot/engine.js` knows no economics; `plot/econ.js` knows no DOM. Widgets are the only place
the two meet, which is what keeps every number testable in plain Node.

## The exercise bank

It began as 392 questions inherited from an earlier single-file study reference. An audit
found the bank was **not measuring anything**:

| Strategy, with zero economics knowledge | Before | After | Chance |
|---|---|---|---|
| Always press B | **84.9%** | 26.2% | 25% |
| Pick the longest option | 61.0% | 28.2% | 25% |
| Longest option, else B | **92.1%** | 27.7% | 25% |
| Correct/distractor length ratio | 1.93× | 1.03× | — |

Options rendered in authoring order and the correct answer sat at B in 333 of 392 items; D
was correct exactly once. Because the adaptive engine only flagged topics below 60%, it could
never fire.

The rebuild makes the bad state unrepresentable rather than asking authors to be careful:

- **Correctness is a boolean on the option.** There is no index to bias. Options shuffle at
  render, seeded on `(item id, attempt)`, so a reload is stable but a retry is not.
- **Option length parity is a blocking lint**, not a style note. Distractors carry the same
  kind of reason clause the correct answer does — which is also better pedagogy, since a
  distractor that says *why* it is tempting is what the feedback is built from.
- **`tools/guessability.mjs` measures it** on every build and fails if any strategy beats
  chance by more than ten points.

Content fixes applied during migration, all traceable to `docs/recon-bank-audit.md`: two items
dropped (one asserted a fabricated "fifth determinant of elasticity" and keyed the false claim
that a sole supplier faces inelastic demand), one re-keyed (shortage adjustment is
buyer-initiated per the notes — since confirmed against the Module 4 equilibrium screencast,
which has buyers competing for the one available unit by offering more money), four
quarantined as beyond-the-course, ten de-attributed where a claim about a named source could
not be verified.

Defects are matched on prompt **text**, not index, and the build fails if a rule stops matching
exactly one item — a silently un-applied fix would restore a wrong answer key.

## Mastery

Five states, from not-started to mastered. Two commitments:

**Mastery cannot be crammed.** A flawless first session tops out at *Proficient*. Mastery
additionally requires one unhinted transfer question and for the skill to survive three days.
A tool whose top state is reachable in twenty minutes tells you you are ready when you are not.

**Hints cost credit but never increase the penalty.** If pressing "hint" could hurt more than
guessing, nobody presses it, and the hint ladder is the main thing this rebuild adds.

Progress lives in `localStorage` under `econ:*`, versioned with a migration ladder, and is
exportable as JSON from the progress page.

## Design

Curve colours (crimson demand, teal supply) appear **only inside `<svg>`**. Verdict colours
(green, red) appear **only outside** it. The original site painted a wrong answer in the same
crimson as the demand curve directly above it, which on a graph question reads as "this is
about demand" rather than "this is wrong".

Every text pair clears WCAG AA against both surfaces in both themes. Mastery tiers are encoded
as ring geometry with a text label first and colour third, because adjacent tier colours sit at
about 1.4:1 contrast and cannot carry the distinction alone.

## Offline build

`npm run build:offline` emits `dist/econ-offline.html` — one file, no network, no server,
openable from a USB stick. The bundler resolves the import graph, strips module syntax,
concatenates in dependency order, and inlines the question JSON behind a `fetch` shim.

It refuses to build on `import * as` or renamed imports: both produce bindings that vanish when
the import clause is stripped, and the failure is silent — function declarations still hoist,
so the page renders its shell and everything looks defined while the script has aborted.

## Provenance

`docs/` holds the analysis the rebuild was based on: a content inventory with every worked
example and its full parameter set, a pedagogy gap analysis, the question-bank audit, five
design specs, and two adversarial critiques (one structural, one an economics fact-check).
