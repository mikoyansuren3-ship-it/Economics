I have everything I need. Both the notes and the legacy bank are verified against the specs.

---

# Adversarial Review — Microeconomics Learning Platform Spec Set

**Reviewed:** `design-curriculum.md` (171 KB), `design-exercises.md` (161 KB), `design-widgets.md` (83 KB), `design-architecture.md` (98 KB), `design-visual.md` (92 KB), against `/Users/Suro/Downloads/econ-notes/` (1,637 lines) and `/Users/Suro/Economics/site/legacy-reference.html`.

**Ground truth I re-derived independently** (so the review isn't circular): the legacy bank parses to exactly **392 items / 63 topics / 10 GRAPHS keys**, correct-answer index distribution **B = 333 (84.9%)**, A = 24, C = 34, D = 1; **65 items carry a graph**; **29 of 63 topics have fewer than 6 items**. Module distribution `m2:34 m3:30 m4:36 m5:41 m6:44 m7:43 m8:55 m9:50 m10:36 m11:23`. The curriculum's "241 of 392 in Units 1 and 5" checks out (100 + 141). The widgets spec's economics also checks out — I recomputed the hats market, chocolate market, Clifford table, barbershop, `FIRM.pc` cubic (min ATC = $10.00 at q = 12 is *exactly* stationary; min AVC = 55/9), `FIRM.mono` (600/$14/$2,400, CS ledger 7,200 = 1,800 + 3,600 + 1,800), and the natural-monopoly roots (1,089.9 / $9.10 / DWL $60.61). **All of it verifies.** The math is the strongest part of this spec set. Everything below is about the parts that don't hold together.

---

## 1. Contradictions between specs

### 1.1 The specs describe three different courses

The single most damaging problem. There is no agreed course shape.

| Spec | Units | Evidence |
|---|---|---|
| curriculum | **6** | "Unit 1 · How markets work (17 skills) … Unit 6 · Market failure (9)" — challenge strata 7+3+3+4+10+3 = 30 |
| visual | **10** | "`63 skills across 10 units`"; the rail literally enumerates `02 Demand … 11 Market failure` |
| architecture | **15** | "D4 … 15 unit cards"; slug list `graph-reading · demand · supply · equilibrium · elasticity · area-geometry · surplus · production · costs · perfect-competition · monopoly · monopolistic-competition · natural-monopoly · market-failure · oligopoly` |

These are not reconcilable by a rename. Curriculum's Unit 1 = Modules 2+3+4; architecture splits those into four units *plus* a synthetic `graph-reading` unit. Visual's rail template (`├─ MARKETS ─┤ 02 Demand …`) cannot render curriculum's IA, and architecture's `#/unit/costs` cannot render visual's `02 Demand` numbering. Architecture even states the reason numbering is impossible — "Modules 9 and 10 are a confirmed joint module, so numbering in the URL would encode a lie" — while visual's rail numbers every row.

**Worse: 4 of architecture's 15 units have no basis in the notes at all.** `graph-reading`, `area-geometry`, and `production` are invented scaffolding. `oligopoly` appears **zero times** in 1,637 lines of notes; in the exercises spec it is `m12.oli … 🔶 … 0 legacy items → 4 Ship-1 items`, i.e. a badged 4-item off-syllabus skill. Architecture promotes it to a top-level unit, peer to Monopoly. `natural-monopoly` is likewise a subsection of Module 9 promoted to a unit.

**Decision required:** one unit list, written once, imported by the other four specs. My recommendation is curriculum's 6 (it maps cleanly onto the exam's shape and onto the 392 items), with module numbers shown as chips inside each unit — which satisfies visual's legitimate point that "Module 7 · Short-Run Costs" is what the syllabus says.

### 1.2 Four skill counts, and *two incompatible ID namespaces*

Counts first: **63** (visual), **76** (curriculum), **90** (exercises), **98** (architecture).

That's survivable. This is not — the curriculum and the exercises spec use **entirely disjoint identifier grammars for the same skills**, with zero overlap on any new ID:

```
curriculum:  cost.averages  cost.pull-effect  elas.formula  elas.total-revenue-
             mono.three-step  mono.draw-mr  mono.barriers  pc.graddy  pc.shutdown-rule
             pc.firm-vs-market-  mc.definition  mc.long-run-and-        (76 total)

exercises:   m7.avg  m7.pull2  m5.calc  m5.tr2  m9.step  m9.mrdraw  m9.bar
             m8.grad  m8.shut  m8.diag  m10.def  m10.cmp                (90 total)
```

Architecture picks a side and explicitly rejects the other: *"D4 · Mastery unit — The **skill** (98 of them: 63 legacy topic ids + 35 new) … Legacy `TOPICS` map already tags all 392 items to 63 ids; **keep the convention**."* Curriculum abandons that convention wholesale.

Both specs then define a **complete, mutually exclusive migration of the same 392 rows**: curriculum §8.2 "Legacy topic → skill migration map … All **63** legacy topic ids, all **392** items, accounted for", and exercises §6 "mutually exclusive buckets partitioning all 392 rows to 366 items". Two full migrations, two target namespaces, no crosswalk anywhere in 605 KB of specification. Architecture's build phase P1 — *"the migration retag of all 392 items"* — cannot be started, because nobody can say which namespace it retags into.

And the widgets spec invents a **third** grammar. §1.12 declares `skills:['m6.cs','m6.ps','m6.soc','m6.cf','m6.dwl',…]` (two-level), but the catalogue body uses three-level ranges throughout: `m6.cs.1-5`, `m6.dwl.1-4`, `m3.det.1-11`, `m4.adj.1-6`, `m7.form.1-7`, `m2.wk.1`, `m5.dist.2`. 86 distinct three-level tokens. Neither `skills.json` (architecture) nor the exercises taxonomy has a field these can bind to. The widgets spec is internally inconsistent on this too.

### 1.3 Routing: two disjoint URL schemes

Extracted from the files, the overlap between architecture and visual is **`#/`, `#/challenge`, `#/search` — and nothing else**:

| Concept | architecture | visual |
|---|---|---|
| unit | `#/unit/costs` | `#/unit/m6` ← violates architecture's own "unit slugs are stable and **never numeric**" |
| lesson | `#/unit/costs/lesson/mc-shape` | `#/lesson/m6.cs` |
| exercise | `#/unit/costs/practice/m7.mc` | `#/exercise/m6.cs` |
| unit test | `#/unit/costs/test` | `#/test/m6` |
| dashboard | `#/dashboard` | `#/progress` |
| reference | `#/reference/formulas` | `#/ref/*` |
| errata | `#/corrections` | curriculum calls it **`/errata`** (a third name) |

Visual's mobile tab bar ships a **Practice** tab pointing at **`#/practice`** — a route that exists in no other spec and has no view, no selection rule, and no item source. It is one of only four things on the phone nav bar. Architecture's route table has no `#/practice`, and its `views/` directory has no module for it.

Conversely, architecture defines views with no screen design at all: `#/skill/m7.mc`, `#/item/m7.mc.n04`, `#/open-items`, `#/settings`, `#/review`. Visual specifies zero of these five.

### 1.4 Two different mastery engines

Curriculum §11 is a **4-state gate machine**; architecture §3 is a **5-state continuous point engine**. Visual's mastery dot (§3.2) implements architecture's five.

- **States.** Curriculum: `Not started · Familiar · Proficient · Mastered`. Architecture: `0 Not started · 1 **Attempted** · 2 Familiar · 3 Proficient · 4 Mastered`. Curriculum has no Attempted; visual's dot has an Attempted arc at 90° with its own token `--m-attempted #7266ae`.
- **Reaching Proficient.** Curriculum: *"Complete the skill's exercise at its **streak goal** … **in one sitting**."* Architecture: `p ≥ 65` **and** `u2 ≥ 2` **and** `cor ≥ 3`, derived from a weighted point sum with `hintFactor`, `retryFactor`, `freshness`, `contextBonus`.
- **Reaching Mastered.** Curriculum: *"Proficient, **plus** a correct answer on that skill in a *later* unit test or course challenge."* Architecture: `p ≥ 90` ∧ `u3 ≥ 1` ∧ `now − first ≥ 3 days` ∧ no miss in last 5. **Architecture never requires a unit test or challenge**; curriculum makes it the defining condition. These produce different results for the same answer history.
- **Anti-cram.** Architecture's D6 and gate 3 are load-bearing: *"Gate 3 is the most important rule in the engine. Mastery is not obtainable in one sitting."* Curriculum's Proficient is explicitly *"in one sitting."* They're describing different levels, but nobody says so, and curriculum's unit-Mastered rule (≥60% of skills Mastered) then inherits architecture's 3-day gate implicitly — meaning **no unit can reach Mastered until 3 days after the student starts it**, which curriculum never mentions.
- **Decay.** Curriculum: 21-day faded ring, *"Level is not automatically reduced by time."* Architecture: SM-2 with `ease ∈ [1.3, 2.6]`, interval capped at 60 days, plus a `rec.cap` field in `deriveState` that *does* clamp state. Who owns demotion is undefined.

### 1.5 Answer types: six vs. eight vs. ten vs. eleven, with four naming schemes

| Spec | Count | Names |
|---|---|---|
| visual §dashboard | **6** | `Multiple choice · Numeric · Click-on-graph · Dropdown · Multi-select · Drag` |
| architecture `types/` | **8** | `mcq · multiselect · numeric · dropdown · ordering · clickgraph · dragdrop · table` |
| exercises §3 | **10** + modifier | `choice · multi · numeric · cloze · hotspot · order · bin · shift · multipart · grid` + `followUp` |
| curriculum | **11th** | `spot-the-error` |

Every shared type is named differently (`mcq`/`choice`, `dropdown`/`cloze`, `clickgraph`/`hotspot`, `dragdrop`/`bin`, `table`/`grid`). Architecture's `registry.js` is *"type string → type module; the player's only coupling"* — it cannot be written, because the type strings are unresolved. Architecture is also **missing two types the exercises spec defines**: `shift` (§3.8 "draw the shift") and `multipart` (§3.9), the latter of which carries the carry-forward grading rule the exercises spec calls out as a headline feature.

`spot-the-error` is used ten times across curriculum — it is the drill for every Correction Card and one of the eight mandatory course-challenge items — and is **defined nowhere**. No data shape, no grading rule, no UI.

### 1.6 `correctIndex`: the exercises spec's headline invariant, contradicted verbatim

exercises §0: *"there is no `correctIndex` field anywhere. Correctness is a boolean on the option object, so the legacy bank's 84.9%-answer-is-B defect … has no field to live in."* Schema at line 928: `{ "id": "o1", "text": "emk", "correct": false, … }`.

architecture §642: *"The stored **`correctIndex`** is remapped through the permutation."*

Architecture's shuffle design is otherwise good (per-learner stable, `hash(itemId, profileSalt)`), and it works fine over boolean-tagged options — but as written it reads the field the exercises spec abolished. If architecture is implemented as specified, the defect I measured (84.9% B) survives in the data even though the render layer hides it, and every integrity test in `test-bank-integrity.mjs` is checking the wrong thing.

### 1.7 Content format: `emk` markup strings vs. token arrays

architecture D11: *"Rich text is a **token array**, never an HTML string … Removes the entire escaping surface."* §991: *"a content file can never inject markup."* `validate-content.mjs` checks *"every `renderRich` token kind is known."*

exercises §2.2 defines **`emk`**, an inline markup *string* language, and every schema field uses it: `"prompt": "emk string"`, `"stem": "emk string"`, `"text": "emk"`, `"feedback": "emk"`.

So lesson prose is token arrays and exercise prose is a bespoke markup string. That means: two renderers, two validators, two escaping stories, and architecture's stated security property is void for the ~1 MB of content that is the actual bank. Nobody specifies where the `emk` parser lives in the layering (`core/`? `exercise/`?) or what its grammar is beyond "economics-correct: `MC`/`ATC` upright, `P`/`Q` italic".

### 1.8 Unit test length: four answers

`12–15` (architecture `unittest.js` and route table) · `14–18` (exercises §7) · `12` (visual, "Unit 6 test · 12 questions") · **`16 / 16 / 16 / 18 / 22 / 30`** (curriculum §11.3, per unit). Curriculum's Unit 5 test is **30 items — double architecture's maximum** — and its pass bar varies by unit (80% / 85%), which no other spec knows about.

### 1.9 Course challenge unlock

curriculum: *"unlocked once **four of six units** reach Proficient"* (and unit-Proficient = *every* skill in the unit at Proficient — that's all 27 skills for Unit 5).
visual: *"`30 questions from all ten units.` **Unlocks at 40% course mastery.**"* and the locked-state string `Unlocks at 40% course mastery. You're at 26%.`

Different trigger, different denominator, different unit count in the same sentence.

### 1.10 The widgets spec is colour-blind to the visual spec

`design-widgets.md` contains **zero** occurrences of `dark`, `prefers-color-scheme`, or `data-theme`. It hardcodes exactly five hex values, and three of them are colours the visual spec explicitly retired:

- `#c0326b` and `#12796b` — visual: *"`--demand: #b02b60; /* was #c0326b — darkened 1 step to clear AA on white */`"*, same for supply.
- `#8a9aa6` — visual measured this at **2.42:1 and failing**: *"`--ink-faint` … raised from legacy #8a9aa6, which was 2.42:1 and failed."*
- `#33475a2e` — the DWL region fill, an 18%-alpha slate. On visual's dark `--paper: #0e161e` this is effectively invisible. W08's central affordance is *"CS (crimson wash), PS (teal wash), and **DWL (`#33475a2e`, the legacy DWL fill)** redraw continuously"* — in dark mode the student watches two of three regions.

Visual also mandates a rule the widgets spec breaks by construction: *"**A verdict never paints an SVG** … A curve color never appears in the exercise chrome."* Widgets §1.6 gives handles `role:'flag'` and `role:'demand'|'supply'` and paints grab pills in role colour; W07 paints an elasticity band *"crimson where |Ed|>1 … teal where |Ed|<1"* — using the two curve colours as a **classification verdict** inside the SVG.

### 1.11 Three unreconciled parameter sets for the same diagram

The notes' Standing Principle, quoted in both curriculum and exercises, is: *"**Never cross-contaminate numerical examples** between sources."* The specs then introduce competing canonical numbers and never resolve them:

| Diagram | widgets canonical | legacy bank / notes |
|---|---|---|
| Monopoly | `FIRM.mono`: D: P = 20 − 0.01Q, MC = $8 → **Q\* = 600, P\* = $14, ATC = $10** | visual quotes the live bank item: *"the monopoly graph question (**P\*=$22, ATC=$14, Q\*=6**)"* |
| PC firm | `FIRM.pc` cubic → **min ATC $10 at q = 12**, cases at P = $14 / $10 / $8 / $5.50 | notes Module 8: **q\* = 50, P\* = $5, TR = $250**, ATC $3 / $5 / $7 → profit $100 / breakeven / loss $100 |
| Mon. comp. | not parameterised | notes Diagram A: **Q = 300, ATC just above $18**; Diagram B: **Q = 400, P = $30** |

Curriculum's R4 guard exists only *inside a single course-challenge attempt* ("no Diagram A number in a Diagram B stem"). Nothing checks widget parameter sets against bank parameter sets. A student who learns monopoly on W14 at Q = 600/$14 and then meets the bank's Q\* = 6/$22 item has been handed exactly the cross-contamination the course warns about — and the notes' own PC worked cases (`q* = 50`, `P* = $5`) appear **0 times** in the exercises spec and **0 times** in the widgets spec.

---

## 2. Unbuildable or hand-wavy

### 2.1 The course-challenge selection algorithm is infeasible as written

curriculum §10, steps 4 and 5, verbatim:

> 4. **Weakness bias.** **40% of slots** are drawn from the learner's **five lowest-mastery skills** …
> 5. **Never two items from the same skill.**

40% of 30 = **12 items**, drawn from **5 skills**, with **no skill repeated** ⇒ maximum 5 items. The constraint set has no solution. Either the bias is ≤5 slots (17%), or the pool is the *N* lowest skills where N ≥ 12, or rule 5 is relaxed for the bias slots.

The rest of the constraint set has **zero slack** even after that's fixed. Answer-type floors sum to `8 + 6 + 3 + 3 = 20`, and MCQ is capped at 10 ⇒ non-MCQ ≥ 20. The floors are therefore *exactly* saturating: every attempt must hit each floor precisely at its minimum. Stack on: 6 unit strata with fixed counts, ≥8 tier-3, ≥1 tier-3 in each of Units 3/4/5, 8 mandatory content items, the R4 guard, and "not recently seen" — and you have a constraint-satisfaction problem with no specified solver, no relaxation order, and no fallback when a unit's pool can't supply (e.g. Unit 2 has 3 slots, one of which is pre-committed to the mandatory cross-elasticity item, and Unit 2 has only 7 skills). **Specify the relaxation priority or the generator will deadlock on real profiles.**

### 2.2 No widget ↔ exercise contract

The widgets spec ends most entries with an **Exercise** line — W01 `drag`, graded `gradeOn:'sign'`; W03 reports `{cards:[{id,bin,correct}], score, misfiles:{…}}`; W02 emits `detail.writtenChain`; W05 reports `{mode:'place', raw:{p:1.02}, target:1.00, band:'exact'}`. The exercises spec defines ten types with their own response shapes and pure `grade(item, response)`. **Neither references the other.** Nobody says whether a widget *is* an answer type, hosts one, or merely sits above one; whether `Widgets.define()`'s `build(ctx)` receives the player's `api`; or how architecture's rule that `exercise/` may import `diagrams/` but not `widgets/` (widgets aren't in the layering list at all) is satisfied. W08's *"the widget silently recording whether the student answered $12,000 (the triangle error) so the grader can route them to W06"* requires a widget→grader→router path that exists in no layering diagram.

Architecture's file tree has `js/diagrams/figures/*.js` (24 static figures). The widgets spec's tree has `js/widgets/w01…w18.js` plus `js/plot.js` and `js/econ.js` at a different level (`site/js/plot.js`, not `site/js/diagrams/`). Two incompatible directory layouts for the same drawings.

### 2.3 `Econ` numerics with unbounded error feeding printed dollar figures

Widgets §1.5 states the strongest guarantee in the whole set: *"**Every dollar figure a widget prints is `region.value`** — never a separately-coded formula."* But `region.value` comes from the shoelace formula over *"48 points"* when either bound is non-linear. For the cost-curve regions in W10–W13 (profit rectangles bounded by ATC), a 48-point polygonal approximation of a cubic-derived curve has an error that is never bounded, stated, or tested — and it is printed to the cent as the student's answer key. Similarly `qAtMinATC (Newton, 8 iters)` has no seed, no convergence test, and no divergence fallback; `ATC` left-clipping is *"bisection (12 iterations, ~0.02% error)"*, which is fine for pixels and not fine for a printed figure. **Decide: closed-form for anything printed, sampling only for anything drawn.**

### 2.4 The hand-rolled ES-module bundler is a self-inflicted wound

architecture §1.5 specifies a **custom JavaScript parser** accepting a hand-listed syntax subset (one import per line, all imports first, five accepted import forms, six accepted export forms), a `lint-modules.mjs` that enforces the subset on every commit, two extra lint rules ("no export may be reassigned after declaration", "no import cycles"), a topological sort, a `__req` runtime, and a `--minify` pass that is *"a conservative hand-rolled pass: strip `//` line comments not inside string/template/regex literals"* — i.e. a second hand-rolled JS tokenizer.

This exists to solve one problem: deep links inside a `file://` offline copy. The cost is a permanent constraint on how every one of ~90 source files may be written, plus two bespoke parsers to maintain, in a project whose stated virtue is "no build step, no dependencies." The spec even concedes the minifier is not worth it (*"a subtly wrong hand-rolled minifier is a far worse outcome"*) without drawing the same conclusion about the bundler. **Cheaper options not evaluated:** ship the multi-file site and a one-line `python3 -m http.server` note; or author the offline target as a single classic script from the start; or accept `esbuild` as the one devDependency.

### 2.5 Cache-busting is circular

`vercel.json` marks `/data/(.*)` `immutable, max-age=31536000`. Freshness comes from hash query params, and *"the hash comes from `bank/index.json`, and `bank/index.json` itself is fetched from `index.html`'s inlined manifest."* But `bank/index.json` lives under `/data/` and is therefore itself immutable-cached. Either it must be inlined into `index.html` outright (then it isn't "fetched"), or it must be served from a path the header rule doesn't match. As written, a content update to `index.json` is invisible to returning visitors for a year.

### 2.6 Smaller gaps that still require a decision

- **Badged skills vs. unit gates.** exercises: *"🔶 skills excluded"* from unit tests. curriculum: unit-Proficient = *"**Every** skill in the unit at Proficient or higher."* `m5.mid` (Unit 2), `m6.inc` (Unit 3), `m9.tax` (Unit 5), `m11.club` (Unit 6), `m12.oli` are 🔶. As written, unlocking the course challenge requires mastering material the specs label "beyond the submitted course material." Also `m9.tax` is badged beyond-course despite having **3 legacy items** — the legacy site tested it.
- **Widget state persistence.** Widgets: `plot.getState()/setState()` persisted under `econ.widget.<id>`. Architecture D9: *"`localStorage`, **6 namespaced keys**." A seventh, unbounded, per-widget key family isn't in the migration ladder or the quota story.
- **Streak goals live in two places.** `skills.json` has a per-skill `streakGoal`; curriculum defines it per *tier* (T1→4, T2→5, T3→5-with-2-non-MCQ). The "at least 2 non-MCQ" condition requires the player to inspect item types mid-streak, which no player spec mentions.
- **Item counts don't reconcile.** exercises Ship-1 = 549 = 366 legacy-derived + 183 new, from 392 rows with *"the audit's ~22 cuts drop to 2 (Q113, Q256)"* — 392 − 2 = 390, not 366. The 24-item delta is presumably multipart merges but is never stated.

---

## 3. Coverage holes against the notes

The notes are the stated source of truth. These are in the notes and absent from the specs that would actually produce content.

### 3.1 Course-authentic worked numbers that no spec uses

Verified by direct search across `design-exercises.md` (which defines items and generators) and `design-widgets.md` (which defines canonical parameter sets):

| Notes content | curriculum | exercises | widgets |
|---|---|---|---|
| **Module 8 problem set:** `edbg = TFC = $4,000`, `edcf = Loss = $1,000` | 2 | **0** | **0** |
| **Module 8 MC table:** profit-max at **Q = 14, MC = MR = $13** | 2 | **0** | **0** |
| **Module 8 profit/loss cases:** `q* = 50, P* = $5, TR = $250`, ATC $3/$5/$7 | 3 | **0** | **0** |
| **Module 11 free rider:** $100 × **100 million** households = **$10 billion** | 1 | **0** | **0** |
| **Module 7 QR table:** labor at **$75/unit**, anchors `VC=$375, TC=$1,300, MC=$45` | 2 | 2 | **0** |
| Fulton Fish Market / Graddy | 5 | 1 | 0 |
| Milk market (Module 8) | 2 | 1 | 0 |
| Alfred Marshall | 1 | 0 | 0 |

The Module 8 set is the worst: it is the **only** module where the notes preserve actual problem-set answers, including the two the notes flag as *"reported wrong but never identified."* The spec set converts none of it into items. The Module 7 QR table is the **only place in the entire course where a production function (labor → output) appears** — the bridge from marginal product to marginal cost that the pedagogy gaps invent `m7.prod` / `m7.dmr` / `m7.bridge` to teach. The course already supplied a dataset for it, with three verification anchors, and no spec uses it.

### 3.2 Qualitative content with skills but no items

exercises §1 allocates targets for `m9.bad` (0 legacy → **7** Ship-1), `m9.bar` (10 → 6), `m11.pub` (0 → **9**), `m11.cr` (0 → **7**), `m11.info` (4 → 6), `m8.grad` (4 → 4), `m10.cmp` (7 → 7). But the *content* those items must be built from appears zero times in the exercises spec: **Alcoa, bauxite, De Beers, railroads, Polaroid, Xerox, One Minute Economics, air travel, Silicon Valley, Phoenix housing, the invisible hand, market-clearing price, substitution effect**. These are ~30 net-new items with no source text, no distractor design, no generator, and no trap analysis — in a spec whose value is precisely that it does that work for the quantitative skills. This is the largest under-costed block in the plan.

### 3.3 Elasticity: the mandatory challenge item has the thinnest support in the course

Curriculum mandates *"A **cross-elasticity sign** item"* on **every** course-challenge attempt. Backing it: legacy `m5.other` = **4 items** ("Income and cross elasticity"), no widget (W07 covers price elasticity only — point, arc, TR), and notes coverage that is two short bullets with **no formula** for either income or cross elasticity. The notes' own content is: substitutes → same direction, complements → opposite; superior/normal/inferior. That is enough for one MCQ, not for a mandatory slot plus mastery. Either author the formula content (badged, since the course never gave it) or drop the mandate.

### 3.4 The correction registry doesn't match the notes' correction file

Curriculum R2 claims: *"**Every entry** in `reference/source-corrections.md` becomes a Correction Card … **Ten cards**, listed in §9 … each is drilled by at least one `spot-the-error` exercise item"* and collected on `/errata`.

`source-corrections.md` has exactly 10 entries. The §9 table also has 10. **They are not the same 10.**

- **Present in the notes, absent from the CC registry:** (a) *"A practice problem lists **AFC twice** where **ATC** was clearly intended"*; (b) *"the **MC formula alert** appears twice in the reading and is **truncated both times**."* Both survive in curriculum prose — line 813 carries them as sub-bullets (b) and (c) of a Module 7 lesson block — but they get **no CC id, no `/errata` row, and no `spot-the-error` drill**, which are the three things R2 promises every entry.
- **In the CC registry, absent from the notes:** **CC-7** (Clifford: "MC is U-shaped because of diminishing returns" → "specialization explains the falling portion") and **CC-8** (monopoly "maximizing its revenue"). CC-8 comes from the legacy HTML, not the notes. CC-7 comes from neither — it is an economically correct *editorial* correction, and it **contradicts the notes' own text in two places**: `formula-sheet.md` (*"MC = ΔTC/ΔQ | Falls then rises (law of diminishing marginal returns)"*) and Module 7 (*"**MC** — always goes down then up, because of the **law of diminishing marginal returns**"*). Filing an editorial improvement inside the registry of *preserved course errors* is exactly the "silently fixing away" the brief prohibits, in reverse: it launders new content as provenance. It belongs behind the `BEYOND THE COURSE` badge that R1 already defines.

Then architecture ignores the registry entirely: `corrections.json` holds **"X1–X20"**, routed at `#/corrections/x06`, and the exercises spec cites *"X14 and X15 in the merged corrections list."* **10 vs. 20**, with visual's rail badge hardcoded to `⚠ 10` and its home strip reading *"Ten errors were found."*

### 3.5 Graded exam conventions are demoted

`graphing-conventions.md` opens: *"These are formatting rules, and **they are graded**. Skipping them costs points even when the economics is right."* The notes mark them ⭐ non-negotiable: label both axes, name every curve, always attach the cause-and-effect flowchart ("gray area"), handwritten longhand, question restated in italics, **answers underlined**, colour-coded graphs.

Architecture parks these in `conventions.json` — *"McGlasson's graded formatting rules, **kept OUT of mastery**"* — and exercises makes them one of *"3 non-mastery checklists."* Curriculum R3 says they *"all get their own skills or article sections."* Three positions. The only assessment backing is legacy `m3.conv` (**4 items**). For content the notes call graded and the student loses real points on, a non-mastery checklist is the wrong instrument.

### 3.6 Module 1

Only `design-visual.md` acknowledges it (*"Module 1 appears in the list, greyed, non-clickable, with the meta `no notes — out of coverage`"*). Curriculum's 6 units and architecture's 15 have no slot for it, so visual's row cannot be rendered. Keep the honesty; give it a home.

---

## 4. What will actually break on a phone or a screen reader

Credit where due: **visual §6.4 is the best-engineered section in the set.** Counter-scaled labels via `--svg-scale` with a `[0.6, 1]` clamp, `data-vb-narrow` viewBox swap under 600px with `.lbl.minor` suppression, sticky 38vh graph, and — critically — §6.4(e), which makes the **nudge pad the primary precision path and therefore also the keyboard path and the screen-reader path** for click-on-graph, with the marker drawn 28px above the touch point. That is a genuinely correct solution to the hardest problem here. The failures below are elsewhere.

1. **Dark mode is unimplementable for every widget.** §1.10 above. 18 widgets, zero theme awareness, three retired hexes, and an 18%-alpha slate DWL fill on a `#0e161e` page. Either widgets adopt the token set or the theme toggle must be disabled on any page hosting one.

2. **`role="slider"` on a 2-D handle is not a valid pattern.** W06: *"Each vertex is `role="slider"` on `axis:'xy'` — ←/→ moves x, ↑/↓ moves y."* A `slider` has one `aria-valuenow`; there is no 2-D slider role. VoiceOver and NVDA will announce one dimension and silently drop the other. The widgets spec elsewhere shows it knows the fix — W06's own *"plain numeric table of the vertices is editable as an alternative"* — so promote the table to primary and give the vertex `role="application"` with an explicit `aria-valuetext`, or split into two paired sliders.

3. **Drag has no specified keyboard path in the exercises spec.** Visual solved click-on-graph; nobody solved drag. exercises §3.6 `order` and §3.7 `bin` contain exactly one sentence gesturing at it (*"on a phone they are the primary interaction and drag is the …"* accessibility afterthought). The widgets spec does better per-widget (W03's *"`1`–`6` files the focused card"*, a persistent "no-drag mode" toggle). **This matters because of the course challenge's answer-type floor: ≥8 hotspot + ≥3 drag/ordering = at least 11 of 30 items are pointer-dependent.** For a keyboard-only or switch user, more than a third of the capstone assessment currently has no defined input method.

4. **iOS input zoom.** §6.4(f) specifies `inputmode="decimal"` and a 56px-tall field but never the font size. Any `<input>` under **16px** triggers a forced zoom on focus in iOS Safari, which then leaves the viewport scrolled and the action bar off-screen. Visual's scale offers `--fs-sm 14px` and `--fs-xs 12.5px` as plausible choices. **Pin numeric-entry inputs to ≥16px explicitly.**

5. **`aria-live` during a continuous drag.** `plot.announce` is *"debounced 350 ms"* into `aria-live="polite"` with `aria-atomic="true"`. A 3-second drag emits ~8 announcements; VoiceOver queues rather than replaces, so the user hears stale values for seconds after releasing. Combine with `role="application"` on the interactive plots (which suppresses VoiceOver's quick-nav rotor) and the widgets become worse for a screen-reader user than the static SVG they replace. **Announce on `onCommit` (pointerup / keyup), not on `onInput`.**

6. **Vertical budget on a small phone.** On an iPhone SE (667px): status/URL chrome + `--topbar-h 60` + sticky graph `38vh ≈ 253` + `--actionbar-h 72` leaves roughly **250px** for prompt + four choices. Visual's own reasoning assumes an iPhone 13 at 812px (*"that leaves ~430px … enough for the prompt and two full choices"*). The 375×667 class is not covered, and the exercise prompt is specified at `--fs-lg 21px` display on mobile.

7. **`env(keyboard-inset-height)` fallback.** *"where supported, and via a `visualViewport` resize listener where not"* — one clause standing in for the single most fiddly thing in mobile web. It needs real pseudocode or it will ship broken.

8. **`/` as a global search shortcut** collides with typing into numeric-entry and with `emk` content; scope it to non-input focus.

9. **Private-browsing Safari** throws on `localStorage.setItem`. Architecture says "ephemeral fallback" in one cell of a table and its test helper has a `throw-on-write mode`, but there is no specified user-facing consequence. For an app whose entire premise is *"the legacy engine lost everything on reload,"* silently degrading back to that is the worst possible failure. **Specify the banner.**

---

## 5. Ruthless scope split

**Total as specified is 400–700 hours.** The exercises spec alone concedes *"276 option rewrites ≈ **41 hours**"* for one migration step. Add 18 widgets on a ~1,250-line bespoke plot engine, ~90 JS modules, 20 test files, two hand-rolled JS parsers, and 549 authored items with 5-rung hint ladders and 3–7-step solutions. This is a study tool for one student for one course. Cut it to roughly a fifth.

The test for MUST is narrow: **does Khan Academy stop feeling like Khan Academy without it?**

### MUST — this is the product (~15–20% of the spec set)

| # | Item | Why it's non-negotiable |
|---|---|---|
| M1 | **One canonical unit list, one skill namespace, one route table** — resolve §1.1/1.2/1.3 before any code. Recommend curriculum's 6 units, the legacy `m*.slug` namespace (architecture D4), architecture's route shapes, module numbers as UI chips | Four of the five specs are currently unimplementable together. This is a half-day of decisions that unblocks everything |
| M2 | **`localStorage` persistence + migration ladder** | The legacy engine's fatal flaw. Everything else is decoration without it |
| M3 | **course → unit → lesson → (article / exercise) navigation with per-skill mastery rings** | This *is* the Khan Academy shape |
| M4 | **Architecture's mastery engine as specified** (§3.3 point model, hard gates, 3-day anti-cram). Delete curriculum §11's competing machine | It's coherent, testable, and has a worked trace. Curriculum's version does not survive contact with it |
| M5 | **Fix the 84.9%-B defect** — boolean-tagged options + per-learner seeded shuffle. Pick the exercises spec's schema; delete architecture's `correctIndex` sentence | Measured, not theoretical: the current bank is answerable at ~85% by picking B. This is a correctness bug, not polish |
| M6 | **Four answer types: `choice`, `numeric`, `cloze`, `hotspot`** — with one agreed set of type strings | These four cover every assessment shape the course actually uses. `hotspot` is the one that makes it feel like a graph course rather than a quiz |
| M7 | **Hint ladder + worked solution on every item**, streak goal ("N in a row") | The single largest experiential gap vs. the legacy site |
| M8 | **Visual §6.4 in full** (a)–(f) | 65 of 392 items carry a graph and the labels currently render at 7.46px. Without this the phone experience is broken, not merely imperfect |
| M9 | **Correction Cards** — but as **12 cards**: the notes' 10, with the AFC-duplicate and truncated-MC-alert promoted to real cards, and CC-7/CC-8 moved behind the `BEYOND THE COURSE` badge. One id scheme (`X*` or `CC-*`), one route | This is the product's distinguishing feature and the brief's explicit requirement. Right now it silently drops two recorded errors and launders two new ones |
| M10 | **Unit tests + progress dashboard.** Pick one length (14–16) | Mastery with no summative check isn't mastery |
| M11 | **Author the Module 8 and Module 11 numbers** — `edbg/edcf $4,000/$1,000`, `Q = 14 / MC = MR = $13`, `q* = 50 / P* = $5 / ATC $3-$5-$7`, `$100 × 100M = $10B` — into the canonical parameter sets | The course's own worked numbers. Currently absent from every spec that produces content |

### SHOULD — do after M1–M11 ship and get used

- Course challenge — **with §2.1 fixed first** (weakness bias ≤5 slots, and a stated relaxation order).
- Spaced review (architecture's SM-2, 60-day cap, exam-mode override). Real value in a semester course; not what makes it Khan Academy.
- `multi`, `order`, `bin` answer types — **only** once drag has a specified keyboard path.
- **4 widgets, not 18.** The four that teach something a static figure cannot: **W08** surplus lab (the trapezoid/DWL ledger — the course's hardest idea), **W04** equilibrium sandbox (the ambiguity 2×2, which is memorisation without it), **W07** elasticity explorer (closes the largest notes↔site gap, and the TR-peak-at-|Ed|=1 coincidence is a genuine derivation), **W13** entry/exit (long-run zero profit as a process). Drop the other 14 to LATER. Reuse the visual spec's tokens; no separate colour vocabulary.
- **5 generators, not 17**: `gen-midpoint`, `gen-surplus`, `gen-dwl-ceiling`, `gen-costtable`, `gen-profitrect`. These cover the skills where item scarcity is measurable (29 of 63 topics have <6 items).
- Offline single-file build — **via `esbuild` as one devDependency, or by hand-authoring the offline target.** Not via the custom parser in §2.4.
- The ~30 qualitative Module 8/9 items (Graddy, barriers, the innovation debate). Cheap per item, but they need source text written first.

### LATER — genuinely optional

- Widgets W01–W03, W05, W06, W09–W12, W14–W18 and the full `plot.js` API (`brace`, `tween`, `replay`, `snapshot`, `layout:'pair'`).
- **The hand-rolled ES-module bundler, `lint-modules.mjs`, and the hand-rolled minifier.** §2.4.
- **Dark theme.** It is ~200 lines of tokens the widgets spec cannot currently satisfy. Ship light-only and drop the toggle rather than shipping a broken one.
- `oligopoly`, `production`, `area-geometry`, `graph-reading`, `natural-monopoly` as top-level units. `m12.oli` is 4 badged items from zero course sources; it is not a unit.
- Ship-2's 864 items; the 90th–98th skills; `m11.club`.
- Search index, export/import, print stylesheet, `#/settings`, `#/item/*`, `#/open-items` as a routed view (make it a section of the errata page).
- Service worker — architecture already defers this (D15) and is right to.

### One sequencing note

Curriculum's build order puts widgets last (**P6**, *"Highest cost per unit of learning; the site is already complete and useful without them"*) — that judgment is correct and should be preserved. But its **P1** (*"the migration retag of all 392 items"*) cannot start until M1 resolves which of the two competing namespaces the retag targets. **Resolving §1.1–§1.3 is the true P0, and it is a decision, not an implementation.**