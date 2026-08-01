# Exercise System Design

Specification for the exercise layer of the rebuilt Principles of Microeconomics site
(`/Users/Suro/Economics`). Dependency-free static site: vanilla JS, hand-authored SVG, no
framework, no npm chart library, phone-first.

Companion documents: `docs/recon-bank-audit.md` (the 392-item audit),
`docs/recon-pedagogy-gaps.md` (traps T1–T22, new skill IDs),
`docs/recon-content-inventory.md` (concept IDs, reproducible parameter sets §3, corrections X1–X20).

---

## Contents

| § | Section |
|---|---|
| 0 | [Invariants — the four defects this system must make structurally impossible](#0-invariants) |
| 1 | [Skill taxonomy and addressing](#1-skill-taxonomy-and-addressing) |
| 2 | [The question schema](#2-the-question-schema) |
| 3 | [Answer types](#3-answer-types) |
| 4 | [Parameterized generators](#4-parameterized-generators) |
| 5 | [The misconception-targeted set (T1–T22)](#5-the-misconception-targeted-set) |
| 6 | [Migration plan for the 392 legacy questions](#6-migration-plan-for-the-392-legacy-questions) |
| 7 | [Target counts](#7-target-counts) |

---

## 0. Invariants

Four things go wrong in the legacy engine. Each is fixed here by making the bad state
*unrepresentable in the schema*, not by asking authors to be careful.

**I1 — There is no such thing as "the correct index."**
The legacy row is `[mod, topic, prompt, [4 options], correctIndex, explanation]` and the renderer
emits options in array order. Result: **B is correct in 333 of 392 items (84.9%)**, and D is correct
exactly once. Answering B blindly beats the engine's own 60% weakness threshold on every topic, so
the adaptive layer silently no-ops. In the new schema correctness is a **boolean on the option
object** and options are shuffled at render with a seed derived from `(itemId, attemptOrdinal)`.
There is no positional field to bias. A lint rule additionally rejects any item file where one
option id is correct in more than 35% of that file's items.

**I2 — Option length parity is a blocking lint, not a style note.**
Correct options in the legacy bank average 36.8 characters; distractors average 19.1 — a **1.93×**
tell. "Pick the longest, else B" scores **92.1%**. Rule: within a single item,
`max(len(option)) / min(len(option)) ≤ 1.6`, and if the correct option carries a reason clause
("…, because it lowers per-unit cost") then every distractor must carry one too. This is also better
pedagogy: a distractor that states *why* it is tempting is the raw material for the hint ladder and
for the targeted-feedback map.

**I3 — Every item states its provenance and its worked example.**
Module 7 alone carries **four mutually incompatible parameter sets** (Clifford FC = $10; pizza shop
FC = $20; barbershop FC = $160/day; Pizza Shack TFC = $1,600), and the notes' standing principle is
"never cross-contaminate numerical examples." Every item therefore carries `example` (rendered as a
mono chip above the prompt: `CLIFFORD'S FIRM · FC = $10`) and `provenance.level` from
{`source`, `derived`, `construction`, `correction`, `extension`}. The ten legacy quiz SVGs are all
**invented** (`construction`) and must never render without that badge.

**I4 — Source errors are content, not bugs.**
The 20 corrections X1–X20 are attached to the skill they belong to and, where possible, the source's
wrong figure is used *as a distractor* with feedback that names the source. The legacy bank already
does this well five times — Q147 offers `$5,000` as an option because the DWL screencast says
"$5,000" — and that pattern is mandatory going forward, not optional.

---

## 1. Skill taxonomy and addressing

### 1.1 The addressing scheme

```
skill id      m<module>.<slug>            e.g. m6.dwl, m9.step, m11.pub
concept id    m<module>.<slug>.<n>        e.g. m7.shape.3   (from recon-content-inventory §1)
item id       <skill>.<type><nn>          e.g. m6.dwl.n03, m9.step.h01, m7.mc.g01
generator id  gen.<slug>                  e.g. gen.ceiling
figure id     fig.<family>.<variant>      e.g. fig.hats.ceiling, fig.mono.profit
trap id       T1 … T22                    (recon-pedagogy-gaps §4)
correction id X1 … X20                    (recon-content-inventory §4.1)
```

Item-type letters in the item id: `c` choice · `m` multi · `n` numeric · `z` cloze · `h` hotspot ·
`o` order · `b` bin · `s` shift · `p` multipart · `g` grid. This makes the item mix auditable with
`ls`: a skill whose items are all `c##` is a skill that hasn't been re-authored yet.

### 1.2 What counts as a skill

A skill is a **mastery unit**. The bar: it must be possible to write ≥ 6 genuinely distinct items
for it, and a student must be able to be right about a neighbouring skill while wrong about this one.
The pedagogy report proposes 35 new IDs; several are concepts inside an existing mastery unit rather
than separate units, and thin skills poison mastery signal (the legacy `m2.dq`, `m4.both`, `m6.ps`,
`m10.cap` at 3 items each are the existing proof). The following are **merged**, keeping the concept
and dropping the separate mastery unit:

| Proposed | Merged into | Why |
|---|---|---|
| `m4.both2` | `m4.both` | All four cases *are* the skill; the legacy 3 items only covered one case |
| `m5.tr2` | `m5.rev` | Reverse inference is the exam form of the TR test, not a second skill |
| `m5.sign` | `m5.other` | Sign convention is inseparable from cross/income classification |
| `m5.map` | `m5.cls` | A framing paragraph, delivered in the lesson, tested once inside `m5.cls` |
| `m6.dwl2` | `m6.dwl` | "Walk the missing units" is the derivation of the skill, not an adjacent one |
| `m7.dmr` | `m7.prod` | Diminishing returns is the law that the product curves exhibit |
| `m7.pull2` | `m7.shape` | The pull effect *is* why the curves have those shapes |
| `m8.mktsupply` | `m8.supply` | Horizontal summation is step 2 of the same derivation |
| `m9.mrdraw` | `m9.mr` | The half-way rule is how you draw what `m9.mr` asserts |
| `m11.prop` | `m11.cr` | Missing property rights is the mechanism behind the commons result |

Net: **90 mastery-bearing skills** plus 3 non-mastery checklists.

### 1.3 The skill table

`Tier`: ⬛ core (the course breaks without it) · ◧ support · ◇ recall/meta/badged-extension.
`Gen` names the generator that backs the skill (§4). `Legacy` is the legacy `TOPICS` count.
`S1`/`S2` are Ship-1 and Ship-2 item targets (§7).

| Skill | Name | Tier | Gen | Legacy | S1 | S2 |
|---|---|---|---|---|---|---|
| **Unit 0 — Reading graphs (new)** | | | | | | |
| `m0.read` | Reading a curve two ways: horizontal and vertical | ⬛ | — | 0 | 7 | 11 |
| `m0.area` | Triangle, rectangle, trapezoid — areas off a graph | ⬛ | G1 | 0 | 7 | 11 |
| **Unit 2 — Demand** | | | | | | |
| `m2.dq` | Demand vs. quantity demanded | ⬛ | — | 3 | 7 | 11 |
| `m2.eff` | Substitution and income effects | ◧ | — | 5 | 5 | 8 |
| `m2.sm` | Shift vs. movement | ⬛ | G12 | 4 | 7 | 11 |
| `m2.det` | Determinants of demand | ⬛ | G12 | 13 | 7 | 11 |
| `m2.two` | Two-market tracing | ◧ | G12 | 5 | 5 | 8 |
| `m2.read` | Reading movement vs. shift | ◧ | — | 4 | 5 | 8 |
| `m2.read2` | Vertical read: willingness to pay at a quantity | ◧ | — | 0 | 5 | 8 |
| **Unit 3 — Supply** | | | | | | |
| `m3.sq` | Supply vs. quantity supplied | ◧ | — | 5 | 5 | 8 |
| `m3.chain` | The TR/TC → profit → incentive chain | ⬛ | — | 4 | 7 | 11 |
| `m3.det` | Determinants of supply (McGlasson's six, in order) | ⬛ | G12 | 14 | 7 | 11 |
| `m3.dir` | Reading shift direction (right = increase) | ⬛ | G12 | 3 | 7 | 11 |
| `m3.conv` | Graphing conventions | ◇ | — | 4 | 4 | 6 |
| **Unit 4 — Equilibrium** | | | | | | |
| `m4.def` | Defining equilibrium; never "demand = supply" | ⬛ | — | 6 | 7 | 11 |
| `m4.dis` | Surplus and shortage | ⬛ | G12 | 7 | 7 | 11 |
| `m4.adj` | How markets self-correct | ◧ | — | 7 | 5 | 8 |
| `m4.four` | The four-step process | ⬛ | G12 | 7 | 7 | 11 |
| `m4.both` | All four simultaneous-shift cases | ⬛ | G13 | 3 | 7 | 11 |
| `m4.read` | Reading a shift on the graph | ◧ | G12 | 6 | 5 | 8 |
| **Unit 5 — Elasticity** | | | | | | |
| `m5.cls` | Classifying elasticity | ⬛ | G5 | 9 | 7 | 11 |
| `m5.calc` | Calculating Ed (simple % change) | ⬛ | G5 | 7 | 7 | 11 |
| `m5.det` | The four determinants | ⬛ | — | 10 | 7 | 11 |
| `m5.rev` | Total-revenue test, both directions | ⬛ | G6 | 6 | 7 | 11 |
| `m5.other` | Income and cross elasticity, with signs | ◧ | G7 | 4 | 6 | 9 |
| `m5.read` | Reading elasticity from a graph | ◧ | — | 5 | 5 | 8 |
| `m5.ext` | Perfectly elastic and perfectly inelastic | ⬛ | — | 0 | 7 | 11 |
| `m5.along` | Elasticity varies along a linear demand curve | ⬛ | G6 | 0 | 7 | 11 |
| `m5.mid` | Midpoint formula 🔶 | ◇ | G5 | 0 | 4 | 6 |
| **Unit 6 — Surplus, DWL, efficiency** | | | | | | |
| `m6.cs` | Consumer surplus | ⬛ | G1 | 7 | 7 | 11 |
| `m6.ps` | Producer surplus | ⬛ | G1 | 3 | 6 | 10 |
| `m6.soc` | Social surplus and efficiency | ⬛ | G1 | 6 | 6 | 10 |
| `m6.cf` | Ceilings and floors | ⬛ | G2 | 7 | 7 | 11 |
| `m6.dwl` | Deadweight loss, computed two ways | ⬛ | G2 | 8 | 9 | 13 |
| `m6.read` | Reading surplus areas | ◧ | G1·G2 | 13 | 5 | 8 |
| `m6.trap` | CS is a trapezoid when trade stops early | ⬛ | G2 | 0 | 6 | 10 |
| `m6.eff2` | Allocative vs. productive efficiency | ⬛ | — | 0 | 7 | 11 |
| `m6.inc` | Tax incidence and relative elasticity 🔶 | ◇ | — | 0 | 4 | 6 |
| **Unit 7 — Short-run costs** | | | | | | |
| `m7.fv` | Fixed vs. variable costs | ◧ | — | 6 | 6 | 9 |
| `m7.avg` | AFC, AVC, ATC and the identity | ⬛ | G3 | 11 | 7 | 11 |
| `m7.mc` | Marginal cost | ⬛ | G3 | 4 | 7 | 11 |
| `m7.shape` | Curve shapes and the pull effect | ⬛ | — | 6 | 7 | 11 |
| `m7.box` | The box/area method | ⬛ | G4 | 3 | 6 | 10 |
| `m7.run` | Short run vs. long run | ◇ | — | 5 | 4 | 6 |
| `m7.read` | Reading the cost graph | ◧ | G4 | 8 | 5 | 8 |
| `m7.prod` | Total, marginal, average product; diminishing returns | ⬛ | G17 | 0 | 7 | 11 |
| `m7.bridge` | MC = W/MP, AVC = W/AP | ⬛ | G17 | 0 | 6 | 10 |
| `m7.lrac` | LRATC, economies of scale, minimum efficient scale | ◧ | — | 0 | 6 | 9 |
| `m7.warn` | Which firm are we in? (cross-contamination) | ◇ | G3 | 0 | 4 | 6 |
| **Unit 8 — Perfect competition** | | | | | | |
| `m8.char` | Characteristics; free entry | ◧ | — | 9 | 6 | 9 |
| `m8.rev` | P = MR = AR for a price taker | ⬛ | — | 5 | 6 | 10 |
| `m8.max` | MR = MC, the Golden Rule | ⬛ | — | 5 | 6 | 10 |
| `m8.plb` | Profit, loss, breakeven rectangle | ⬛ | G8 | 6 | 7 | 11 |
| `m8.shut` | The shutdown decision | ⬛ | G9 | 6 | 9 | 13 |
| `m8.lr` | Entry, exit, zero long-run profit | ⬛ | — | 5 | 6 | 10 |
| `m8.grad` | Graddy and the real world | ◇ | — | 4 | 4 | 6 |
| `m8.read` | Reading the firm graph | ◧ | G8·G9 | 15 | 5 | 8 |
| `m8.econ` | Economic vs. accounting profit, computed | ⬛ | G14 | 0 | 7 | 11 |
| `m8.supply` | Firm supply = MC above min AVC; market supply | ⬛ | — | 1 | 7 | 11 |
| `m8.sunk` | Why fixed cost cancels out of the decision | ⬛ | G9 | 0 | 6 | 10 |
| `m8.diag` | Market diagram vs. firm diagram | ⬛ | — | 0 | 6 | 10 |
| **Unit 9 — Monopoly** | | | | | | |
| `m9.def` | What a monopoly is | ◧ | — | 9 | 6 | 9 |
| `m9.mr` | Why MR < P; the half-way rule; MR < 0 past the midpoint | ⬛ | G11 | 6 | 8 | 12 |
| `m9.step` | The three-step method | ⬛ | G10 | 6 | 9 | 13 |
| `m9.bar` | Barriers to entry | ◧ | — | 10 | 6 | 9 |
| `m9.pd` | Price discrimination | ◧ | — | 5 | 6 | 9 |
| `m9.eff` | Efficiency and regulation | ⬛ | G10 | 3 | 7 | 11 |
| `m9.tax` | Taxing a monopoly 🔶 | ◇ | — | 3 | 4 | 6 |
| `m9.read` | Reading the monopoly graph | ◧ | G10 | 8 | 5 | 8 |
| `m9.bad` | Is monopoly bad? Equity, inefficiency, innovation | ⬛ | — | 0 | 7 | 11 |
| `m9.constraint` | What a price maker cannot do | ⬛ | G10 | 0 | 7 | 11 |
| `m9.dwl` | Monopoly DWL: transfer vs. destruction | ⬛ | G10 | 0 | 7 | 11 |
| `m9.reg` | Regulating a natural monopoly (capstone) | ⬛ | — | 0 | 7 | 11 |
| **Unit 10 — Monopolistic competition** | | | | | | |
| `m10.def` | Defining monopolistic competition | ◧ | — | 7 | 6 | 9 |
| `m10.dem` | The firm's demand curve | ◧ | — | 4 | 5 | 8 |
| `m10.sr` | Short run | ◧ | G10 | 4 | 5 | 8 |
| `m10.lr` | Long run, entry, tangency | ⬛ | G10 | 5 | 7 | 11 |
| `m10.cap` | Excess capacity | ⬛ | G10 | 3 | 7 | 11 |
| `m10.cmp` | Comparing the three structures | ⬛ | — | 7 | 7 | 11 |
| `m10.read` | Reading the long-run graph | ◧ | G10 | 6 | 5 | 8 |
| **Unit 11 — Market failure** | | | | | | |
| `m11.def` | Market failure and externalities | ◧ | — | 7 | 6 | 9 |
| `m11.neg` | Negative externalities | ⬛ | G15 | 7 | 7 | 11 |
| `m11.pos` | Positive externalities; the patent exception | ⬛ | G15 | 0 | 7 | 11 |
| `m11.rem` | Remedies: tax, subsidy, patent, regulation, tolls | ⬛ | G15 | 5 | 7 | 11 |
| `m11.pigou` | Drawing the corrective tax | ⬛ | G15 | 0 | 7 | 11 |
| `m11.info` | Asymmetric information, Akerlof, adverse selection | ◧ | — | 4 | 6 | 9 |
| `m11.pub` | Public goods and the free rider | ⬛ | G16 | 0 | 9 | 13 |
| `m11.cr` | Common resources; tragedy of the commons | ⬛ | G16 | 0 | 7 | 11 |
| `m11.club` | Club goods 🔶 | ◇ | G16 | 0 | 4 | 6 |
| **Unit 12 — Extensions** | | | | | | |
| `m12.oli` | Oligopoly 🔶 | ◇ | — | 0 | 4 | 6 |

🔶 = badged "beyond the submitted course material." These render with an amber `--flag` chip and are
**excluded from unit tests, the course challenge, and the mastery percentage** unless the student
opts in from the dashboard.

### 1.4 The three non-mastery checklists

These exist because the legacy bank contaminates topic accuracy with items that measure compliance,
not understanding — four McGlasson formatting items sit inside the adaptive engine and dilute every
`m3.conv` reading.

| Checklist | Content | Behaviour |
|---|---|---|
| `x.conv` | McGlasson's graded formatting rules: label both axes · label every curve by name (S₁, S₂, D₁, D₂) · always include the cause-and-effect flowchart ("a graph alone is a gray area") · handwritten longhand on paper · P\*/Q\* notation · tax and subsidy shifts are parallel | A tickable pre-submission checklist, plus 8 drill items that do **not** feed mastery |
| `x.corr` | One card per correction X1–X20, each in the fixed shape: *what the source said → why it's wrong → the correct version → what to write on an exam*. X5 (auto repairs on your only car) is explicitly marked **not an error — the control case** | Reviewable; each card links to the skill that owns it and to any item that uses the wrong figure as a distractor |
| `x.open` | O1–O20, with resolvable state | Each item can be marked resolved. O3, O16, O20 are genuinely closable |
---

## 2. The question schema

### 2.1 Storage

Items live in plain JSON, one file per unit, loaded lazily on first entry to the unit:

```
/content/skills.json          90 skills: id, name, unit, tier, prereqs, lessonRefs
/content/items/u02.json       { "v": 2, "items": [ … ] }
/content/items/u03.json
  …
/content/generators.js        17 pure functions, seeded PRNG, no DOM
/content/figures.js           figure registry: SVG string + data↔pixel transform + overlay ids
```

Nothing else. No build step, no bundler. Total payload budget: 90 KB gzipped per unit file, which at
~55 items/unit and ~1.4 KB/item is comfortable.

### 2.2 Inline markup (`emk`)

Content is never raw HTML. One ~90-line parser handles a strict subset and escapes everything else.

| Syntax | Renders as | Example |
|---|---|---|
| `**text**` | bold | `**right = increase**` |
| `_text_` | italic | `_along_ the curve` |
| `` `text` `` | mono | `` `S1 → S2` `` |
| `$…$` | math span | `$MR = MC$` |
| `[[n]]` | answer slot *n* (cloze only) | `quantity [[3]]` |
| `((tag\|text))` | glossary hover-chip | `((m6.dwl\|deadweight loss))` |
| `->` `=>` | → ⇒ | |
| `\*` `\_` `\$` `\[` | literal | |

Inside `$…$`:

| Token | Renders | Note |
|---|---|---|
| `MC ATC AVC AFC TC FC VC TR MR AR QD QS CS PS DWL LRATC MP AP` | upright mono-serif | Multi-letter cost/revenue abbreviations are **not** italic variables |
| `P Q L W a b c e` | italic serif | Single-letter variables |
| `P*` `Q*` `q*` | starred, with a proper superscript asterisk | |
| `D_1 S_2 E_2 P_1 Q_2` | subscripted | McGlasson's required notation |
| `Delta` `>=` `<=` `!=` `~=` `inf` `pct` | Δ ≥ ≤ ≠ ≈ ∞ % | |
| `frac(a,b)` | stacked fraction | `frac(Delta TC, Delta Q)` |
| `times` `div` | × ÷ | |

Examples as authored: `$MC = frac(Delta TC, Delta Q)$` · `$P >= AVC$` ·
`$CS = 1/2 times 4,000 times ($18 - $10) = $16,000$` · `$D_1 -> D_2$`.

### 2.3 The envelope

```jsonc
{
  "id": "m6.dwl.n03",
  "v": 2,                                  // schema version
  "skill": "m6.dwl",                       // primary; full mastery credit
  "alsoSkills": ["m6.cs", "m0.area"],      // secondary; half credit, cannot alone raise a level
  "unit": "u06",
  "difficulty": 3,                         // 1 warm-up · 2 core · 3 transfer · 4 challenge
  "type": "numeric",                       // §3
  "prompt": "emk string",
  "stem": "emk string",                    // optional shared preamble (scenario / table)
  "figure": {                              // optional
    "ref": "fig.hats.ceiling",
    "params": { "ceiling": 6 },            // if the figure is generated
    "overlays": []                         // ids revealed by hints/solution steps
  },
  "payload": { /* type-specific — §3 */ },
  "hints": [ /* 3–5, §2.4 */ ],
  "solution": { /* §2.5 */ },
  "misconceptions": [ /* §2.6 */ ],
  "provenance": {
    "level": "source",                     // source | derived | construction | correction | extension
    "cite": "McGlasson, Deadweight Loss screencast (Module 6)",
    "notesRef": "05-module-06-surplus-deadweight-loss.md",
    "corrections": ["X6"]                  // corrections surfaced by this item
  },
  "example": "hats",                       // cross-contamination chip; null if no worked example
  "traps": ["T9"],                         // pedagogy-report trap ids this item is built to expose
  "flags": ["uses-source-error-as-distractor"],
  "meta": {
    "legacy": ["Q147", "Q149"],            // legacy rows this item derives from / absorbs
    "estSeconds": 75,
    "calculator": false,
    "lastReviewed": "2026-07-27"
  }
}
```

**Field rules enforced by lint (all blocking):**

1. `difficulty >= 2` ⇒ `misconceptions.length >= 1`.
2. `difficulty >= 3` ⇒ `hints.length >= 4` and the last hint has `reveals: "method"`.
3. No hint may contain the literal answer string (`solution.answer.display`) or, for numeric items,
   the answer's digits as a standalone token.
4. `solution.steps.length` between 3 and 7.
5. `provenance.level === "construction"` ⇒ the item renders the 🧪 badge and the prompt may not use
   the phrase "the course" or name an instructor.
6. `example` must be one of the registered worked examples; Module 7 items may not be `null`.
7. Choice/multi items obey I1 and I2 (§0).
8. Every skill must have ≥ 1 item at each of difficulty 1, 2, 3.

### 2.4 The hint ladder contract

3–5 hints. Each reveals **strictly more** than the last; the last is essentially the method.

| # | `reveals` | What it may contain | What it may not |
|---|---|---|---|
| H1 | `orient` | What is actually being asked; which of two neighbouring ideas applies; the relevant picture | Any formula, any number from this problem |
| H2 | `rule` | The named formula or decision rule, stated generally | Substituted values |
| H3 | `setup` | The formula with **this problem's numbers substituted**, unevaluated | The evaluated result |
| H4 | `arith` | One or two intermediate results | The final combination |
| H5 | `method` | Everything except the last arithmetic step | The final number |

```jsonc
{ "t": "The region you want is not a triangle. Trade stops at 2,000 hats, which is before the demand curve reaches the price line, so the top of the region is cut off flat.",
  "reveals": "orient",
  "figure": "hl-trapezoid",       // optional overlay toggled on while this hint is open
  "cost": 1 }                     // mastery cost; see the mastery spec
```

Hints are **cumulative on screen** (H1 stays visible when H2 opens) — a student re-reading H1 while
working on H3 is the normal case. Opening any hint caps that attempt at *Familiar* for the skill;
it never zeroes the attempt, because a hinted correct answer is still evidence.

**Authoring heuristic that makes ladders fast to write:** H2 is the formula-sheet line, H3 is the
solution's step 1, H4 is the solution's step 2, H5 is the solution minus its last line. A ported item
whose legacy explanation already contains two routes — Q329's *"AFC = ATC − AVC = $12 − $9 = $3, so
FC = $3 × 6 = $18. Or TC − VC = $72 − $54 = $18"* — yields H3/H4 and `solution.checks` directly.

### 2.5 The solution contract

Not a one-liner. 3–7 labelled steps that a student could follow on a blank page.

```jsonc
"solution": {
  "steps": [
    { "label": "Find how many hats actually trade",
      "body": "At the $6 ceiling the short side of the market rules...",
      "math": "$QS = 500 times ($6 - $2) = 2,000$ hats",
      "figure": "hl-qs" },
    …
  ],
  "answer": { "display": "$8,000", "value": 8000, "unit": "USD" },
  "checks": [ "Cross-check by subtraction: $32,000 - $24,000 = $8,000." ],
  "watchOut": "The screencast calls the shortage \"$5,000.\" It is 4,000, and it is a quantity.",
  "seeAlso": ["m6.trap", "m6.soc"]
}
```

`checks` is where the **second route** goes, and it is required on every numeric item that has one.
Two independent routes to the same number is the single most convincing thing a solution can show,
and the legacy explanations already supply several.

`watchOut` renders in the amber `--flag` style and is where corrections and cross-contamination
warnings surface at the moment of maximum relevance.

### 2.6 The misconception map

```jsonc
"misconceptions": [
  { "when": { "eq": 12000 },
    "tag": "cs-triangle-not-trapezoid",
    "trap": "T19",
    "feedback": "You used $1/2 times base times height$, which is only right when trade reaches $Q*$. Here trade stops at 2,000, so the region's top is cut off flat — it is a trapezoid, and its area is $20,000, not $12,000.",
    "remediate": { "skill": "m6.trap", "lesson": "l6.4" } }
]
```

Matchers by answer type:

| Type | `when` shapes |
|---|---|
| numeric | `{"eq": n}` · `{"near": n, "tol": t}` · `{"expr": "2*ANS"}` · `{"unitIs": "USD"}` · `{"signFlipped": true}` |
| choice | `{"option": "c"}` |
| multi | `{"selected": ["a","c"]}` · `{"missing": ["d"]}` · `{"extra": ["b"]}` |
| cloze | `{"slot": 3, "is": "rises"}` |
| hotspot | `{"region": "rect-transfer"}` · `{"nearPoint": "price-off-MC"}` |
| order | `{"swapped": ["s2","s3"]}` · `{"firstIs": "s3"}` |
| bin | `{"item": "i7", "placedIn": "fixed"}` |
| shift | `{"curve": "D"}` · `{"direction": "left"}` · `{"curve": "S", "direction": "left"}` |
| grid | `{"row": 4, "col": "MC", "eq": 12.5}` |

`remediate` drives the "Review this first" card that appears with wrong-answer feedback and links to
the lesson section, exactly as Khan does. Matching is **first-match-wins, in array order**, so
specific matchers precede general ones.

### 2.7 Six complete examples

---

#### Example 1 — `numeric`, the flagship DWL item

Uses the course's own hats market, absorbs legacy Q147 and Q149, and surfaces correction X6.

```json
{
  "id": "m6.dwl.n03",
  "v": 2,
  "skill": "m6.dwl",
  "alsoSkills": ["m0.area", "m6.trap"],
  "unit": "u06",
  "difficulty": 3,
  "type": "numeric",
  "stem": "In the hats market the demand curve has a $P$-intercept of **$18** and the supply curve has a $P$-intercept of **$2**. They cross at $P* = $10$, $Q* = 4,000$ hats. The city imposes a **$6 price ceiling**.",
  "prompt": "Compute the deadweight loss **directly from the triangle** — that is, without first computing total surplus before and after.",
  "figure": { "ref": "fig.hats.ceiling", "overlays": ["hl-qs", "hl-wtp", "hl-dwl"] },
  "payload": {
    "value": 8000,
    "unit": "USD",
    "unitDisplay": "$",
    "unitPosition": "prefix",
    "tolerance": { "type": "abs", "amount": 0 },
    "requireUnit": false,
    "signMatters": false
  },
  "hints": [
    { "t": "Deadweight loss is the value of the trades the ceiling **prevents**. So the first thing to find is not a dollar amount at all — it is how many hats stop being made.",
      "reveals": "orient", "cost": 1 },
    { "t": "The short side of the market rules. At a price below equilibrium the sellers are the short side, so the quantity that actually trades is $QS$ at the ceiling price. The triangle then runs from that quantity out to $Q*$.",
      "reveals": "rule", "cost": 1 },
    { "t": "Both curves have a slope of 500 units per dollar, so $QS = 500 times ($6 - $2)$ and the demand curve at that quantity sits at $18 - frac(QS, 500)$. The triangle's base is $Q* - QS$ and its height is that demand value minus $6.",
      "reveals": "setup", "figure": "hl-qs", "cost": 2 },
    { "t": "$QS = 2,000$ hats. At $Q = 2,000$ a buyer is willing to pay $18 - frac(2000, 500) = $14$. So the base is $4,000 - 2,000 = 2,000$ hats and the height is $$14 - $6 = $8$.",
      "reveals": "arith", "figure": "hl-wtp", "cost": 2 },
    { "t": "You now have a triangle 2,000 hats wide and $8 tall. Take half of base times height.",
      "reveals": "method", "figure": "hl-dwl", "cost": 3 }
  ],
  "solution": {
    "steps": [
      { "label": "Find the quantity that actually trades",
        "body": "A ceiling below equilibrium creates a shortage, and the short side of the market determines how much changes hands. At $6 the sellers are the short side.",
        "math": "$QS = 500 times ($6 - $2) = 2,000$ hats",
        "figure": "hl-qs" },
      { "label": "Find what the last traded hat was worth to a buyer",
        "body": "Read the demand curve **in reverse**: at a quantity of 2,000, what is the most a buyer would pay?",
        "math": "$P = $18 - frac(2,000, 500) = $18 - $4 = $14$",
        "figure": "hl-wtp" },
      { "label": "Identify the trades that don't happen",
        "body": "Hats 2,001 through 4,000 are hats a buyer values at up to $14 and a seller would part with for as little as $6. Every one of them is a trade both sides wanted, blocked by the ceiling. The gap starts at $14 - $6 = $8 and shrinks to zero at $Q* = 4,000$.",
        "figure": "hl-dwl" },
      { "label": "Take the area of the triangle",
        "math": "$DWL = 1/2 times (4,000 - 2,000) times ($14 - $6) = 1/2 times 2,000 times $8 = $8,000$" }
    ],
    "answer": { "display": "$8,000", "value": 8000, "unit": "USD" },
    "checks": [
      "By subtraction: total surplus was $32,000 at equilibrium and is $24,000 under the ceiling ($20,000 CS + $4,000 PS), so $32,000 - $24,000 = $8,000. Two independent routes, same number.",
      "Ledger check: producers lost $12,000 and consumers gained $4,000. $4,000 was **transferred**; the other $8,000 was **destroyed**. That is what deadweight loss means."
    ],
    "watchOut": "The screencast states the shortage as \"$5,000.\" Two things are wrong with that: the figure is **4,000**, and a shortage is a **quantity of hats**, not a dollar amount. (Correction X6.)",
    "seeAlso": ["m6.trap", "m6.soc", "m9.dwl"]
  },
  "misconceptions": [
    { "when": { "eq": 16000 }, "tag": "dwl-uses-QD", "trap": null,
      "feedback": "You used $QD = 6,000$ as the right-hand edge. But 6,000 hats is what buyers *want* at $6 — it was never the efficient quantity. The triangle runs out to $Q* = 4,000$, the quantity a free market would have produced.",
      "remediate": { "skill": "m6.cf" } },
    { "when": { "eq": 4000 }, "tag": "dwl-is-cs-gain", "trap": "T8",
      "feedback": "$4,000 is how much consumer surplus *rose*. That is the part of the producers' loss that consumers actually received — a transfer. Deadweight loss is the part nobody received: $8,000.",
      "remediate": { "skill": "m6.soc" } },
    { "when": { "eq": 12000 }, "tag": "used-ps-loss", "trap": null,
      "feedback": "$12,000 is the producers' whole loss. $4,000 of it landed in consumers' pockets, so only $8,000 vanished.",
      "remediate": { "skill": "m6.soc" } },
    { "when": { "eq": 8 }, "tag": "height-only",
      "feedback": "$8 is the height of the triangle — the value gap on the very first hat that doesn't get made. You still need to multiply by the 2,000 hats and halve it." },
    { "when": { "unitIs": "hats" }, "tag": "unit-confusion", "trap": "T9",
      "feedback": "Deadweight loss is a value, so it is in dollars. The *shortage* is the one measured in hats — 4,000 of them. Keeping those two straight is exactly what the screencast got wrong when it said \"$5,000.\"" }
  ],
  "provenance": {
    "level": "source",
    "cite": "McGlasson, Consumer Surplus / Deadweight Loss screencasts (Module 6)",
    "notesRef": "05-module-06-surplus-deadweight-loss.md",
    "corrections": ["X6"]
  },
  "example": "hats",
  "traps": ["T8", "T9", "T19"],
  "flags": [],
  "meta": { "legacy": ["Q147", "Q149"], "estSeconds": 120, "calculator": false }
}
```

---

#### Example 2 — `hotspot` (point mode), the T1 killer

The legacy bank asks "what price does the monopolist charge?" as a 4-option MCQ, which a student can
answer by elimination. Making them physically point at the demand curve removes that escape.

```json
{
  "id": "m9.step.h01",
  "v": 2,
  "skill": "m9.step",
  "alsoSkills": ["m9.read"],
  "unit": "u09",
  "difficulty": 2,
  "type": "hotspot",
  "prompt": "On this monopolist's diagram, **click the point that gives the price it charges.**",
  "figure": { "ref": "fig.mono.profit" },
  "payload": {
    "mode": "point",
    "space": "data",
    "target": { "x": 6, "y": 22 },
    "tolerance": { "x": 0.6, "y": 1.6 },
    "snap": { "x": "gridline" },
    "reticle": true,
    "nearMisses": [
      { "id": "price-off-MC", "x": 6, "y": 10, "tol": { "x": 0.6, "y": 1.6 } },
      { "id": "price-off-ATC", "x": 6, "y": 14, "tol": { "x": 0.6, "y": 1.6 } },
      { "id": "price-off-MR", "x": 6, "y": 10, "tol": { "x": 0.6, "y": 1.0 } },
      { "id": "intercept", "x": 0, "y": 34, "tol": { "x": 1.0, "y": 2.0 } },
      { "id": "min-atc", "x": 7.8, "y": 13, "tol": { "x": 0.8, "y": 2.0 } }
    ],
    "showOutlinesAfter": true
  },
  "hints": [
    { "t": "Two separate questions are hiding here: *how much* should it make, and *what will buyers pay for that much*. You have already been given the first one on the diagram.", "reveals": "orient", "cost": 1 },
    { "t": "Step 1 of the three-step method: quantity comes from $MR = MC$. Step 2: price comes from the **demand curve** at that quantity. Cost curves never set a price — they only tell you what things cost.", "reveals": "rule", "cost": 1 },
    { "t": "$MR$ and $MC$ cross at $Q = 6$. Put your finger on $Q = 6$ on the horizontal axis and go straight up. Do not stop at the first curve you hit.", "reveals": "setup", "figure": "hl-q6", "cost": 2 },
    { "t": "Going up from $Q = 6$ you pass $MR$ and $MC$ at about $10, then $ATC$ at $14. Keep going to the topmost curve — the demand curve $D$ — and read the price off the vertical axis there.", "reveals": "method", "figure": "hl-updown", "cost": 3 }
  ],
  "solution": {
    "steps": [
      { "label": "Quantity first, from MR = MC", "body": "The two curves cross at $Q = 6$. That is the profit-maximizing output, and it is the *only* thing $MR = MC$ tells you.", "figure": "hl-q6" },
      { "label": "Go up to the demand curve, not to a cost curve", "body": "The demand curve is the only curve on the diagram that says anything about what buyers will pay. Everything else is a cost.", "figure": "hl-updown" },
      { "label": "Read the price", "math": "At $Q = 6$, $D$ sits at $**$22**$.", "figure": "hl-p22" },
      { "label": "Sanity-check against the structure", "body": "A monopolist must have $P > MR = MC$. Here $22 > $10 ✓. If you had read $10 you would be claiming the firm is a price taker." }
    ],
    "answer": { "display": "$Q = 6$, $P = $22$", "value": 22, "unit": "USD" },
    "checks": ["Profit check: $($22 - $14) times 6 = $48$, and the diagram's profit rectangle is 8 tall by 6 wide. Consistent."],
    "watchOut": "Never carry these numbers to another diagram. Each graph problem in this course uses its own parameters.",
    "seeAlso": ["m9.constraint", "m9.eff"]
  },
  "misconceptions": [
    { "when": { "nearPoint": "price-off-MC" }, "tag": "price-off-mc", "trap": "T1",
      "feedback": "$10 is where $MC$ is at $Q = 6$ — that is what the 6th unit **costs**, not what buyers pay. The notes call this the standard distractor and log it as a recurring problem-set error. Only the demand curve prices anything.",
      "remediate": { "skill": "m9.step", "lesson": "l9.3" } },
    { "when": { "nearPoint": "price-off-ATC" }, "tag": "price-off-atc", "trap": "T1",
      "feedback": "$14 is $ATC$ at $Q = 6$ — the firm's average cost per unit. It is the *bottom* edge of the profit rectangle, not the top. Price is read up to $D$.",
      "remediate": { "skill": "m9.step", "lesson": "l9.3" } },
    { "when": { "nearPoint": "intercept" }, "tag": "price-is-intercept",
      "feedback": "$34 is where the demand curve meets the price axis — the most anyone would pay for the very first unit. Charging that sells essentially nothing. Price is read at the quantity the firm actually produces." },
    { "when": { "nearPoint": "min-atc" }, "tag": "min-atc-as-qstar", "trap": "T2",
      "feedback": "You went to where $MC$ crosses $ATC$. That point answers a different question — *where is my cost per unit lowest* — and it happens at a larger quantity than $MR = MC$. Profit maximization is $MR = MC$, at $Q = 6$.",
      "remediate": { "skill": "m9.step", "lesson": "l9.3" } }
  ],
  "provenance": { "level": "construction", "cite": "Practice diagram built for this site; not a course figure.", "corrections": [] },
  "example": null,
  "traps": ["T1", "T2"],
  "flags": ["invented-diagram"],
  "meta": { "legacy": ["Q351"], "estSeconds": 45, "calculator": false }
}
```

---

#### Example 3 — `grid`, Clifford's FC = $10 table

The course's actual practice problem ("ABC LLC has a Fixed Cost of $10 and Variable Costs as seen in
the table") has **zero** legacy coverage. One grid replaces what would otherwise be eight MCQs.

```json
{
  "id": "m7.mc.g01",
  "v": 2,
  "skill": "m7.mc",
  "alsoSkills": ["m7.avg", "m7.form"],
  "unit": "u07",
  "difficulty": 2,
  "type": "grid",
  "prompt": "Complete the table. Leave a cell blank only where the value genuinely does not exist.",
  "payload": {
    "columns": [
      { "key": "Q",   "label": "$Q$",   "editable": false },
      { "key": "FC",  "label": "$FC$",  "editable": false, "prefix": "$" },
      { "key": "VC",  "label": "$VC$",  "editable": false, "prefix": "$" },
      { "key": "TC",  "label": "$TC$",  "editable": true,  "prefix": "$", "skill": "m7.avg" },
      { "key": "MC",  "label": "$MC$",  "editable": true,  "prefix": "$", "skill": "m7.mc" }
    ],
    "rows": [
      { "Q": 0, "FC": 10, "VC": 0,   "TC": 10,  "MC": { "blank": true, "reason": "no-previous-unit" } },
      { "Q": 1, "FC": 10, "VC": 10,  "TC": 20,  "MC": 10 },
      { "Q": 2, "FC": 10, "VC": 17,  "TC": 27,  "MC": 7 },
      { "Q": 3, "FC": 10, "VC": 25,  "TC": 35,  "MC": 8 },
      { "Q": 4, "FC": 10, "VC": 40,  "TC": 50,  "MC": 15 },
      { "Q": 5, "FC": 10, "VC": 60,  "TC": 70,  "MC": 20 },
      { "Q": 6, "FC": 10, "VC": 110, "TC": 120, "MC": 50 }
    ],
    "gradeMode": "per-cell",
    "masteryThreshold": 0.9,
    "cellTolerance": { "type": "abs", "amount": 0 },
    "blankPolicy": "wrong",
    "allowBlankWhere": [{ "row": 0, "col": "MC" }]
  },
  "hints": [
    { "t": "Two different operations are needed. One column is a **sum** across a row. The other is a **difference** between two rows.", "reveals": "orient", "cost": 1 },
    { "t": "$TC = FC + VC$, computed within a single row. $MC = frac(Delta TC, Delta Q)$, computed between **this** row and the one above it.", "reveals": "rule", "cost": 1 },
    { "t": "Row $Q = 2$: $TC = $10 + $17 = $27$. Then $MC$ at $Q = 2$ is $27 - 20 = ?$, since $Delta Q = 1$ on every row here.", "reveals": "setup", "cost": 2 },
    { "t": "Fill the whole $TC$ column first, then subtract each $TC$ from the one below it to get the $MC$ column. The $MC$ cell at $Q = 0$ stays blank — there is no previous unit to increase from. When you are done, $MC$ should fall from 10 to 7 and then climb: 8, 15, 20, 50.", "reveals": "method", "cost": 3 }
  ],
  "solution": {
    "steps": [
      { "label": "Total cost, row by row", "body": "Add the two cost types. There are only two kinds of cost, so total must be their sum.", "math": "$TC = FC + VC$: $10, $20, $27, $35, $50, $70, $120" },
      { "label": "At Q = 0, TC = FC", "body": "You still pay the $10 fixed cost when you produce nothing. That is what makes it fixed." },
      { "label": "Marginal cost is a difference between rows", "body": "Because $Delta Q = 1$ everywhere in this table, $MC$ is just the change in $TC$.", "math": "$20 - 10 = 10$ · $27 - 20 = 7$ · $35 - 27 = 8$ · $50 - 35 = 15$ · $70 - 50 = 20$ · $120 - 70 = 50$" },
      { "label": "There is no MC at Q = 0", "body": "Marginal cost is the cost of producing *one more* unit. At zero output there is no previous unit to compare against, so the cell is empty — not zero." },
      { "label": "Check the shape", "body": "$MC$ goes 10 → 7 → 8 → 15 → 20 → 50: down, then up. The fall is specialization; the rise is the law of diminishing marginal returns. That U-shape is not a coincidence of this table, it is what the theory predicts." }
    ],
    "answer": { "display": "TC: 10, 20, 27, 35, 50, 70, 120 · MC: —, 10, 7, 8, 15, 20, 50" },
    "checks": ["$MC$ can also be computed from $VC$ alone, since $FC$ is the same on every row: $17 - 10 = 7$ ✓. Same answers, and it shows why fixed cost never affects marginal cost."],
    "watchOut": "This is **Clifford's firm, FC = $10**. The pizza-shop example in the same module uses **FC = $20**, and the barbershop uses **$160/day**. Mixing their numbers produces answers that look almost right. (Notes: \"never cross-contaminate numerical examples.\")",
    "seeAlso": ["m7.avg", "m7.shape", "m7.warn"]
  },
  "misconceptions": [
    { "when": { "col": "MC", "expr": "TC/Q" }, "tag": "mc-is-atc",
      "feedback": "You divided total cost by quantity — that is **average** total cost. Marginal cost is the change in $TC$ from one row to the next.",
      "remediate": { "skill": "m7.mc" } },
    { "when": { "row": 0, "col": "MC", "eq": 0 }, "tag": "mc-zero-at-zero",
      "feedback": "Not zero — undefined. There is no \"one more unit\" to price when you have not made a first unit yet. Leave it blank." },
    { "when": { "col": "MC", "expr": "TC[row+1]-TC[row]" }, "tag": "mc-off-by-one",
      "feedback": "You looked at the row *below* instead of the row above. $MC$ at quantity $q$ is the extra cost of going from $q-1$ to $q$." },
    { "when": { "col": "TC", "expr": "VC" }, "tag": "forgot-fc",
      "feedback": "You copied variable cost. Total cost has to include the $10 of fixed cost, which is paid at every output level including zero." }
  ],
  "provenance": {
    "level": "source",
    "cite": "Jacob Clifford / ACDC Econ, cost definitions & calculations (Module 7). Identical to the course practice problem \"ABC LLC has a Fixed Cost of $10…\"",
    "notesRef": "06-module-07-short-run-costs.md",
    "corrections": ["X8"]
  },
  "example": "clifford-fc10",
  "traps": ["T22"],
  "flags": [],
  "meta": { "legacy": [], "estSeconds": 180, "calculator": false }
}
```

---

#### Example 4 — `cloze`, the four simultaneous-shift cases

The legacy bank has 3 items on `m4.both` and covers only the same-direction case. One cloze item,
generated across all four cases, replaces the memorized fact with a derivation.

```json
{
  "id": "m4.both.z02",
  "v": 2,
  "skill": "m4.both",
  "unit": "u04",
  "difficulty": 3,
  "type": "cloze",
  "stem": "A drought damages the coffee harvest. In the same month a widely reported study finds health benefits from drinking coffee.",
  "prompt": "Complete the analysis.",
  "payload": {
    "template": "The study is a **demand-side** determinant — [[1]] — so demand shifts [[2]]. The drought is a **supply-side** determinant — [[3]] — so supply shifts [[4]]. Putting both together, equilibrium price [[5]] and equilibrium quantity [[6]].",
    "slots": {
      "1": { "kind": "select", "options": ["tastes and preferences", "consumer income", "number of consumers", "expectations"], "answer": "tastes and preferences" },
      "2": { "kind": "select", "options": ["right", "left"], "answer": "right" },
      "3": { "kind": "select", "options": ["natural conditions", "technology", "subsidies", "number of producers"], "answer": "natural conditions" },
      "4": { "kind": "select", "options": ["right", "left"], "answer": "left" },
      "5": { "kind": "select", "options": ["rises", "falls", "is ambiguous"], "answer": "rises",
             "feedback": { "is ambiguous": "Check each variable separately. An increase in demand pushes price **up**; a decrease in supply also pushes price **up**. They agree, so price is determined." } },
      "6": { "kind": "select", "options": ["rises", "falls", "is ambiguous"], "answer": "is ambiguous",
             "feedback": { "rises": "An increase in demand raises quantity, but a decrease in supply lowers it. They pull in opposite directions, so the answer depends on which shift is larger — that is what ambiguous means.",
                           "falls": "Same problem in reverse: the demand increase pushes quantity up. The two effects fight, so quantity is not determined." } }
    },
    "gradeMode": "all-or-nothing",
    "perSlotFeedback": true,
    "shuffleOptions": true
  },
  "hints": [
    { "t": "Do not try to see the answer on the graph all at once. Handle price and quantity as two separate questions.", "reveals": "orient", "cost": 1 },
    { "t": "Two facts you already have: an **increase in demand** raises $P$ and raises $Q$. A **decrease in supply** raises $P$ and lowers $Q$. Line those up variable by variable.", "reveals": "rule", "cost": 1 },
    { "t": "Price: demand ↑ pushes it up, supply ↓ pushes it up. Quantity: demand ↑ pushes it up, supply ↓ pushes it down.", "reveals": "setup", "cost": 2 },
    { "t": "Where both shifts push a variable the same way, that variable is **determined**. Where they push against each other, it is **ambiguous** and depends on which shift is bigger. Apply that to the two lines above.", "reveals": "method", "cost": 3 }
  ],
  "solution": {
    "steps": [
      { "label": "Name the two determinants", "body": "A health study changes what people want — tastes and preferences, a demand determinant. A drought is a natural condition affecting production cost — a supply determinant. Neither is a coffee price change, so both are shifts, not movements." },
      { "label": "Shift each curve", "body": "Favourable news about coffee increases demand: $D_1 -> D_2$, to the **right**. A drought decreases supply: $S_1 -> S_2$, to the **left**." },
      { "label": "Take price on its own", "body": "Demand increase → price up. Supply decrease → price up. Both agree, so **price rises**, and it rises by more than either shift would have caused alone." },
      { "label": "Take quantity on its own", "body": "Demand increase → quantity up. Supply decrease → quantity down. They conflict, so **quantity is ambiguous** — it depends on which shift is larger. Draw the equal-shift case as one possibility and say so in the prose." },
      { "label": "The general pattern", "body": "Same-direction shifts pin down **quantity** and leave price ambiguous. Opposite-direction shifts pin down **price** and leave quantity ambiguous. Once you can derive that you never have to memorize the table." }
    ],
    "answer": { "display": "tastes and preferences · right · natural conditions · left · rises · is ambiguous" },
    "checks": ["Compare with the e-bike QR assignment: there both curves shifted **right** (technology and tastes), so quantity was definite and price was ambiguous — the mirror image of this case."],
    "seeAlso": ["m4.four", "m2.det", "m3.det"]
  },
  "misconceptions": [
    { "when": { "slot": 5, "is": "is ambiguous" }, "tag": "ambiguity-everywhere",
      "feedback": "You applied \"price is ambiguous\" from the same-direction case. That rule is not general. Recheck price on its own: both shifts push it the same way here." },
    { "when": { "slot": 6, "is": "rises" }, "tag": "quantity-determinate",
      "feedback": "The demand increase does push quantity up, but the supply decrease pushes it down. When the two effects oppose, the result depends on their relative size." },
    { "when": { "slot": 2, "is": "left" }, "tag": "good-news-left",
      "feedback": "Favourable news raises demand, and an increase in demand is always a shift to the **right** — more wanted at every price." }
  ],
  "provenance": { "level": "derived", "cite": "Derived from the Module 4 rule; the course states only the same-direction case (its screencast on simultaneous shifts was never submitted — open item O8).", "corrections": [] },
  "example": null,
  "traps": [],
  "flags": ["course-covered-one-case-only"],
  "meta": { "legacy": ["Q084"], "estSeconds": 100, "calculator": false }
}
```

---

#### Example 5 — `shift`, the draw-the-shift type (T12)

```json
{
  "id": "m3.det.s04",
  "v": 2,
  "skill": "m3.det",
  "alsoSkills": ["m3.dir", "m3.chain"],
  "unit": "u03",
  "difficulty": 2,
  "type": "shift",
  "stem": "The federal government grants a **per-unit subsidy** to solar panel manufacturers.",
  "prompt": "Show what happens in the market for solar panels.",
  "figure": { "ref": "fig.market.blank", "params": { "good": "solar panels" } },
  "payload": {
    "curve":       { "answer": "S", "options": ["D", "S", "movement"], "labels": { "D": "Demand", "S": "Supply", "movement": "Neither — this is a movement along a curve" } },
    "direction":   { "answer": "right", "options": ["right", "left"] },
    "determinant": { "answer": "subsidies", "options": ["price of resources / inputs", "number of producers", "technology", "taxes", "subsidies", "expectations about future prices"], "ordered": true },
    "outcome":     { "price": "falls", "quantity": "rises" },
    "requireDeterminant": true,
    "requireOutcome": true,
    "parallel": true,
    "chain": {
      "template": "subsidy granted -> per-unit cost [[1]] -> profit at every price [[2]] -> incentive to produce [[3]] -> supply [[4]]",
      "slots": {
        "1": { "kind": "select", "options": ["falls", "rises"], "answer": "falls" },
        "2": { "kind": "select", "options": ["falls", "rises"], "answer": "rises" },
        "3": { "kind": "select", "options": ["falls", "rises"], "answer": "rises" },
        "4": { "kind": "select", "options": ["increases", "decreases"], "answer": "increases" }
      }
    },
    "livePreview": true
  },
  "hints": [
    { "t": "First decide **whose behaviour changed**. Did buyers change their minds about solar panels, or did something change for the people making them?", "reveals": "orient", "cost": 1 },
    { "t": "Run McGlasson's chain: a cost change → $TC$ changes → profit ($TR - TC$) changes → the incentive to produce changes → supply changes. A subsidy lowers the per-unit cost.", "reveals": "rule", "cost": 1 },
    { "t": "Lower cost means higher profit at every price, so producers want to make more at every price. Now ask the direction question carefully: \"more at every price\" describes a move along which axis?", "reveals": "setup", "cost": 2 },
    { "t": "More at every price means further out on the **quantity** axis — a shift to the right. For a supply curve, rightward also happens to look downward on the page, which is why the course insists you judge direction by the horizontal axis and never by how high the curve looks. Label it $S_1 -> S_2$ and then read the new equilibrium.", "reveals": "method", "cost": 3 }
  ],
  "solution": {
    "steps": [
      { "label": "Identify the determinant", "body": "A subsidy is number 5 on McGlasson's list of six supply determinants. It is not a demand determinant, and it is not the good's own price, so it shifts supply rather than moving along it." },
      { "label": "Run the chain", "body": "Subsidy → per-unit cost falls → $TC$ falls → profit $= TR - TC$ rises at every price → incentive to produce rises → supply increases.", "math": "subsidy $->$ cost ↓ $->$ profit ↑ $->$ incentive ↑ $->$ supply ↑" },
      { "label": "Shift the curve", "body": "An increase in supply is a shift to the **right**: $S_1 -> S_2$. Because a subsidy changes the per-unit cost by the same amount at every quantity, the shift is **parallel** — same slope, different intercept. A tax is the mirror image, shifting left." },
      { "label": "Read the new equilibrium", "body": "The demand curve did not move. Sliding down it to meet the new supply curve gives $E_1 -> E_2$: price **falls** to $P_2$, quantity **rises** to $Q_2$." },
      { "label": "Label it the way it will be graded", "body": "Both axes labelled, both supply curves named $S_1$ and $S_2$, both equilibria named $E_1$ and $E_2$, and the written chain underneath. A graph with no explanation is what she calls a \"gray area.\"" }
    ],
    "answer": { "display": "Supply shifts right ($S_1 -> S_2$), parallel; price falls, quantity rises." },
    "checks": ["Mirror check: an oil **tax** in the same module shifts supply **left** by the same logic with the signs reversed. If your reasoning does not flip cleanly for a tax, something is off."],
    "seeAlso": ["m3.chain", "m3.dir", "m11.rem"]
  },
  "misconceptions": [
    { "when": { "curve": "D" }, "tag": "subsidy-shifts-demand",
      "feedback": "The subsidy is paid to manufacturers, so it changes their costs, not buyers' willingness to pay. Nothing about solar panels became more attractive to buyers." },
    { "when": { "curve": "S", "direction": "left" }, "tag": "direction-flip", "trap": "T12",
      "feedback": "A subsidy **lowers** cost, which raises profit and makes producers want to supply more. More at every price is rightward. If you were thinking \"the curve moves down, so it decreased\" — that is exactly the trap: judge direction by the horizontal axis, never by height." },
    { "when": { "curve": "movement" }, "tag": "movement-not-shift", "trap": "T11",
      "feedback": "A movement along the supply curve happens only when the good's **own price** changes. The price of solar panels has not changed yet — the subsidy changed a cost, which is a determinant, which shifts the whole curve." },
    { "when": { "determinant": "taxes" }, "tag": "tax-subsidy-swap",
      "feedback": "Taxes and subsidies are mirror images and both are on the list, but a subsidy is a payment *to* the producer. It lowers cost; a tax raises it." },
    { "when": { "outcome": { "price": "rises" } }, "tag": "outcome-price-up",
      "feedback": "Supply increased and demand did not move, so sellers are competing to sell more. Slide down the unchanged demand curve: price falls and quantity rises." }
  ],
  "provenance": { "level": "source", "cite": "McGlasson, the six determinants of supply (Module 3); wind-energy subsidy is her own worked example.", "notesRef": "02-module-03-supply.md", "corrections": [] },
  "example": null,
  "traps": ["T11", "T12"],
  "flags": [],
  "meta": { "legacy": ["Q040", "Q054"], "estSeconds": 110, "calculator": false }
}
```

---

#### Example 6 — `multipart` with carry-forward (T3)

```json
{
  "id": "m8.shut.p01",
  "v": 2,
  "skill": "m8.shut",
  "alsoSkills": ["m8.sunk", "m8.plb"],
  "unit": "u08",
  "difficulty": 3,
  "type": "multipart",
  "stem": "A perfectly competitive firm is producing at $q* = 50$. The market price is **$8**. At that output its average total cost is **$10** and its average variable cost is **$6**.",
  "prompt": "Work out what it should do.",
  "payload": {
    "reveal": "sequential",
    "gradeMode": "per-part",
    "parts": [
      { "id": "a", "skill": "m8.plb", "type": "numeric",
        "prompt": "If the firm **keeps operating**, how much does it lose?",
        "payload": { "value": 100, "unit": "USD", "unitDisplay": "$", "tolerance": { "type": "abs", "amount": 0 } } },
      { "id": "b", "skill": "m8.sunk", "type": "numeric", "dependsOn": "a", "carryForward": false,
        "prompt": "If instead it **shuts down** and produces nothing, how much does it lose?",
        "payload": { "value": 200, "unit": "USD", "unitDisplay": "$", "tolerance": { "type": "abs", "amount": 0 } } },
      { "id": "c", "skill": "m8.shut", "type": "choice", "dependsOn": ["a", "b"], "carryForward": true,
        "prompt": "So the firm should:",
        "payload": { "options": [
          { "id": "o1", "text": "Keep operating, because the loss from operating is smaller than the loss from shutting down", "correct": true },
          { "id": "o2", "text": "Shut down, because it is losing money and closing stops the losses", "correct": false, "feedback": "Closing does not stop the losses — the fixed cost is paid either way. It stops the *revenue*." },
          { "id": "o3", "text": "Raise its price to $10 so that price covers average total cost", "correct": false, "feedback": "A perfectly competitive firm is a price taker. Raise your price by a cent and you sell nothing, because buyers have identical alternatives." },
          { "id": "o4", "text": "Expand output until price equals average total cost is reached", "correct": false, "feedback": "Expanding past $MR = MC$ adds units that cost more than they earn, which makes the loss bigger, not smaller." }
        ] } }
    ]
  },
  "hints": [
    { "t": "Losing money is not by itself a reason to close. The real question is which of two bad outcomes is less bad, so you have to price **both** of them.", "reveals": "orient", "cost": 1 },
    { "t": "Operating loss is $(ATC - P) times q$. Shutdown loss is the entire fixed cost, because fixed costs are paid whether or not you produce. And $AFC = ATC - AVC$.", "reveals": "rule", "cost": 1 },
    { "t": "$AFC = $10 - $6 = $4$, so $FC = $4 times 50 = ?$. Operating loss is $($10 - $8) times 50 = ?$.", "reveals": "setup", "cost": 2 },
    { "t": "Operating loses $100. Shutting down loses $200. Compare them — and notice why: each unit sold brings in $8 and costs $6 of variable cost, so each one contributes $2 toward the fixed cost. Fifty units contribute $100 of the $200.", "reveals": "method", "cost": 3 }
  ],
  "solution": {
    "steps": [
      { "label": "Price the operating option", "body": "Revenue is $8 × 50 = $400. Total cost is $10 × 50 = $500.", "math": "loss $= ($10 - $8) times 50 = $100$" },
      { "label": "Find the fixed cost", "body": "$AFC = ATC - AVC = $10 - $6 = $4$ per unit, so $FC = $4 times 50 = $200$." },
      { "label": "Price the shutdown option", "body": "Produce nothing: no revenue, no variable cost, but the fixed cost is still owed.", "math": "loss $= FC = $200$" },
      { "label": "Compare", "body": "$100 < $200, so operating is the better of two bad options. Each unit sold contributes $8 - $6 = $2 toward the fixed cost, and 50 of them recover $100 of the $200." },
      { "label": "Why the rule uses AVC and not ATC", "body": "Write both losses out: operating loses $FC - (P - AVC) times q$; shutting down loses $FC$. $FC$ appears in both lines and cancels. What is left is $(P - AVC) times q > 0$, which is just $P > AVC$. The whole shutdown rule is that one cancellation.", "math": "operate is better $<=>$ $(P - AVC) times q > 0$ $<=>$ $P > AVC$" }
    ],
    "answer": { "display": "Operating loses $100; shutting down loses $200; keep operating." },
    "checks": ["Cross-check the rule directly: $P = $8 >= AVC = $6$, so the rule says operate — matching the arithmetic."],
    "watchOut": "At the boundary $P = AVC$ exactly, the two losses are equal and you are economically **indifferent**; the course's stated rule ($P >= AVC$ → operate) resolves the tie toward producing. The bank previously said \"produce\" in one item and \"indifferent\" in another with no reconciliation — both are right, and this is why.",
    "seeAlso": ["m8.supply", "m9.constraint"]
  },
  "misconceptions": [
    { "when": { "part": "b", "eq": 0 }, "tag": "shutdown-loss-zero", "trap": "T3",
      "feedback": "Shutting down does not cost nothing. The $200 of fixed cost — the lease, the equipment, the salaried manager — is owed whether the doors are open or not. That is exactly why it cannot be avoided by closing.",
      "remediate": { "skill": "m8.sunk" } },
    { "when": { "part": "b", "eq": 100 }, "tag": "shutdown-equals-operating",
      "feedback": "That is the operating loss again. Shutting down means zero revenue and zero variable cost, leaving the whole fixed cost of $200." },
    { "when": { "part": "a", "eq": 2 }, "tag": "per-unit-as-total",
      "feedback": "$2 is the loss **per unit** ($10 ATC minus $8 price). Multiply by the 50 units actually produced." },
    { "when": { "part": "a", "eq": 200 }, "tag": "used-avc-gap",
      "feedback": "You used $($10 - $6) times 50$, which is the fixed cost, not the loss. The loss compares price to **average total** cost." },
    { "when": { "part": "c", "option": "o2" }, "tag": "loss-means-close", "trap": "T3",
      "feedback": "Compare your own two numbers: operating loses $100, closing loses $200. Closing makes things worse by $100.",
      "remediate": { "skill": "m8.shut", "lesson": "l8.6" } }
  ],
  "provenance": { "level": "source", "cite": "McGlasson, \"Firm Decision to Operate at a Loss or Shutdown\" (Module 8). The instructor states these teaching numbers are arbitrary.", "notesRef": "07-module-08-perfect-competition.md", "corrections": [] },
  "example": "pc-shutdown-q50",
  "traps": ["T3"],
  "flags": ["instructor-says-numbers-arbitrary"],
  "meta": { "legacy": ["Q213", "Q214"], "estSeconds": 180, "calculator": false }
}
```
---

## 3. Answer types

Ten types. Every one is implementable with vanilla JS, native form controls, and inline SVG.

Cross-cutting rules:

- **Select, then Check.** No type grades on first touch. Mobile mis-taps are common and the Check
  button is also where "I'm sure" lives, which is what makes a wrong answer informative.
- **Shuffling** uses `mulberry32(hash(itemId + ":" + attemptOrdinal))`. Stable within an attempt
  (re-render after opening a hint keeps the layout), fresh across attempts.
- **Touch targets** ≥ 44 px; nothing depends on hover; nothing depends on drag alone.
- **Keyboard**: every type is completable without a pointer, and announces state via `aria-live`.
- **After grading**, the chosen answer is echoed, the correct answer is shown, and the solution is
  collapsed-but-present (never auto-hidden).

### 3.0 Type × skill fit

| Type | Carries these skills primarily |
|---|---|
| `choice` | definitions, discriminations, "which structure", causal direction |
| `multi` | characteristic lists, determinant lists, "everything true of X in long-run equilibrium" |
| `numeric` | every calculation: surplus, DWL, cost table, profit, elasticity, economic profit |
| `cloze` | simultaneous shifts, causal chains, classification sentences, graph readings |
| `hotspot` | every "read it off the diagram" skill; T1/T2/T16 discriminations |
| `order` | the four-step process, the three-step method, the supply chain, adjustment sequences |
| `bin` | fixed/variable, D-side/S-side, rival×excludable, remedy→externality type |
| `shift` | `m2.det`, `m2.two`, `m3.det`, `m3.dir`, `m4.four`, `m4.both`, `m11.pigou` |
| `multipart` | anything where the second question is the point and the first is scaffolding |
| `grid` | cost tables, revenue tables, product tables, market-structure comparison |

---

### 3.1 `choice` — single-select multiple choice

**Data**

```jsonc
"payload": {
  "options": [
    { "id": "o1", "text": "emk", "correct": false, "feedback": "emk", "pin": null },
    { "id": "o2", "text": "emk", "correct": true },
    { "id": "o3", "text": "emk", "correct": false, "feedback": "emk" },
    { "id": "o4", "text": "emk", "correct": false, "feedback": "emk" }
  ],
  "shuffle": true
}
```

- 3–5 options; 4 is the default. Exactly one `correct: true`.
- `pin: "last"` fixes an option's position; used only for genuinely-terminal options. Lint forbids
  the strings "All of the above", "None of the above", "Both A and B" outright — they are unusable
  once options shuffle, and they are guessing aids.
- Every distractor **should** carry `feedback`; lint warns at < 2 and blocks at 0 for
  `difficulty >= 2`.

**Grading.** Correct iff the selected option has `correct: true`. Wrong → show that option's
`feedback`, then any matching `misconceptions` entry, then the solution.

**UI.** Full-width rows, letter badge (A–D assigned *after* shuffling, so the badge is positional
chrome and nothing else), radio semantics via `role="radiogroup"`. Keyboard: ↑/↓ or 1–4 to move,
Space to select, Enter to Check. On grading, correct row goes teal, chosen-wrong goes crimson,
others dim to 45% opacity.

**Anti-tell lint (blocking).** `max(len)/min(len) ≤ 1.6` across option texts; ≤ 2 options may
begin with the same word (this is what kills Q303, where three distractors began with "Your");
the correct option may not be the unique longest more than 30% of the time within a unit file.

---

### 3.2 `multi` — choose all that apply

**Data**

```jsonc
"payload": {
  "options": [ { "id": "o1", "text": "emk", "correct": true, "feedback": "emk" }, … ],
  "gradeMode": "all-or-nothing",
  "showCount": false,
  "minSelect": 1
}
```

- 5–8 options, 2–4 correct.
- `showCount: true` renders "Select 3" — permitted only at `difficulty: 1`; at higher difficulties
  it is a guessing aid and lint blocks it.

**Grading.** Exact set match for mastery credit. Feedback is split into two lists — **missed**
(correct options not selected, each with its `feedback` explaining why it belongs) and **wrongly
included** (each with its `feedback`). A partial score renders as "3 of 4 correct choices, 1
incorrect" for information only; it never awards mastery.

**UI.** Checkbox rows, same geometry as `choice`. A running count chip ("2 selected") in the corner.
Keyboard: Space toggles, Enter checks.

**This type replaces every "which is NOT" stem.** The legacy bank has six (Q011, Q036, Q105, Q188,
Q231, Q266); negative stems are read wrong under time pressure and are almost always a multi-select
in disguise. T6's canonical form becomes: *"Select all four determinants of price elasticity of
demand"* with `availability of close complements` and `government regulations` as distractors — both
of which the notes explicitly name as not-on-the-list.

---

### 3.3 `numeric` — numeric entry with units and tolerance

**Data**

```jsonc
"payload": {
  "value": 8000,
  "unit": "USD",                    // USD | units | percent | ratio | dimensionless | <custom>
  "unitDisplay": "$",
  "unitPosition": "prefix",         // prefix | suffix
  "tolerance": { "type": "abs", "amount": 0 },   // abs | rel | sigfigs
  "requireUnit": false,
  "unitOptions": ["hats", "dollars"],            // renders a unit dropdown when requireUnit
  "signMatters": true,
  "allowShorthand": false,          // "8k"
  "altAnswers": [ { "value": -0.7, "accept": true, "feedback": "…" } ],
  "placeholder": "e.g. 1200"
}
```

**Parsing pipeline** (order matters; each step is a pure string transform):

1. Trim; collapse internal whitespace.
2. Strip a leading/trailing currency symbol and record it as `unitToken`.
3. Strip thousands separators: `,` and thin/regular spaces between digit groups.
4. `(1,200)` → `-1200`; leading `−` (U+2212) → `-`.
5. Trailing unit words (`hats`, `units`, `dollars`, `per unit`, `%`) → `unitToken`; strip.
6. Simple fractions: `3/4` → 0.75, `1/2` → 0.5.
7. `k`/`m` suffix only if `allowShorthand`.
8. `parseFloat`. If NaN → **"I couldn't read that as a number"**, the attempt is *not* consumed and
   nothing is marked wrong. Unparseable input is a UI failure, not a knowledge failure.

**Tolerance defaults by context** (authors override rarely):

| Context | Default |
|---|---|
| Money computed from exact integers (surplus, DWL, profit, TC) | `abs: 0` |
| Value read off a graph | `abs` = half the gridline spacing in data units |
| Elasticity | `abs: 0.01` |
| Anything the author marks "round to the nearest cent" | `abs: 0.005` |
| Percentages | `abs: 0.5` |

**Sign.** For own-price elasticity `signMatters: false`, and an `altAnswers` entry accepts the
positive magnitude with the note *"Correct magnitude. Own-price elasticity is always negative; the
course classifies on $|E_d|$, so either form is fine here."* For **cross and income elasticity
`signMatters: true`** — there the sign *is* the classification, and accepting the absolute value
would train exactly the error the pedagogy report identifies.

**Units.** `requireUnit: true` renders a second control (a two-item dropdown) beside the number. This
exists specifically for T9: at the $6 ceiling the shortage is `4000` + `hats`, and answering
`4000` + `dollars` fires the X6 correction feedback while still crediting the number. Grading:
number and unit are scored separately; mastery requires both; the feedback names which one failed.

**UI.** `<input inputmode="decimal" enterkeyhint="done">`, no spinner arrows, a fixed unit chip
rendered inside the field's leading or trailing edge. Enter submits. After grading, the field
becomes read-only with the parsed value echoed as *"you answered $12,000"* — showing the **parsed**
value, so a student who typed `12,000.` sees what the system read.

---

### 3.4 `cloze` — dropdown-in-sentence (and blank-in-sentence)

**Data**

```jsonc
"payload": {
  "template": "A congested freeway is [[1]] and [[2]], which makes it a [[3]].",
  "slots": {
    "1": { "kind": "select", "options": ["rival", "non-rival"], "answer": "rival" },
    "2": { "kind": "select", "options": ["excludable", "non-excludable"], "answer": "non-excludable" },
    "3": { "kind": "select", "options": ["private good", "public good", "common resource", "club good"],
           "answer": "common resource",
           "feedback": { "public good": "Public goods are non-rival — my consuming national defense doesn't reduce yours. A freeway plainly is rival: your car occupies space mine cannot." } },
    "4": { "kind": "numeric", "value": 2000, "unit": "hats", "tolerance": { "type": "abs", "amount": 0 } }
  },
  "gradeMode": "all-or-nothing",
  "perSlotFeedback": true,
  "shuffleOptions": true
}
```

- Slots may be `select` or `numeric`, freely mixed. 2–6 slots.
- Each slot has its **own** option set; sets are shuffled independently per attempt.
- Slot numbering in the template need not be contiguous or ordered.

**Grading.** All slots must be right for mastery. Every slot shows ✓/✗ inline. Slot-level
`feedback[value]` fires for a specific wrong choice; otherwise the item-level `misconceptions`
matcher `{"slot": n, "is": v}` applies.

**UI.** Native `<select>` rendered inline in the running sentence, each sized to its own longest
option via a hidden sizer span — this is essential, because an auto-sized select leaks the answer
length exactly the way the legacy MCQ length tell did. Selects wrap with the text; the sentence
never causes horizontal scroll. On mobile, native picker sheets. Each select carries
`aria-label="blank 2 of 4"`.

**Why this type earns its place.** Four of the highest-value gaps are literally sentence-completion
problems: the four simultaneous-shift cases, the causal chain, the rival/excludable classification,
and elasticity sign conventions. Flattening them into MCQ is what produced the near-duplicate
clusters in the legacy bank.

---

### 3.5 `hotspot` — click a region, or click a point, on a graph

Two modes over the same figure infrastructure.

**Figure contract.** Every figure in `/content/figures.js` publishes a transform so that items are
written in **economic coordinates**, never pixels:

```js
"fig.mono.profit": {
  svg: "<svg viewBox='0 0 420 300' …>",
  transform: { xZero: 58, yZero: 236, pxPerUnit: 24.3, pyPerDollar: 5.72 },
  toPx: (q, p) => [58 + q * 24.3, 236 - p * 5.72],
  toData: (x, y) => [(x - 58) / 24.3, (236 - y) / 5.72],
  overlays: ["hl-q6", "hl-updown", "hl-p22", "hl-profit-rect", "hl-dwl-tri"]
}
```

**Region mode**

```jsonc
"payload": {
  "mode": "region",
  "regions": [
    { "id": "rect-profit", "label": "the profit rectangle", "d": "M146,110 H204 V190 H146 Z", "correct": true },
    { "id": "tri-dwl", "label": "the deadweight-loss triangle", "d": "…", "correct": false,
      "feedback": "That triangle is value **destroyed** — trades worth more than they cost that never happen. The firm does not receive it." },
    { "id": "rect-cs", "label": "consumer surplus", "d": "…", "correct": false, "feedback": "…" }
  ],
  "showOutlinesAfter": true
}
```

Regions are SVG path strings in **pixel** space (they are drawn, so pixels are natural), but authors
generate them from data coordinates via `toPx`. Grading is point-in-polygon; overlapping regions are
tested in array order, so the more specific region is listed first.

**Point mode**

```jsonc
"payload": {
  "mode": "point",
  "space": "data",
  "target": { "x": 6, "y": 22 },
  "tolerance": { "x": 0.6, "y": 1.6 },
  "snap": { "x": "gridline" },
  "reticle": true,
  "nearMisses": [ { "id": "price-off-MC", "x": 6, "y": 10, "tol": { "x": 0.6, "y": 1.6 } } ]
}
```

**Grading.** `nearMisses` are tested **before** the generic wrong branch, so the targeted feedback
fires. A click that matches neither target nor any near-miss gets the generic wrong path.

**UI.**
- Desktop: crosshair cursor, live `(Q, P)` readout following the pointer in the figure corner, click
  to place, Check to submit.
- Touch: a **draggable reticle** with a magnifier bubble offset above the finger, plus a Confirm
  button. Never grade a raw tap — finger occlusion makes precision clicking on a 340 px-wide SVG
  hopeless. The reticle starts at the figure's centre.
- Keyboard: arrows move one gridline, Shift+arrows one tenth of a gridline, Enter confirms. Region
  mode: Tab cycles regions, each outlining and announcing its `label`.
- `snap: {"x": "gridline"}` quantizes one axis, which is right for "click the profit-maximizing
  quantity" and wrong for "click the price," so it is per-axis.

**Prerequisite fix.** Two legacy figures must be redrawn before hotspot items use them: `gpcloss`
(minimum AVC is $7.40, unlabelled and off-gridline, so the $7 shutdown question is unreadable —
redraw with min AVC at exactly $8 and ask about $7) and `gelastic` (its two panels use quantity
axes differing by ~5×, so "which is flatter" is an artefact of the drawing — redraw on one shared
axis or retire the comparison item).

---

### 3.6 `order` — drag to order

**Data**

```jsonc
"payload": {
  "items": [
    { "id": "s1", "text": "Draw the initial graph; label $D_1$ and $S_1$; mark $P_1$ and $Q_1$." },
    { "id": "s2", "text": "Identify whether the change is a demand-side or a supply-side determinant." },
    { "id": "s3", "text": "Decide increase vs. decrease and shift that curve." },
    { "id": "s4", "text": "Identify the new $P_2$ and $Q_2$ and state the conclusion." }
  ],
  "answer": ["s1", "s2", "s3", "s4"],
  "equivalents": [],
  "partialMetric": "adjacent-pairs"
}
```

**Grading.** Exact sequence, modulo `equivalents` (an unordered group whose members may appear in
any internal order). `partialMetric` produces a display-only score — `adjacent-pairs` counts how
many correct consecutive pairs survive, which is more informative than "3 of 4 in position."

**UI.** Vertical list; each row has a drag handle **and** up/down buttons. The buttons are not an
accessibility afterthought — on a phone they are the primary interaction and drag is the
enhancement. Keyboard: focus a row, Space to grab (announced), ↑/↓ to move, Space to drop.

**Uses.** McGlasson's four-step process · the monopoly three-step method · the supply chain
(`price/cost change → TR or TC → profit → incentive → QS`) · the surplus adjustment path in the
chocolate-bar market ($1.60 surplus 200 → cut to $1.40 → cut to $1.20) · the long-run entry sequence
(profit → entry → firm's demand shifts left → breakeven → entry stops).

---

### 3.7 `bin` — drag to bin / categorize / match

**Data**

```jsonc
"payload": {
  "bins": [
    { "id": "fixed", "label": "Fixed cost" },
    { "id": "variable", "label": "Variable cost" }
  ],
  "items": [
    { "id": "i1", "text": "The manager's annual salary", "bin": "fixed",
      "feedback": "It is paid to a person, which makes it feel like labour — but it does not change when output changes, and that is the only test." },
    { "id": "i2", "text": "Cheese", "bin": "variable" },
    { "id": "i3", "text": "Rent on the retail space, locked in by a lease", "bin": "fixed" },
    { "id": "i4", "text": "Hourly wages of delivery drivers", "bin": "variable" },
    { "id": "i5", "text": "Electricity to run the oven", "bin": "variable" },
    { "id": "i6", "text": "The pizza oven itself", "bin": "fixed" }
  ],
  "gradeMode": "all-or-nothing",
  "allowUnplaced": false,
  "mode": "bin"
}
```

`mode: "pair"` turns the same structure into matching (one item per bin, bins render as a left
column).

**Grading.** Every item in its declared bin. Per-item feedback on misplacement. Mastery is
all-or-nothing; a per-item tally is shown for information.

**UI.** On desktop, drag between columns. **On mobile, tap-to-assign is primary**: each unplaced
item shows a row of bin chips and tapping a chip assigns it, with an undo. Keyboard: focus an item,
press 1–n to assign to bin n. Bins stack vertically below ~640 px.

**Uses.** fixed vs. variable · demand-side vs. supply-side determinant vs. movement-along ·
the rival × excludable 2×2 · remedy → externality type (tax / subsidy / patent / property rights /
tolls) · market structure → characteristic · which of the four Module 7 firms a number belongs to
(the cross-contamination drill for `m7.warn`).

---

### 3.8 `shift` — draw the shift

The type that makes the site's central graded skill practisable. See Example 5 for the full payload.

**Components** (each independently required or omitted):

| Component | Values | Required by |
|---|---|---|
| `curve` | `D` · `S` · `movement` | always |
| `direction` | `right` · `left` | when curve ≠ movement |
| `determinant` | one of the course's own list, **in the course's own order** | `requireDeterminant` |
| `outcome` | `{price, quantity}` each ∈ rises/falls/ambiguous | `requireOutcome` |
| `chain` | an inline cloze of the causal chain | optional |
| `secondMarket` | a nested `{curve, direction}` for two-market items | `m2.two` |

**Grading.** Conjunction: mastery requires every required component. Each component reports its own
✓/✗ and its own feedback, so a student who picked the right curve and the wrong direction is told
exactly that. Misconception matchers can key on a component (`{"curve": "S", "direction": "left"}`).

**The `movement` option is the point.** Including "Neither — this is a movement along a curve" as a
third curve choice on every shift item is what makes T11 testable, and including it as a *wrong*
option on genuine shift items is what makes the discrimination real rather than a giveaway. Roughly
one shift item in five should have `movement` as the correct answer.

**UI — the live preview is the interactive diagram.** The base figure renders $D_1$ and $S_1$. As
the student picks a curve and a direction, the site clones that curve's path, applies
`transform: translate(±dx, 0)`, labels it $S_2$ or $D_2$, and — once both components are chosen —
drops an $E_2$ marker at the new intersection with dashed guides to $P_2$ and $Q_2$. Everything is
CSS transform on an existing path; no geometry engine, no library. Two consequences worth stating:
the shift is drawn **parallel** by construction, which is exactly the course's tax/subsidy rule, and
the student sees the price/quantity outcome emerge rather than being asked to recall it.

---

### 3.9 `multipart` — parts, with part B depending on part A

See Example 6. The distinguishing rule is carry-forward.

```jsonc
{ "id": "b", "dependsOn": "a", "carryForward": true,
  "payload": { "value": { "expr": "ANS_a * 8 / 2" }, "tolerance": { "type": "rel", "amount": 0.001 } } }
```

**Carry-forward grading.** Part B is evaluated twice:

1. against the **true** value;
2. against the value implied by the student's **own** part-A answer, via `expr`.

| A | B vs. truth | B vs. own A | Verdict shown | Mastery |
|---|---|---|---|---|
| ✓ | ✓ | — | Correct | A ✓, B ✓ |
| ✗ | ✓ | ✓ | Correct (and A was the only error) | A ✗, B ✓ |
| ✗ | ✗ | ✓ | **"Right, given your (a)"** | A ✗, B ✓ |
| ✗ | ✗ | ✗ | Incorrect | A ✗, B ✗ |

Row 3 is the whole reason the mechanism exists: a student who can execute the DWL subtraction
flawlessly but misread the traded quantity should lose credit for reading the quantity, once — not
lose credit for subtraction too. Without carry-forward, multi-step items over-penalize and the
mastery signal for downstream skills is corrupted by upstream errors.

`carryForward: false` (Example 6, part b) is used when B does not actually consume A's number, so
that A's error cannot leak in.

**Reveal.** `sequential` locks each part until the previous is submitted, and echoes the previous
answer into the next prompt ("You found the operating loss is **$100**."). `all` shows every part at
once, used when the parts are independent facets of one scenario and B does not leak A.

**Skill attribution.** Each part carries its own `skill`. This is how a single item feeds three
different mastery bars — the shutdown item above credits `m8.plb` (part a), `m8.sunk` (part b) and
`m8.shut` (part c).

**UI.** Parts stack as cards. A solved part collapses to a one-line summary with its answer, and on
narrow screens that summary becomes a sticky chip at the top so the number stays visible while the
student works on B.

---

### 3.10 `grid` — fill the table

See Example 3.

**Data.** `columns[]` each with `key`, `label`, `editable`, optional `prefix`/`suffix` and optional
`skill` (so different columns credit different skills). `rows[]` are objects; an editable cell holds
either a bare value, `{ "value": n, "tolerance": … }`, or `{ "blank": true, "reason": "…" }`.

**Grading.** Per cell. Mastery for the item requires `masteryThreshold` (default 0.9) of editable
cells correct; per-column mastery credits that column's skill at the same threshold.
`blankPolicy: "wrong"` means an empty cell counts as wrong unless listed in `allowBlankWhere` — which
is how "there is no MC at Q = 0" becomes a gradeable fact rather than a footnote.

Cell-level misconception matchers accept `expr` over the row's other values, e.g.
`{"col": "MC", "expr": "TC/Q"}` catches a student computing ATC in the MC column across the whole
column at once, and reports it once rather than six times.

**UI.** The table lives in its own `overflow-x: auto` container with a sticky `Q` column. Inputs are
`inputmode="decimal"`. **Enter and Tab move down the column, not across the row** — students fill a
column at a time, and this is the single biggest usability difference between a table that gets
completed and one that gets abandoned. On phones an optional "one column at a time" mode presents
`TC` for all rows, then `MC` for all rows. A "check as I go" toggle grades each cell on blur for
practice mode; unit tests force check-at-end.

**Uses.** Clifford's FC = $10 table · the pizza-shop FC = $20 table · a monopoly revenue table
(P, Q, TR, MR) · a production table (L, Q, MP, AP, MC = W/MP) · the market-structure comparison
table with cells hidden.

---

### 3.11 The `followUp` modifier

Not a type. Any item may carry:

```jsonc
"followUp": {
  "type": "choice",
  "prompt": "Why is that the right comparison?",
  "payload": { "options": [ … ] },
  "credits": "reasoning"
}
```

It renders after the main item is graded, does not consume an attempt, and awards a separate
`reasoning` sub-credit that the dashboard displays but mastery does not gate on. This is the cheap
stand-in for free response, and it is where McGlasson's "a graph with no explanation is a gray area"
requirement gets practised: the follow-up on every `shift` item asks the student to pick the correct
written chain.
---

## 4. Parameterized generators

### 4.0 The four rules every generator follows

**R1 — Answer-first parameterization.** Never draw the inputs and hope the output is clean. Draw the
*answer* and the shape of the picture, then solve backwards for the parameters. For a linear market
this means drawing `P*`, `Q*`, and the two heights, then computing the intercepts and slopes — which
guarantees the equilibrium is on a gridline and the surpluses are integers.

**R2 — Clean-set filtering.** After deriving, reject the draw if **any displayed intermediate** is
not exact. Concretely: every value the student will read, type, or see on an axis must be an integer
or an exact multiple of $0.50 (or exact to the cent where the item explicitly says "round to the
nearest cent"). This is what makes the cost-table generator ask for `ATC` only on rows where
`TC % Q === 0` — and the striking validation is that this rule reproduces *exactly* the cells
Clifford chose to work in his video: ATC(1), ATC(6), AFC(2), AVC(4), and the whole Q = 5 row.

**R3 — Distractor collision check.** Reject the draw if two distinct error transforms produce the
same value, or if any error value equals the correct value, or if any two option values are within
tolerance of each other. Without this, a generator will eventually emit an item with two correct
answers.

**R4 — A canonical seed per generator.** Every generator ships with a fixed seed that reproduces the
course's own worked example. The student meets the familiar numbers first, then variants. Where the
canonical seed is one of the ten invented practice diagrams rather than a course example, the item
carries the 🧪 badge.

**Determinism.** `mulberry32(seed)`; the seed appears in the URL (`#practice/m6.dwl?seed=4471`) so a
variant is linkable and reproducible, and a "no repeat within the last 12 draws for this skill" rule
lives in the session state.

**The error model is shared.** Each generator publishes an `errors[]` list of
`{tag, transform, feedback, trap?}`. In MCQ form the options are built by applying three of the
transforms; in numeric form the same list becomes the `misconceptions` array. One error model, two
item types — which is also why a generated numeric item and its MCQ sibling never disagree about
what a wrong answer means.

---

### G1 `gen.surplus` — CS, PS and total surplus from a linear market

**Skills** `m6.cs` `m6.ps` `m6.soc` `m0.area` `m6.read`

**Draw**

| Parameter | Range |
|---|---|
| `Pstar` | {6, 8, 9, 10, 12, 14, 15} |
| `hD` (demand height above P\*) | {4, 5, 6, 8, 10} |
| `hS` (supply height below P\*) | {3, 4, 5, 6, 8} |
| `Qstar` | {200, 300, 400, 500, 600, 800, 1000, 1200, 2000, 3000, 4000} |

**Constraints** `hD ≠ hS` unless `canonical` · `Qstar % hD === 0` · `Qstar % hS === 0` ·
`(Qstar*hD) % 2 === 0` · `(Qstar*hS) % 2 === 0` · `Pstar − hS ≥ 1`.

**Derive**

```
a  = Pstar + hD          demand P-intercept
c  = Pstar - hS          supply P-intercept
kd = Qstar / hD          demand slope, units per $1
ks = Qstar / hS          supply slope, units per $1
CS = Qstar * hD / 2
PS = Qstar * hS / 2
TS = CS + PS
```

**Why `hD ≠ hS` matters.** With equal heights CS = PS automatically, and the legacy bank's Q128/Q132
pair is guessable for exactly that reason — the second answer is the first. Asymmetric draws are the
default; the symmetric case appears only as the canonical seed, where the item text explicitly says
the equality is a coincidence of these intercepts (this is also T10's devious option (d)).

**Canonical seed — the hats market** `a = 18, c = 2, P* = 10, Q* = 4,000, hD = hS = 8, kd = ks = 500`
→ **CS = $16,000 · PS = $16,000 · TS = $32,000**. Matches the notes exactly.
**Second fixed seed** — the `gsurplus` practice diagram 🧪: `a = 16, c = 4, P* = 10, Q* = 600` →
CS = PS = $1,800, TS = $3,600.

**Error model**

| tag | transform | feedback |
|---|---|---|
| `forgot-half` | `Qstar*hD` | "You computed base × height. Surplus is a **triangle** — half of that." |
| `wrong-side` | `Qstar*hS/2` | "That is producer surplus. Consumer surplus is measured **above** the price line, up to the demand curve." |
| `whole-region` | `Qstar*(hD+hS)/2` | "That is CS + PS, total surplus. You used the full vertical gap between the two intercepts." |
| `revenue` | `Pstar*Qstar` | "That is total revenue, what buyers actually spend. Surplus is the *gap* between what they were willing to pay and what they paid." |
| `intercept-height` | `Qstar*a/2` | "The height is the gap from $P*$ up to the intercept, not the intercept itself." |

**Clean variants:** 340+ after filtering. **Item forms:** numeric, hotspot-region ("click consumer
surplus"), multipart (CS then PS then TS with carry-forward on TS).

---

### G2 `gen.ceiling` — ceiling, shortage, trapezoid CS, and DWL two ways

**Skills** `m6.cf` `m6.dwl` `m6.trap` `m6.read` `m0.area`

Extends a G1 market with `f ∈ {1/4, 1/3, 1/2, 2/3}` = the fraction of `Qstar` that still trades.

```
Pc   = c + f*hS                      reject unless Pc is a whole or half dollar and Pc < Pstar
QS   = f * Qstar                     the quantity that actually trades (short side)
QD   = Qstar * (a - Pc) / hD
shortage = QD - QS                   A QUANTITY, never a dollar amount
Pwtp = a - QS*hD/Qstar               willingness to pay at the traded quantity
CS   = ((a - Pc) + (Pwtp - Pc)) / 2 * QS       ← trapezoid
PS   = QS * (Pc - c) / 2
DWL  = (Qstar - QS) * (Pwtp - Pc) / 2
```

**Canonical seed — the hats market at a $6 ceiling.** `f = 1/2`, `Pc = 6` →
QS = **2,000** · QD = **6,000** · shortage = **4,000 hats** · Pwtp = **$14** ·
CS = ½(12 + 8)(2,000) = **$20,000** · PS = ½(2,000)(4) = **$4,000** · TS = **$24,000** ·
DWL = ½(2,000)(8) = **$8,000**. Every figure matches the notes, and DWL cross-checks against
$32,000 − $24,000.
**Second seed** 🧪 `gceiling`: `a=16, c=4, P*=10, Q*=600, Pc=$7` → QS 300, QD 900, shortage 600,
Pwtp $13, CS $2,250, PS $450, DWL $900.

**Error model**

| tag | transform | trap | feedback |
|---|---|---|---|
| `cs-triangle` | `QS*(a-Pc)/2` → $12,000 | T19 | "You used ½ × base × height, which is only valid when trade reaches $Q*$. Trade stops at 2,000, so the top of the region is cut off flat — a trapezoid. $20,000, not $12,000." |
| `shortage-in-dollars` | correct number, `USD` unit | T9 | "The number is right; the unit is not. A shortage is a quantity — 4,000 **hats**. The screencast's \"$5,000\" is wrong on both counts." |
| `shortage-5000` | `5000` | T9 | "That is the figure the deadweight-loss screencast states. It is a transcription error: $QD - QS = 6,000 - 2,000 = 4,000$, and it is a quantity." |
| `traded-is-QD` | `QD` | — | "6,000 is what buyers *want* at $6. Only 2,000 exist at that price, and the short side of the market determines what actually changes hands." |
| `dwl-uses-QD` | `(QD-QS)*(Pwtp-Pc)/2` → $16,000 | — | "The triangle's right edge is $Q*$, the efficient quantity, not $QD$." |
| `dwl-forgot-half` | `(Qstar-QS)*(Pwtp-Pc)` | — | "That is the rectangle. The lost-value gap shrinks linearly to zero at $Q*$, so it is a triangle." |
| `dwl-is-cs-gain` | `CS - CS_free` → $4,000 | T8 | "$4,000 is the transfer consumers gained. Deadweight loss is the part nobody got." |

R3 note: with the hats seed `dwl-uses-QD` and `dwl-forgot-half` both evaluate to $16,000 — the
collision check catches this and the generator drops one of them from the option set.

**Item forms:** numeric with `requireUnit` (the T9 item) · multipart (traded → WTP → DWL, carry-forward)
· hotspot ("click the deadweight loss") · cloze for the transfer/destruction ledger.

**Floor variant.** The same generator with `Pf > Pstar` produces a binding price floor: QD is the
short side, the surplus is `QS − QD`, and in a labour market the item labels that surplus
**unemployment** — the notes' ⭐ point, currently untested.

---

### G3 `gen.costtable` — the short-run cost table

**Skills** `m7.mc` `m7.avg` `m7.form` `m7.warn`

**Draw** `FC ∈ {10, 20, 24, 30, 36, 40, 60, 100}`; a marginal-cost path of 6 rows built as
`mc[1] ∈ [8,16]`, `mc[2] = mc[1] − d` with `d ∈ [2,5]`, then increments drawn increasing from
{2, 4, 5, 8, 10, 15, 20, 30}. `VC[q] = Σ mc[1..q]`, `TC = FC + VC`.

**Clean-set filter (R2).** For each row compute `cleanATC = TC % Q === 0`, `cleanAVC = VC % Q === 0`,
`cleanAFC = FC % Q === 0`. Average questions may only target clean rows. Reject the whole draw unless
there are ≥ 2 clean rows in each of the three categories.

**Canonical seed — Clifford, FC = $10.** `mc = [10, 7, 8, 15, 20, 50]`:

| Q | VC | FC | TC | MC | clean ATC | clean AVC | clean AFC |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 10 | 10 | — | | | |
| 1 | 10 | 10 | 20 | 10 | $20 ✓ | $10 ✓ | $10 ✓ |
| 2 | 17 | 10 | 27 | 7 | | | $5 ✓ |
| 3 | 25 | 10 | 35 | 8 | | | |
| 4 | 40 | 10 | 50 | 15 | | $10 ✓ | |
| 5 | 60 | 10 | 70 | 20 | $14 ✓ | $12 ✓ | $2 ✓ |
| 6 | 110 | 10 | 120 | 50 | $20 ✓ | | |

The clean cells are precisely the ones the course works: ATC(6) = $20, AFC(2) = $5, AVC(4) = $10,
ATC(1) = $20, and the Q = 5 triple (AVC $12 + AFC $2 = ATC $14 ✓).
**Second seed — the pizza shop, FC = $20:** `mc = [20, 14, 16, 30]` → VC 20, 34, 50, 80;
TC 40, 54, 70, 100. This table also resolves correction X10: the narration's "$20 to $14" is the
actual MC sequence, not an arithmetic error.

**Error model**

| tag | transform | feedback |
|---|---|---|
| `atc-is-avc` | `VC/Q` | "You divided **variable** cost by quantity. That is AVC. ATC divides **total** cost." |
| `mc-is-atc` | `TC/Q` | "Average, not marginal. MC is the change in TC from the previous row." |
| `mc-off-by-one` | `TC[q+1] − TC[q]` | "You compared with the row below. MC at quantity $q$ is the extra cost of going from $q-1$ to $q$." |
| `afc-not-divided` | `FC` | "That is total fixed cost. Average fixed cost divides it by output." |
| `atc-minus-avc-swap` | `AVC − AFC` | "The identity runs $AFC + AVC = ATC$, so $ATC - AVC = AFC$." |
| `mc-at-zero` | `0` | "Undefined, not zero — there is no previous unit to increase from." |

**The cross-contamination chip is mandatory** on every item this generator emits, and `gen.costtable`
also feeds `m7.warn` directly: a `bin` item that hands the student eight numbers ($10, $20, $160,
$1,600, $2,400, $75, $400, $110) and asks which of the four Module 7 firms each belongs to.

**Item forms:** grid (the whole table) · numeric (one cell) · cloze ("at $Q = 5$, AVC is [[ ]] and
AFC is [[ ]], and they sum to ATC of [[ ]]").

---

### G4 `gen.box` — the box/area method

**Skills** `m7.box` `m7.read`

**Draw** `q ∈ {4, 5, 6, 8}` · `ATC ∈ {10, 12, 14, 16}` · `AFC ∈ {2, 3, 4}` · `AVC = ATC − AFC` ·
`MC` drawn above or below ATC to also test the pull effect.

```
TC = ATC * q      VC = AVC * q      FC = AFC * q      FC = TC - VC  (the second route)
```

**Canonical seed** 🧪 `gcost` at Q = 6: ATC $12, AVC $9, AFC $3, MC $16 → TC $72, VC $54, FC $18.

**Error model:** `tc-is-atc` (12) · `fc-is-afc` (3) · `fc-is-vc` (54) · `vc-is-tc` (72) ·
`afc-from-mc` (16 − 12).

**Item form — this generator's whole purpose is a merge.** Legacy Q327/Q328/Q329/Q330 are four
consecutive MCQs off one graph read; they become **one grid** with four cells (TC, VC, FC, AFC) and
one hint ladder. That is a 4 → 1 collapse that improves the item.

---

### G5 `gen.elast` — computing and classifying price elasticity

**Skills** `m5.calc` `m5.cls` `m5.mid` 🔶

**Draw** `pctP ∈ ±{4, 5, 8, 10, 12, 15, 20, 25}` ·
`Ed ∈ {0.25, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1.0, 1.2, 1.25, 1.5, 2.0, 2.5, 3.0, 4.0}`.
`pctQ = −Ed × pctP`, rejected unless it is an integer with |pctQ| ≤ 60.

**Method constraint (important).** The course uses **simple percentage change only** — the midpoint
formula appears nowhere in either source. The default generator must not use it. The midpoint
variant lives in `m5.mid`, is badged 🔶, and its item text says explicitly which method the course
used, so a student does not "correct" a McGlasson-style answer into a mismatch.

**Canonical seeds — all four are course numbers.** Cigarettes (+10%, −7% → −0.7, inelastic) ·
basketball shoes (+10%, −20% → −2.0, elastic) · natural gas (+10%, −5% → −0.5, inelastic) ·
the unit-elastic illustration (+20%, −20% → −1.0).

**Error model**

| tag | transform | feedback |
|---|---|---|
| `reciprocal` | `pctP/pctQ` | "You divided price change by quantity change. Elasticity asks how much *quantity* responds, so quantity is on top." |
| `boundary` | classify |Ed| = 1 as elastic | "Exactly 1 is **unit elastic** — the two percentages match. Elastic means strictly greater than 1." |
| `raw-units` | used absolute changes, not percentages | "Elasticity compares **percentages**, which is what makes it unit-free — otherwise a $1 change in gum and a $1 change in a car would look the same." |
| `sign-classified` | called a negative Ed "inelastic" because it is negative | "Own-price elasticity is *always* negative — that is just the law of demand. Classify on the magnitude." |

**Midpoint demo (for `m5.mid`, badged).** $10 → $12, 100 → 80. Base $10: −1.00. Base $12: −1.50.
Midpoint: −1.22. Same two points, three answers, and the classification flips between unit-elastic
and elastic depending on which end you started from — that contrast *is* the motivation, and it is
the whole lesson.

---

### G6 `gen.trtest` — the total-revenue test and elasticity along a line

**Skills** `m5.rev` `m5.along` `m5.cls`

Three item forms from one generator.

**Forward:** class + price direction → TR direction (the 4-cell table plus the unit-elastic case).
**Reverse (the exam-preferred form):** price direction + TR direction → class.
**Numeric:** a linear demand curve, three points, TR at each, plus point elasticity.

**Canonical seed — built on the course's own hats demand curve** `P = 18 − 0.002Q`:

| | P | Q | TR | \|Ed\| |
|---|---|---|---|---|
| elastic region | $10 | 4,000 | $40,000 | 1.25 |
| **unit elastic — the midpoint** | **$9** | **4,500** | **$40,500** ← max | **1.00** |
| inelastic region | $6 | 6,000 | $36,000 | 0.50 |

This is the pedagogy report's recommendation executed: new content (TR maximum, elasticity varying
along a line, MR = 0 at the midpoint) taught entirely on a curve the student already knows. The
generator draws other `(a, b)` pairs the same way: `Q-intercept = a/b`, midpoint at `a/(2b)`,
TR max = `a²/(4b)`.

**Cross-module payoff available for free:** the free-market equilibrium ($10, 4,000) sits in the
**elastic** region and the $6 ceiling pushes the market into the **inelastic** region.

**Error model:** `flip` (a price rise always raises TR) · `qty-only` (tracked Q instead of TR) ·
`slope-is-elasticity` (T7: called the whole line equally elastic) · `max-at-intercept`.

---

### G7 `gen.crossincome` — cross and income elasticity, with signs

**Skills** `m5.other`

```
cross:   Exy = pctQx / pctPy      Exy > 0 -> substitutes ;  Exy < 0 -> complements
income:  Ey  = pctQ  / pctI       Ey < 0 -> inferior ; 0 < Ey < 1 -> normal necessity ; Ey > 1 -> superior/luxury
```

Draw magnitudes so the quotient lands in {0.3, 0.5, 0.8, 1.4, 2.0} × sign. Pairs come from the
course only: pizza & spaghetti (substitutes), hot dogs & ketchup (complements), pizza & wine
(income). The `superior` label is the course's own word for `Ey > 1`; the boundary at 1 is the item
that makes it meaningful, since the notes list superior/normal/inferior without defining the split.

**Error model**

| tag | feedback |
|---|---|
| `took-absolute-value` | "For own-price elasticity the sign is throwaway — it is always negative. For cross and income elasticity **the sign is the answer**. Dropping it discards the classification." |
| `sub-comp-swap` | "Positive cross elasticity means the two move together in demand: the other good got expensive, so buyers came to yours — substitutes." |
| `normal-vs-superior` | "Positive income elasticity makes it normal. Above 1 it is also **superior** — demand grows faster than income." |

---

### G8 `gen.pcfirm` — the profit / loss / breakeven rectangle

**Skills** `m8.plb` `m8.max` `m8.read`

**Draw** `q ∈ {20, 40, 50, 60, 80, 100}` · `P ∈ {4, 5, 6, 8, 10, 12}` ·
`ATC = P + δ`, `δ ∈ {−4, −3, −2, 0, +2, +3, +4}` · `profit = (P − ATC) × q`.

**Canonical seed — McGlasson's triple**, all with `q* = 50, P* = $5, TR = $250`:
ATC $3 → TC $150 → **profit +$100** · ATC $5 → TC $250 → **breakeven $0** ·
ATC $7 → TC $350 → **loss −$100**. Provenance note attached: the instructor states these numbers are
arbitrary, chosen for illustration.

**Error model:** `per-unit-as-total` (`P − ATC`) · `revenue` (`P·q`) · `cost` (`ATC·q`) ·
`sign-dropped` (a loss reported positive: "the arithmetic is right but the sign is the whole result —
the loss rectangle is the same *size* as the profit rectangle and means the opposite").

---

### G9 `gen.shutdown` — operate or shut down

**Skills** `m8.shut` `m8.sunk` `m8.supply`

**Draw** `q`, `AVC`, `AFC` (→ `ATC = AVC + AFC`, `FC = AFC × q`), and place `P` in one of four zones:
above ATC · between AVC and ATC · exactly at AVC · below AVC.

```
operating loss  = (ATC - P) * q
shutdown loss   = FC = AFC * q
contribution    = (P - AVC) * q          how much of FC operating recovers
decision        : P >= AVC -> operate ; P < AVC -> shut down
```

**Canonical seed** `q = 50, P = $8, ATC = $10, AVC = $6, AFC = $4` → operating loss **$100**,
shutdown loss **$200**, contribution **$100**. And the below-AVC case from the same firm:
`ATC = $10, AVC = $9, P = $8` → shut down.

**The boundary case ships with a reconciled explanation.** The legacy bank asserts "produce" in Q212
and "indifferent" in Q215 with no bridge. Both are correct: at `P = AVC` the two losses are equal so
you are economically **indifferent**, and the course's stated rule (`P ≥ AVC` → operate) resolves the
tie toward producing. Any generated boundary item must render both sentences.

**Error model:** `shutdown-loss-zero` (0 — the classic, T3) · `compare-to-ATC` (shut down because
P < ATC) · `operating-loss-uses-AVC` (`(ATC − AVC)q`) · `raise-price` (T3's option (c): a price taker
cannot).

**Supply-curve extension.** Sweep P from below min AVC upward, ask for `q` at each price, and the
answers trace the MC curve — which is the derivation of `m8.supply`. The truncation at min AVC is
where the answer jumps discontinuously to 0.

---

### G10 `gen.mono` — the three-step method

**Skills** `m9.step` `m9.read` `m9.mr` `m9.constraint` `m9.dwl` `m9.eff` `m10.sr` `m10.lr` `m10.cap`

Linear demand `P = a − bQ`; therefore `MR = a − 2bQ` (same intercept, twice the slope). Constant or
linear MC.

```
Q*      = (a - m) / (2b)          with constant MC = m ; require integer or .5 and on a gridline
P*      = a - b*Q*
profit  = (P* - ATC*) * Q*
MR = 0  at Q = a/(2b)             the half-way rule: MR hits the Q-axis at half of demand's intercept
DWL     = (P* - m) * (Qc - Q*) / 2    where Qc = (a - m)/b is the competitive quantity
transfer (rectangle) = (P* - Pc_competitive) * Q*
```

**Canonical seed — reproduces the existing `gmono` SVG exactly** 🧪: `a = 34, b = 2, m = 10` →
`MR = 34 − 4Q`, `Q* = 6`, `P* = $22`, `ATC* = $14`, profit `$8 × 6 = $48`, MR = 0 at `Q = 8.5`,
`Qc = 12`, DWL = ½ × 12 × 6 = $36.
**Second seed — `gmclr`, the monopolistic-competition long run** 🧪: `a = 24, b = 2` → MR = 0 at
`Q = 6`, `q* = 5`, `P = ATC = $14` (tangency, zero profit), ATC minimum at `Q ≈ 9`. The 5-vs-9 gap
**is** excess capacity, and it is why the tangency-not-minimum point is drawable rather than merely
asserted.

**Error model — this is where the course's own named traps live**

| tag | value (canonical) | trap | feedback |
|---|---|---|---|
| `p-off-mc` | $10 | T1 | "That is what the 6th unit costs, not what buyers pay." |
| `p-off-atc` | $14 | T1 | "That is average cost — the bottom of the profit rectangle." |
| `p-is-intercept` | $34 | — | "The most anyone would pay for the *first* unit. At that price essentially nothing sells." |
| `q-at-min-atc` | ≈ 7.8 | T2 | "That answers 'where is cost per unit lowest', a different question." |
| `q-at-mr-zero` | 8.5 | — | "That is where total revenue peaks. Profit maximization stops earlier, where MR meets MC." |
| `profit-per-unit` | $8 | — | "Per unit. Multiply by the 6 units." |
| `dwl-is-profit-rect` | $48 | T16 | "The rectangle is a **transfer** from consumers to the firm. Only the triangle between demand and MC is destroyed." |

**Redraw requirement.** `gmclr`'s ATC currently sits about $0.27 above demand at `q* = 5`, so as
literally drawn the firm makes a hair of a loss rather than exactly zero. Two pixels, invisible, but
the whole point of the diagram is exact tangency. Redraw before generating numeric items from it.

**Loss variant.** Setting `ATC* > P*` produces a **monopoly that loses money** — the case the notes
assert and never illustrate, and the basis of T20 and `m9.constraint`.

---

### G11 `gen.mrtable` — the monopolist's revenue table

**Skills** `m9.mr` `m5.rev`

`P = a − bQ` over `Q = 1..n`; `TR = P × Q`; `MR = ΔTR`; also the output/price decomposition
`output effect = P_new`, `price effect = −Q_old × (P_old − P_new)`.

**Canonical seed `a = 6, b = 1`** — chosen because it reproduces the course's $4 → $3 example exactly:

| Q | P | TR | MR | output effect | price effect |
|---|---|---|---|---|---|
| 1 | $5 | $5 | — | | |
| 2 | $4 | $8 | $3 | +$4 | −$1 |
| **3** | **$3** | **$9** | **$1** | **+$3** | **−$2** |
| 4 | $2 | $8 | −$1 | +$2 | −$3 |
| 5 | $1 | $5 | −$3 | +$1 | −$4 |

The Q = 3 row is the textbook's own case: gain $3 on the new unit, lose $1 each on the 2 prior units,
MR = $1 < P = $3. The same table simultaneously demonstrates **MR < P at every row**, **TR peaking at
Q = 3**, and **MR turning negative** — three teaching points, one course-sourced table, previously
tested by a single MCQ.

**Error model:** `mr-is-price` · `mr-is-tr-over-q` (that is AR, which equals P) ·
`output-effect-only` (+$3, ignoring the price effect) · `mr-cannot-be-negative`.

**Item forms:** grid (fill TR and MR) · multipart decomposition (output effect → price effect → MR,
carry-forward) · hotspot ("click where MR crosses zero" on the drawn version).

---

### G12 `gen.shift1` — one determinant, one market

**Skills** `m2.det` `m2.sm` `m2.two` `m3.det` `m3.dir` `m4.four` `m4.dis` `m4.read`

Draws a scenario from a tagged bank, emits `{curve, direction, determinant, P-effect, Q-effect}`.

**The outcome table is deterministic:**

| Shift | P\* | Q\* |
|---|---|---|
| D right | rises | rises |
| D left | falls | falls |
| S right | **falls** | rises |
| S left | rises | falls |

**Scenario bank — course-sourced wherever possible.** Determinants are presented **in the course's
own order** (McGlasson's six for supply; the OpenStax/McGlasson six for demand), because the ordering
is itself examinable.

| Scenario | Determinant | Curve · direction |
|---|---|---|
| PG&E raises electricity rates → home solar | price of a related good (substitute) | D right |
| Salmonella scare → chicken | tastes and preferences | D left |
| Tablets get cheaper → laptops | price of a related good (substitute) | D left |
| Hurricane forecast → batteries, bottled water | expectations | D right |
| Aging population → hearing aids, nursing homes | size/composition of population | D right |
| COVID guidance → public transit | number of consumers *(tastes defensible too)* | D left |
| Consumer income rises → chicken (normal) | income | D right |
| Free community-college tuition → textbooks | price of a complement | D right |
| Wind-energy subsidy | subsidies | S right |
| Oil heavily taxed | taxes | S left |
| Green Revolution seeds | technology | S right |
| Steel price rises → cars | price of resources/inputs | S left |
| Drought → Chinese wheat, corn, soybeans | natural conditions | S left |
| Liquid-cooling systems fall 30% → AI cloud computing | price of resources/inputs | S right |
| E-bike production breakthrough | technology | S right |
| Price of fish falls → fish | **none — own price** | movement, QD ↑ |

**Two-market variant** (`m2.two`): emits a pair — a **movement** in the market where the own price
changed and a **shift** in the target market. The canonical instance is the PG&E → solar QR
assignment; the site's own extra case is free tuition → textbooks.

**Error model:** `swap-curve` · `flip-direction` · `movement-not-shift` (T11) ·
`up-means-increase` (T12) · `wrong-determinant-name` (with the course's list shown for comparison).

---

### G13 `gen.simul` — all four simultaneous-shift cases

**Skills** `m4.both`

Enumerates the four cases and derives, never tabulates:

| | Price | Quantity |
|---|---|---|
| D↑ S↑ | **ambiguous** | rises |
| D↓ S↓ | ambiguous | falls |
| D↑ S↓ | **rises** | ambiguous |
| D↓ S↑ | falls | ambiguous |

Pattern to surface: *same-direction shifts pin down **quantity**; opposite-direction shifts pin down
**price***. A `magnitude` sub-variant resolves the ambiguity ("if the supply increase is larger than
the demand increase, price…").

**Canonical seed:** the **e-bike** QR assignment — technology breakthrough (S right) plus city
infrastructure raising preference (D right) → quantity definitely rises, price ambiguous, `E1 → E2`.
**Second seed:** drought + health study on coffee (D↑ S↓), the mirror case (Example 4 above).

**Error model:** `same-rule-everywhere` — applying "quantity definite, price ambiguous" to the
opposite-direction cases. This is the single highest-value error in the generator, because the legacy
bank teaches only the case where that rule happens to be true.

---

### G14 `gen.econprofit` — accounting vs. economic profit

**Skills** `m8.econ` `m8.lr`

**Draw** `accounting ∈ {40, 60, 80, 100, 120}k` (set directly; revenue and explicit costs are then
back-filled) · forgone salary `S ∈ {65, 75, 85, 95, 110}k` · own capital `K ∈ {100, 150, 200, 250,
300}k` · rate `r ∈ {3, 4, 5, 6, 8}%`, with `r × K` required to be a round thousand.

```
accounting profit = revenue - explicit costs
economic profit   = accounting profit - forgone salary - r*K
```

**Canonical seed** (from the pedagogy report): accounting **+$80,000**; forgone salary **$95,000**;
$200,000 of own capital at 5% = **$10,000** → economic profit **−$25,000**. The shop is
accounting-profitable and economically failing; the owner is paying $25,000 a year for the privilege
of running it.

**Error model:** `accounting-only` (+80,000) · `salary-only` (−15,000) · `capital-only` (+70,000) ·
`added-implicit` (+185,000) · `sign`.

**Follow-up** (T14): *"In long-run equilibrium a competitive firm earns zero economic profit. This
means…"* with the correct option "the owner is earning exactly what her resources could earn in
their next best use" and the distractor "its accounting profit is also zero," which is the actual
misconception.

---

### G15 `gen.extern` — externalities, the corrective tax, and DWL

**Skills** `m11.neg` `m11.pos` `m11.rem` `m11.pigou` `m6.dwltax`

Demand `P = a − bQ`; private supply `P = c + sQ`; social cost `P = c + e + sQ` with `e` the external
cost per unit.

```
Qmarket    = (a - c) / (b + s)
Qefficient = (a - c - e) / (b + s)
overproduction = e / (b + s)
optimal per-unit tax = e            exactly the external cost, no more
DWL = e * overproduction / 2 = e^2 / (2(b+s))
```

**Clean-number rule:** choose `b + s` from {0.01, 0.02, 0.05, 0.1, 0.5, 1, 2} and `e` such that
`e/(b+s)` is a round quantity.

**Worked instance** (steel, matching the course's steel-mill narrative): `a = $30`, `c = $6`,
`b = s = 0.01` → `b + s = 0.02`; `e = $4`.
`Qmarket = 24/0.02 = 1,200` · `Qefficient = 20/0.02 = 1,000` · overproduction **200 tons** ·
optimal tax **$4/ton** · DWL = ½ × 4 × 200 = **$400**.

**Positive-externality mirror:** social *benefit* above private demand by `e`; the market
**under**produces by `e/(b+s)`; the remedy is a per-unit **subsidy** of `e`.

**The discriminator that the reading explicitly asks for** (T15), as a `bin` item:

| Case | Remedy |
|---|---|
| Steel mill polluting the air | corrective (Pigouvian) **tax** |
| Vaccination, education | **subsidy** |
| A firm's R&D breakthrough that competitors imitate | **patent** — because the spillover cannot be measured well enough to price a subsidy |
| Overfished ocean, congested freeway | **property rights / tolls** |

**Error model:** `tax-is-price-gap-at-Qmarket` · `efficient-pollution-is-zero` (T18: "the corrective
tax makes the firm face the true cost and then choose; the efficient quantity is lower than the
market's, but it is not zero") · `dwl-rectangle` (`e × ΔQ` = $800) · `overproduction-is-Qmarket`.

---

### G16 `gen.goods` — rival, excludable, and the free rider

**Skills** `m11.pub` `m11.cr` `m11.club` 🔶

Classification over the source's own example set, and only that set for the three covered cells:

| Good | Rival | Excludable | Type |
|---|---|---|---|
| Cheeseburger, clothing, cars, houses | yes | yes | private |
| National defense | **no** | **no** | public |
| Ocean fish, congested freeway, the Internet | **yes** | **no** | common resource |
| A toll road, cable TV | no | yes | **club good** 🔶 — the fourth cell; the source does not cover it |

**Numeric companion — the national defense example, verbatim from the reading:**
private protection worth **$100** to you × **100,000,000** households = **$10,000,000,000**
($10 billion). Free-rider reasoning as an `order` item: *if I don't give $100 and everybody else
does → I'm equally well protected → **plus** I keep my $100 → so I don't give → but everyone reasons
the same way →* **if everyone attempts to take a free ride, the ride will not exist.**

**Error model:** `defense-is-rival` · `fish-non-rival` ("a fish you catch is a fish nobody else can
catch — that is exactly what rival means") · `freeway-is-public-good` ("the notes' own line:
'freeway' is a misnomer. It is non-excludable, but it is very much rival — which is why it gets
congested") · `excludable-means-expensive`.

---

### G17 `gen.mplmc` — the product–cost bridge

**Skills** `m7.prod` `m7.bridge` `m7.shape`

Labour `L = 1..6`, total product `Q(L)` rising then rising more slowly; wage `W`.

```
MP  = ΔQ/ΔL      AP = Q/L      VC = W*L
MC  = W / MP     AVC = W / AP                 ← MC is the mirror image of MP
```

**Clean-number rule:** draw `MP` from the divisors of `W`. Default `W = $60` gives
`MP ∈ {2,3,4,5,6,10,12,15,20,30}` and integer MC. A `W = $75` variant is offered for the
course-anchored item, with MP drawn from {3, 5, 15, 25} or MC asked to the cent.

**Worked instance** at `W = $60`:

| L | Q | MP | AP | MC = W/MP | AVC = W/AP |
|---|---|---|---|---|---|
| 1 | 4 | 4 | 4.0 | $15.00 | $15.00 |
| 2 | 10 | 6 | 5.0 | **$10.00** | $12.00 |
| 3 | 15 | 5 | 5.0 | $12.00 | $12.00 |
| 4 | 19 | 4 | 4.75 | $15.00 | $12.63 |
| 5 | 22 | 3 | 4.4 | $20.00 | $13.64 |
| 6 | 24 | 2 | 4.0 | $30.00 | $15.00 |

MP rises to 6 then falls; MC falls to $10 then rises. The two curves are reflections, which is the
one fact that turns "MC is U-shaped because of diminishing returns" from an assertion into a
derivation — and it is why the correct split is **specialization for the falling leg, diminishing
returns for the rising leg** (correction X13/`m7.err.7`, and the answer the course wants when it asks
you to explain the upward-sloping portion).

**Verify the pull effect against the course's own barbershop data.** 2 barbers → Q = 40, VC = $160,
AVC = $4. 5 barbers → Q = 80, VC = $400, AVC = $5. Over that range
`MC = ΔVC/ΔQ = $240/40 = $6`. MC ($6) sits above AVC ($5), and AVC is rising ✓. The pull rule
confirmed with the reading's own numbers — and the same example is where the reading's ATC arithmetic
error lives (X7: it says $8 at Q = 80; AVC $5 + AFC $2 = **$7**).

**The Module 7 QR assignment: what can and cannot be generated.** The assignment states
`$75 per unit of labour` and three anchors (`VC = $375`, `TC = $1,300`, `MC = $45`), but the
labour→output table was never captured and FC is never stated, so **TC = $1,300 and MC = $45 cannot
be placed on any row.** Only one thing is derivable and it is worth one item: `VC = $375 ÷ $75 = 5`
units of labour. Everything else must be presented as an archived assignment record with an
`x.open` flag, not regenerated. Generating a plausible-looking QR table would violate the corpus's
own standing principle about distinguishing derived from stated.

---

### 4.1 Generator coverage summary

| Generator | Skills fed | Clean variants | Error transforms |
|---|---|---|---|
| G1 `gen.surplus` | 5 | ~340 | 5 |
| G2 `gen.ceiling` | 5 | ~180 | 7 |
| G3 `gen.costtable` | 4 | ~250 | 6 |
| G4 `gen.box` | 2 | 48 | 5 |
| G5 `gen.elast` | 3 | ~120 | 4 |
| G6 `gen.trtest` | 3 | ~90 | 4 |
| G7 `gen.crossincome` | 1 | 30 | 3 |
| G8 `gen.pcfirm` | 3 | ~250 | 4 |
| G9 `gen.shutdown` | 3 | ~200 | 4 |
| G10 `gen.mono` | 9 | ~140 | 7 |
| G11 `gen.mrtable` | 2 | 60 | 4 |
| G12 `gen.shift1` | 8 | 16 scenarios × 4 forms | 4 |
| G13 `gen.simul` | 1 | 4 cases × 8 scenarios | 1 |
| G14 `gen.econprofit` | 2 | ~180 | 5 |
| G15 `gen.extern` | 5 | ~70 | 4 |
| G16 `gen.goods` | 3 | 24 | 4 |
| G17 `gen.mplmc` | 3 | ~90 | 4 |

**~2,000 clean variants across 17 generators**, feeding 44 of the 90 skills. That is what makes
"practise indefinitely" real: a student grinding `m6.dwl` will not see the same market twice in a
session, and will see the hats market first.
---

## 5. The misconception-targeted set

One item per trap from `recon-pedagogy-gaps.md` §4 — T1–T15 plus runners-up T16–T22. These are
**built to be failed** by a student holding the wrong belief, which means the answer type matters as
much as the wording: several of these are trivially guessable as 4-option MCQ and are not guessable
in the type specified here.

Each block: `id` · skill · type · prompt · answer · the feedback for each wrong path.

Every one of these is a **mandatory diagnostic**: they are seeded into the first round a student
plays on the owning skill, and a miss opens the remediation card.

---

**T1 — "The monopolist's price comes off MC or ATC at Q\*."**
`m9.step.h01` · `hotspot` (point) · *see Example 2 in §2.7 for the full JSON.*
Prompt: **"Click the point that gives the price this monopolist charges."** Answer: `(Q = 6, P = $22)`
on the demand curve.
· clicked $10 (MC/MR) → *"$10 is what the 6th unit costs, not what buyers pay. The notes call this
the standard distractor. Only the demand curve prices anything."*
· clicked $14 (ATC) → *"That is average cost — the **bottom** edge of the profit rectangle."*
· clicked $34 (intercept) → *"The most anyone would pay for the very first unit. At that price
essentially nothing sells."*
MCQ form is available as a fallback with options $12 / $19 / $30 / $22 on a `Q = 300, MC = $12,
ATC = $19, D = $30` diagram, but the hotspot is the primary because elimination cannot rescue it.

---

**T2 — "The MC–ATC intersection is the profit-maximizing quantity."**
`m9.step.h02` · `hotspot` (two clicks, `multipart`)
(a) *"Click the profit-maximizing quantity."* → `Q = 300` (MR = MC)
(b) *"Now click the quantity where cost per unit is lowest."* → `Q ≈ 350` (MC = ATC)
(c) `choice`: *"At Q = 300, ATC reads —"* → **slightly above $18** / exactly $18 / below $18 / cannot
be determined.
· (a) clicked 350 → *"$MR = MC$ answers 'how much should I make'. $MC = ATC$ answers 'where is my
cost per unit lowest'. Different questions, different quantities — and only the first is profit
maximization."*
· (c) chose exactly $18 → *"$18 is the ATC **minimum**, and the minimum happens around Q = 350, not
at Q = 300. Since ATC is still falling at 300, its value there sits slightly above the minimum. The
notes record this exact argument being made and correctly rejected."*
Provenance: Module 10 Diagram A. The rejected-alternative reasoning is the payload of hint 4.

---

**T3 — "The firm is losing money, so it should shut down."**
`m8.shut.p01` · `multipart` · *see Example 6 in §2.7.*
(a) operating loss → **$100** · (b) shutdown loss → **$200** · (c) decision → **keep operating**.
· (b) answered $0 → *"Shutting down does not cost nothing. The $200 of fixed cost — lease,
equipment, salaried manager — is owed whether the doors are open or not."*
· (c) chose "shut down" → *"Compare your own two numbers: operating loses $100, closing loses $200."*
· (c) chose "raise price to $10" → *"A price taker cannot. Raise your price a cent and you sell
nothing, because buyers have thousands of identical alternatives."*

---

**T4 — "More substitutes make demand inelastic."**
`m5.det.c07` · `choice` · uses the course's own erroneous answer key as the trap.
Prompt: *"**Diet Frizzy Cola** has many close substitutes. Its demand is —"*
Options: elastic ✓ / inelastic / unit elastic / perfectly inelastic.
· chose inelastic → *"This is the item the course's answer key got wrong, and it is worth knowing
why. The key said inelastic and justified it with 'many substitutes' — but substitutes are escape
routes. The more of them there are, the more quantity runs away when price rises. **More substitutes
always means more elastic**, by the video's own rule. (Correction X3.)"*
The item renders the ⚠️ correction card inline after grading, in the fixed shape *what the source
said → why it's wrong → the correct version → what to write on an exam*.

---

**T5 — "A large budget share makes demand inelastic."**
`m5.det.c08` · `choice`
Prompt: *"An expensive restaurant meal takes a large share of your monthly food budget. Its demand
is —"*
Options: **elastic, because a large budget share makes you shop harder** ✓ / inelastic, because it is
expensive / inelastic, because eating is a necessity / unit elastic, because the two effects cancel.
· any inelastic option → *"Same confirmed key error as the Diet Frizzy Cola item. The bigger the bite
a good takes out of your budget, the harder you shop and the more you cut when its price rises.
Larger budget share → more elastic. (Correction X4.)"*
**Control case, shipped alongside:** *auto repairs on your only car, labelled inelastic because it is
a necessity.* That one is internally consistent and **is not an error** — the notes say so explicitly
(X5). Shipping the control is what makes the pattern learnable instead of "the key is always wrong."

---

**T6 — "Availability of close complements is a determinant of elasticity."**
`m5.det.m01` · `multi` (this replaces a NOT-stem)
Prompt: *"Select **all four** determinants of price elasticity of demand as the course lists them."*
Options: availability of close substitutes ✓ · necessity vs. luxury ✓ · proportion of income spent on
the good ✓ · time horizon ✓ · availability of close complements ✗ · government regulations ✗ ·
number of consumers ✗.
· selected complements → *"Only **substitutes** are on the list. Complements move the *position* of
the demand curve — that is a shift, a Module 2 determinant — not its responsiveness to the good's own
price. The notes record this exact swap as a live quiz distractor, caught mid-quiz."*
· selected government regulations → *"Also not on the list; the notes name it specifically as the
other thing people add."*
· selected number of consumers → *"That is a determinant of **demand**, not of elasticity."*

---

**T7 — "A demand curve has one elasticity; steep means inelastic."**
`m5.along.p01` · `multipart` (numeric → choice)
Stem: the hats demand curve, $P$-intercept $18, $Q$-intercept 9,000.
(a) `numeric`: *"Compute $|E_d|$ at the point where $Q = 2,000$."* → **3.5**
(b) `numeric`: *"Now at $Q = 6,000$."* → **0.50**
(c) `choice`: *"Slope along this line is —"* → **constant, while elasticity falls from 3.5 to 0.5** ✓
/ constant, and so is elasticity / changing, which is why elasticity changes / undefined.
· (c) chose "constant, and so is elasticity" → *"Slope is $Delta P / Delta Q$ and it never changes on
a straight line. Elasticity is a ratio of **percentages**, and a percentage depends on the base you
start from — which changes as you slide along. Elastic up top, unit elastic at the midpoint,
inelastic down below."*
Attached observation, free once the item exists: the free-market equilibrium ($10, 4,000) sits in the
**elastic** region, and the $6 ceiling pushes the market into the **inelastic** region.

---

**T8 — "Consumer surplus rose, so the market improved."**
`m6.soc.p02` · `multipart`
(a) `numeric`: CS under the $6 ceiling → **$20,000**
(b) `numeric`: total surplus under the ceiling → **$24,000**
(c) `choice`: *"Efficiency has therefore —"* → **worsened; total surplus fell from $32,000 to
$24,000** ✓ / improved, consumers gained $4,000 / stayed the same / risen for consumers and fallen
for producers, netting out.
· chose "improved" → *"Consumer surplus did rise, and consumers are people, so this feels like a
win. But efficiency is $CS + PS$. Producers lost **$12,000**; consumers gained **$4,000**. $4,000 was
transferred and **$8,000 was destroyed**. The screencast makes this point twice, which is what an
instructor does about something students keep missing."*
· chose "netting out" → *"They do not net out — that is precisely the finding. Run the ledger:
+$4,000 and −$12,000 is −$8,000."*
Follow-up (`followUp`, no attempt cost): *"And this $20,000 assumes the 2,000 available hats go to
the buyers who value them most. If a shortage is rationed by queue or luck instead, CS is lower still
and the true deadweight loss is larger."*

---

**T9 — "A shortage is a dollar amount."**
`m6.cf.n05` · `numeric` with `requireUnit: true`
Prompt: *"At the $6 ceiling, $QD = 6,000$ hats and $QS = 2,000$ hats. State the shortage, with its
unit."* Answer: **4000** + **hats**.
· `4000` + `dollars` → *"The number is right and the unit is not. A shortage is a **quantity gap**.
This is exactly the slip the deadweight-loss screencast makes when it says the shortage is
'$5,000' — wrong in the figure and wrong in the unit. (Correction X6.)"*
· `5000` → *"That is the screencast's figure, and it is a transcription error. $6,000 - 2,000 =
4,000$."*
· `8000` → *"$8,000 is the deadweight loss, in dollars. Different quantity entirely."*

---

**T10 — "Demand equals supply at equilibrium."**
`m4.def.c04` · `choice`
Prompt: *"At $P* = $10$ in the hats market, which statement is correct?"*
Options: **$QD = QS = 4,000$ hats** ✓ / demand equals supply / the demand curve equals the supply
curve / consumer surplus equals producer surplus.
· chose either "demand equals supply" option → *"Demand and supply are entire schedules — whole sets
of price–quantity pairs. Two schedules never 'equal' each other. At equilibrium the two
**quantities** are equal, at exactly one point. The notes' strongest wording in Module 4 is
literally 'Never say demand equals supply.'"*
· chose "CS equals PS" → *"Devious, because here it happens to be **true** — both are $16,000. But
that is a coincidence of these particular intercepts (both curves have a slope of 500 units per
dollar), not a property of equilibrium. Change the supply intercept and it stops being true."*

---

**T11 — "A change in price changes demand."**
`m2.dq.z01` · `cloze`
Template: *"Gas rises from $3 to $4 and people buy less. This is a decrease in [[1]], shown as a
[[2]] the demand curve, because the change was in the good's [[3]]."*
Slots: 1 → **quantity demanded** (vs. demand) · 2 → **movement along** (vs. shift of) ·
3 → **own price** (vs. price of a related good / income).
· slot 1 = "demand" → *"Ordinary English says exactly this, which is why the chapter calls it the #1
mistake. Reserve the word 'demand' for the whole curve. When the good's own price moves you, only
the **quantity demanded** changes."*
· slot 2 = "shift of" → *"A shift means buyers want a different amount **at the same price**. Here
the price is what changed, so you slide along the curve you already had."*
Cloze rather than MCQ because the discrimination is between two phrases that look almost identical
in an option list, and a student can pick the longer one without reading it.

---

**T12 — "An increase always shifts a curve up."**
`m3.det.s04` · `shift` · *see Example 5 in §2.7.*
Prompt: *"A subsidy is granted to solar panel manufacturers. Show what happens."*
Answer: supply, **right** (which on the page also looks downward).
· chose left → *"A subsidy **lowers** cost, which raises profit and makes producers want to supply
more. If you reasoned 'the curve moves down, so it decreased' — that is the trap. Judge direction by
the **horizontal axis** only. An increase means more quantity at every price, which is always
rightward; for supply, rightward is also downward."*
· chose demand → *"The subsidy is paid to manufacturers. Nothing changed for buyers."*
· chose movement → see T11 feedback.
This trap survives four modules undetected because "increase = up" works perfectly for demand, so
the item must be scheduled inside `m3.det` where it first fails, not in `m2.det` where it never does.

---

**T13 — "A manager's salary is a variable cost, because it is paid to a person."**
`m7.fv.b01` · `bin`
Bins: Fixed / Variable. Items: **the manager's annual salary** (fixed) · cheese (variable) ·
rent on the retail space, locked in by a lease (fixed) · hourly wages of delivery drivers (variable)
· electricity to run the oven (variable) · the pizza oven itself (fixed).
· manager's salary placed in Variable → *"It is paid to a person, which makes it feel like labour.
But fixed versus variable is about whether the cost changes with **output** — nothing else. A
salaried manager costs the same whether you sell 10 pizzas or 1,000. The notes flag this one
specifically as a good exam distractor for exactly this reason."*
· hourly driver wages placed in Fixed → *"Hourly, and you schedule more drivers on a busy night — it
tracks output, so it is variable. Compare it directly with the manager's salary: same industry, same
'labour' word, opposite answer."*
Bin rather than MCQ because the salary/wages contrast only bites when both are on screen at once.

---

**T14 — "Zero economic profit means the firm is failing."**
`m8.econ.m01` · `multi`
Prompt: *"A perfectly competitive firm is in long-run equilibrium with zero economic profit. Select
every statement that is true of it."*
Options: the owner is earning exactly what her resources could earn in their next best use ✓ ·
its accounting profit is positive ✓ · $P = ATC$ at its chosen output ✓ · it is producing at minimum
ATC ✓ · it is about to close ✗ · its revenue covers only explicit costs ✗ · it is allocatively
inefficient ✗.
· selected "about to close" → *"'Zero profit' is catastrophic language in ordinary business English,
and the course's word 'breakeven' sounds like survival-at-best. But economic profit has **already**
subtracted the owner's forgone salary and the forgone return on her capital. Zero means those are
being fully paid, with nothing extra for entering rather than doing the next best thing."*
· missed "accounting profit is positive" → *"This is the fact that makes the whole idea concrete.
Accounting profit subtracts only explicit costs, so it is positive by exactly the amount of the
implicit costs."*
Paired with `gen.econprofit`'s canonical item (accounting +$80,000, economic −$25,000), which is what
turns the slogan into arithmetic.

---

**T15 — "Technology spillovers should be fixed with a subsidy, like any positive externality."**
`m11.pos.b01` · `bin` (remedy → case)
Bins: corrective tax · subsidy · patent protection · property rights or tolls.
Items: steel mill polluting the air → tax · childhood vaccination → subsidy · a firm's R&D
breakthrough that competitors imitate → **patent** · overfished ocean → property rights/tolls ·
education → subsidy · a congested freeway → tolls.
· R&D placed in "subsidy" → *"The general rule *positive externality → subsidy* is correct for
education and vaccination, and it was taught two paragraphs earlier, which is what makes this
tempting. But a subsidy has to be **measured**, and technology spillovers are notoriously hard to
measure. A patent instead lets the inventor capture the benefit directly. The reading explicitly
asks you to distinguish these, which means it is tested."*
Accompanying `choice` item: *"The reading's preferred remedy for technology spillovers is —"*
→ patent protection ✓ / a per-unit subsidy / a corrective tax / direct government provision.

---

### Runners-up T16–T22

**T16 — "The monopolist's profit rectangle is the harm to society."**
`m9.dwl.h01` · `hotspot` (region, two clicks)
(a) *"Click the area that is **transferred** from consumers to the firm."* → the profit rectangle.
(b) *"Now click the area that is **destroyed**."* → the triangle between demand and MC, from `Q*` out
to the competitive quantity.
· clicked the rectangle for (b) → *"That rectangle changes hands — consumers lose it and the firm
gains it, so society's total is unchanged by it. Deadweight loss is the part that nobody gets: the
units between $Q* = 6$ and $Q_c = 12$ that buyers valued above what they cost to make, and which are
never produced."* Canonical numbers from `gen.mono`: transfer, then DWL = ½ × 12 × 6 = **$36**.

**T17 — "Price ceilings always cause shortages and deadweight loss."** 🔶 badged extension
`m9.reg.c02` · `choice`. On a **monopoly**, a ceiling set at the level where demand meets MC —
· "creates a shortage and deadweight loss, as in Module 6" → *"The Module 6 result assumes a market
already at its competitive equilibrium. A monopolist is already restricting output below the
efficient level, so a well-set ceiling removes its incentive to restrict and **raises** output toward
efficiency. Same policy, opposite sign, because the starting point is different."*

**T18 — "The efficient level of pollution is zero."**
`m11.pigou.n02` · `numeric`. Using the steel instance ($a = 30$, $c = 6$, $b = s = 0.01$, $e = 4$):
*"What is the efficient quantity of steel?"* → **1,000 tons** (not 0).
· answered 0 → *"A corrective tax does not ban the activity; it makes the firm face the true cost and
then choose. At the efficient quantity the value of one more ton to buyers exactly equals its full
social cost — which happens at 1,000 tons, 200 below the market's 1,200. Lower, but not zero."*

**T19 — "CS = ½ × base × height, always."**
`m6.trap.n01` · `numeric`. *"Under the $6 hats ceiling, consumer surplus is —"* → **$20,000**.
· answered $12,000 → *"You used ½ × 2,000 × ($18 − $6). The triangle formula is a **special case**
that only works when trade reaches $Q*$, because only then does the region close to a point at the
price line. Trade stops at 2,000, so the top is cut off flat and the region is a **trapezoid**:
$1/2 times (12 + 8) times 2,000 = $20,000$. Or decompose it: a rectangle
$2,000 times $8 = $16,000$ plus a triangle $1/2 times 2,000 times $4 = $4,000$."*
The habit to teach, stated in the solution: **decide what shape the region actually is, then use that
shape's formula.** Rectangle, triangle, trapezoid — three shapes carry the entire back half of the
course.

**T20 — "A monopolist is guaranteed a profit."**
`m9.constraint.c03` · `choice`. A monopolist whose $ATC$ at its profit-maximizing output is $22 and
whose demand curve there is at $18 should —
→ **check $P$ against $AVC$ and apply the same shutdown rule as any other firm** ✓ / raise price until
it is profitable / produce more to spread fixed costs / exit immediately.
· "raise price" → *"It may charge anything it likes; nobody stops it. The **demand curve** stops it.
A monopolist picks a *point on the demand curve* — it cannot choose price and quantity
independently. Raise the price and quantity falls to whatever the curve says."*

**T21 — "You can compare numbers across two graph problems."**
`m9.read.c06` · `choice`. Presents Diagram A ($Q = 300$) and Diagram B ($Q = 400$, $P = $30) side by
side and asks a question answerable from only one, with a distractor built from the other's numbers.
· used the other diagram's value → *"Each diagram in this course uses its own parameters. The notes'
own rule: **never carry numerical values between different graph problems.** The distractor you
picked is Diagram B's price."*

**T22 — "Pizza-shop FC = $10."**
`m7.warn.b01` · `bin`. Four bins — Clifford's firm (FC $10) · the pizza shop (FC $20) · the
barbershop (FC $160/day) · Pizza Shack (TFC $1,600). Items: `$110 of VC at Q = 6` · `MC of $14
between units 1 and 2` · `ATC of $7 at 80 haircuts` · `AVC of $3 at 800 units` · `$75 per unit of
labour` (→ none of these; it is the QR assignment, a **fifth** parameter set).
· any misplacement → *"Module 7 runs **four** separate worked examples — the notes warn about two of
them and there are actually four, plus the QR assignment's $75/day labour figure. Mixing them
produces answers that look almost right, which is the worst kind of wrong. Every exercise on this
site shows a chip naming which firm you are in; use it."*

---

### 5.1 Scheduling the diagnostics

These 22 items are not just content; they are the placement instrument.

- On a skill's **first** practice round, the trap item owned by that skill is seeded at position 3–5
  (not 1, so the student is warmed up; not last, so there is room to remediate in the same round).
- A miss sets `skill.trapFlag = T<n>`, which (a) opens the remediation card immediately, (b) forces
  the trap item to reappear in the next round on that skill, and (c) blocks the skill from reaching
  *Proficient* until the trap item is answered correctly on a later, unhinted attempt.
- T4, T5, T9 and T22 additionally mark their corrections (X3, X4, X6, and the cross-contamination
  principle) as **surfaced** in the `x.corr` checklist, so the student's corrections review shows
  which ones they have actually met in practice rather than merely read.
---

## 6. Migration plan for the 392 legacy questions

### 6.1 Four adjudications that change the audit's ledger

Before the buckets, four corrections to `recon-bank-audit.md`. The audit grepped the **notes tree
only**; a large class of its findings dissolves once the legacy HTML **prose** is checked. Line
numbers below are in `/Users/Suro/Economics/site/legacy-reference.html`, all well before
`var BANK=` at line 2275, i.e. in the authored prose rather than inside the question bank.

**A1 — All 21 "unverifiable source attributions" are verifiable. Cut none of them.**
The audit flags Q019, Q028, Q029, Q044, Q045, Q050, Q052, Q063, Q089, Q124, Q175, Q189, Q190, Q193,
Q203, Q218, Q252, Q253, Q264, Q267, Q284 as asserting things no source says, and recommends
de-attributing or cutting about ten. Every one it names as "confirmed absent from the entire notes
tree" is present in the HTML prose:

| Legacy item | Claim | Prose evidence |
|---|---|---|
| Q089 | "P and Q both come out to 3 — a coincidence" | L779: *"in her numerical example, P and Q both come out to 3. That is coincidence, not a rule"* |
| Q218 | "the video calls the new entrants 'sharks'" | L1313: *"new firms enter (the video calls them \"sharks\")"* |
| Q194/Q195 | "Got milk?" / "Beef, it's what's for dinner" | L1209, both phrases verbatim |
| Q190 | price taker is "not technically a defining characteristic" | L1211: *"Listed as not technically a defining characteristic, but always emphasized"* |
| Q187 | oligopoly as the fourth market structure | L1202: *"Perfect competition, monopoly, monopolistic competition, oligopoly. This module covers the first."* |
| Q175 | "the single most important cost concept" | L1112 |
| Q044 | oil taxation is hypothetical; oil is subsidized | L656: *"She notes this one is hypothetical: oil is actually subsidized in reality, not taxed"* |
| Q071 | "cut incrementally — two percent, then five, then ten" | L757: *"Sellers cut incrementally — 2%, then 5%, then 10%"* |

**Zero cuts on attribution grounds.** The audit's own §5 finding that the HTML is "ahead of the
notes" on Modules 2–10 is the explanation: the HTML is a later snapshot with richer transcripts.

**A2 — Q166–Q168 ("Pizza Shack") and Q162 (barbershop, $80/barber) are course-sourced. Keep them.**
The audit calls both invented. `recon-content-inventory` §3.5 and §3.6 document them as real
parameter sets from the Module 7 reading — Pizza Shack (TFC $1,600, TVC $2,400, Q = 800 → ATC $5,
AVC $3, AFC $2, identity ✓) and the barbershop (FC $160/day, labour the only variable cost at
$80/barber/day; 2 barbers → TC $320 at Q = 40 → ATC $8 ✓). "Pizza Shack" also appears in the HTML
prose at L1098. **Action: keep all four items, add the `example` chip** (`pizza-shack`,
`barbershop`), because the real hazard here is not invention — it is that Module 7 carries four
incompatible parameter sets and these are two of them.

**A3 — Q232, Q255 and Q323 cite real corrections. Keep them.**
The audit holds them as citing source errors that `source-corrections.md` does not record. They are
recorded — in the merged list, as **X14** (the monopoly instructions page saying the firm maximizes
"its revenue" when it maximizes profit at MR = MC) and **X15** (the same page mis-defining price
discrimination as movement along a demand curve). Both are HTML-sourced catches that never made it
into the notes file. Keep, and attach the correction ids.

**A4 — Q072 is not an error; it is a source-vs-source conflict, and must be surfaced as one.**
The audit rekeys Q072 (shortage adjustment is initiated on the supply side) to the demand side,
citing the Module 4 notes table ("buyers compete for scarce units, bid the price up") and the bank's
own Q077. But the chocolate-bar screencast is explicit — L758: *"This time the adjustment is
initiated on the supply side — sellers see the excess demand and raise price, nominally 'to ration
available supply,' though really because they know buyers will pay more."* **Action: keep the key,
rewrite the stem to name the source** (*"In the chocolate-bar screencast, adjustment out of a
shortage is initiated on which side?"*), and attach a `watchOut` recording that the Module 4 notes
table describes the buyer-side mechanism instead. Both mechanisms are real and operate together;
papering over the disagreement would violate the corpus's own "flag rather than assume" principle.

**Findings the audit got right and this spec adopts unchanged:** the option-position and
option-length defects (§0 I1/I2, the most important finding in the whole audit); the 65/65 graph-key
verification; the `gpcloss` min-AVC precision problem; the `gelastic` axis-scale problem; the
`gmclr` tangency approximation; Q113; Q256; the near-duplicate clusters; and the zero-coverage list
in its §5.3.

### 6.2 The ledger

Buckets are **mutually exclusive** and partition all 392 rows; a row that is both graph-linked and
part of a merge cluster is counted once, in the merge.

| Bucket | Rows | Becomes | Action |
|---|---|---|---|
| **P1 — Port, rebuild options** | 276 | 276 items | Stem + key + explanation survive; option arrays rewritten to length parity; hints and step solutions authored (§6.3) |
| **P2 — Re-author as a richer type** | 64 | 64 items | 52 graph-linked rows not already in P3/P4, plus 12 numeric-flattened MCQs → numeric / hotspot / grid / multipart |
| **P3 — Merge** | 32 | 12 items | Near-duplicate clusters collapse into multipart or grid items (net −20) |
| **P4 — Fix, then port** | 5 | 5 items | Q072, Q189, Q264, Q347, Q387. (Three figure redraws are figure work, not items.) |
| **P5 — Badge as extension** | 9 | 9 items | Off-syllabus but correct; 🔶 chip, excluded from mastery unless opted in |
| **P6 — Relocate out of mastery** | 4 | 4 checklist entries | McGlasson formatting items → `x.conv` |
| **P7 — Cut** | 2 | — | Q113, Q256 |
| **Attribution / invented-example cuts** | **0** | — | Reversed by A1–A4 |
| **Rows** | **392** | | |
| **Items after migration** | | **366** | of which 357 are mastery-bearing (the 9 badged 🔶 sit outside mastery unless opted in) |

`392 − 20 (net merge) − 2 (cut) − 4 (relocated to a checklist) = 366`

### 6.3 P1 — port with option rebuild

The stems and explanations are a genuine asset. The audit's judgement is right: the explanation
strings often already contain the seed of a worked solution. Q329's is the model —
*"Two routes to it. AFC = ATC − AVC = $12 − $9 = $3, so FC = $3 × 6 = $18. Or TC − VC = $72 − $54 =
$18."* That is `solution.steps[2]` plus `solution.checks[0]`, already written.

**The mechanical process, per item.** Steps 1–4 are scriptable; 5–7 are the authoring work.

1. **Transform the row.** `[mod, topic, prompt, opts, idx, exp, graph?]` →
   envelope with `options[]` objects, `correct: true` set on `opts[idx]`, `provenance.level`
   defaulted to `source`, `meta.legacy = ["Q###"]`, `difficulty` seeded from a heuristic (contains a
   `$` or a digit → 2; contains "which of the following" and no numbers → 1) and reviewed by hand.
2. **Attach `example`.** Regex the prompt and explanation for `hats`, `$10`/`FC = $10`,
   `pizza shop`/`$20`, `barber`, `Pizza Shack`, `q* = 50`, `orange juice`, `chocolate` and set the
   chip. Module 7 items with no match are flagged for manual assignment — `example: null` is a lint
   failure in Module 7.
3. **Split the explanation into steps.** The legacy explanations are one to three sentences and
   almost always sentence-per-step already. Split on `. ` and on the words `Or `, `Two routes`,
   `And note`, `Note that`. Anything after `Or ` / `Two routes` becomes `solution.checks`, not a
   step. Anything containing `screencast`, `the reading`, `the video says`, `misstates` becomes
   `solution.watchOut`.
4. **Seed the misconception map from the existing distractors.** Every distractor that already has an
   obvious diagnosis becomes a `{"option": id}` matcher. For numeric items, run the generator's error
   transforms against the item's parameters; any transform that reproduces one of the existing
   distractor values gives you both the tag and the feedback for free.
5. **Rewrite the option array** (the only genuinely unavoidable manual step, 276 times). The rule:
   *every distractor gets the reason clause the correct answer already has.* Worked instance —
   legacy Q303:

   | | Legacy | Rebuilt |
   |---|---|---|
   | ✓ | Congestion and highway wear | Congestion and highway wear, which fall on other drivers rather than on you |
   | ✗ | Your insurance premium | An insurance premium, which the driver pays directly as a private cost |
   | ✗ | Your fuel bill | A fuel bill, which the driver pays at the pump as a private cost |
   | ✗ | Your car payment | A car payment, which the driver pays to the lender as a private cost |

   Three of the four legacy distractors began with "Your" and the answer was the only compound
   phrase — no economics required. After the rewrite the four options are 47/62/58/56 characters
   (ratio 1.32, inside the 1.6 lint), none shares an opening word with more than one other, and each
   distractor now states the private-cost idea that makes it tempting, which is also the feedback.
6. **Author the hint ladder** using the H2 = formula-sheet line / H3 = step 1 / H4 = step 2 /
   H5 = solution-minus-last-line heuristic from §2.4. For difficulty-1 items, three hints suffice.
7. **Run the lint.** Blocking: option-length ratio, opening-word repetition, correct-option-id
   distribution across the file, hint monotonicity, hint-contains-answer, `example` presence,
   misconception presence at difficulty ≥ 2.

**Throughput estimate.** Steps 1–4 run over the whole bank in one pass. Step 5 is ~4 minutes per
item, step 6 ~5 minutes; 276 items × 9 minutes ≈ 41 hours of authoring, which is the dominant single
cost in the whole rebuild and should be scheduled as such.

### 6.4 P2 — re-author into richer types

Clusters below are described whole, for readability; rows that also appear in a merge cluster (§6.5)
are counted in P3, not here.

| Legacy cluster | n | Becomes |
|---|---|---|
| `gcost` reads (Q327–Q332) | 6 | one `grid` (TC/VC/FC/AFC at Q = 6) + one `choice` on the pull effect |
| `gpcprofit` reads | 8 | `hotspot` (click q\*, click the profit rectangle) + `numeric` profit + `multipart` |
| `gpcloss` reads | 7 | **redraw first**, then `hotspot` + `multipart` shutdown |
| `gmono` reads | 8 | `hotspot` (T1) + `multipart` three-step + `numeric` DWL |
| `gmclr` reads | 6 | **redraw for exact tangency**, then `hotspot` (excess capacity: click q\*, click min-ATC) |
| `gsurplus` / `gceiling` reads | 13 | `hotspot` regions + `numeric` via G1/G2 |
| `gshift` / `gmove` reads | 10 | `shift` type with live preview |
| `gelastic` reads | 5 | **redraw on a shared axis**; keep Q383–Q386 as `numeric`, retire Q387's flatness comparison unless redrawn |
| Numeric MCQs with a computable answer | 19 | `numeric` entry, same numbers, distractors become misconception matchers |

**A conversion rule worth stating:** an MCQ whose four options are four numbers is a numeric-entry
question that has been flattened, and flattening is what created the near-duplicate clusters. If the
options are numbers and the student could produce the answer unaided, convert.

### 6.5 P3 — the merges

| Legacy | n | Merged into |
|---|---|---|
| Q327 · Q328 · Q329 · Q330 | 4 | `m7.box.g01` — one grid, four cells, one hint ladder |
| Q171 · Q331 (verbatim duplicates) | 2 | `m7.avg.c04`, one item; the graph version wins |
| Q128 · Q132 | 2 | `m6.cs.p01` — multipart CS → PS → TS, with the "they are equal here by coincidence" note |
| Q371 · Q372 | 2 | `m6.read.p01` — same structure on `gsurplus` |
| Q114 · Q115 | 2 | `m5.rev.z01` — one cloze covering both directions of the TR test |
| Q201 · Q288 | 2 | one `m8.max` item, cross-listed to `m10.cmp` via `alsoSkills` |
| Q206 · Q207 · Q208 | 3 | `m8.plb.p01` — one multipart over McGlasson's profit/breakeven/loss triple |
| Q213 · Q214 | 2 | `m8.shut.p01` (Example 6) |
| Q146 · Q147 · Q148 · Q149 | 4 | `m6.dwl.p01` — multipart traded → shortage → TS → DWL, carry-forward |
| Q166 · Q167 · Q168 | 3 | `m7.avg.g02` — Pizza Shack as a three-cell grid with the identity check |
| Q383 · Q384 · Q385 · Q386 | 4 | `m5.calc.p02` — one multipart across both panels |
| Q212 · Q215 | 2 | `m8.shut.c01` — one item stating rule and boundary together (see §6.6) |
| **Total** | **32** | **12 items** (net −20) |

Q336 and Q353 ("what is profit per unit at the profit-maximizing output?" on `gpcprofit` and
`gmono`) are **not** merged. They read as duplicates but they test genuinely different skills — the
PC firm's `P = MR` versus the monopolist's `P > MR`. Reword the monopoly one to make the contrast
explicit rather than merging them away.

### 6.6 P4 — fix, then port

| Item | Fix |
|---|---|
| **Q072** | Keep the key. Rewrite the stem to *"In the chocolate-bar screencast, adjustment out of a shortage is initiated on which side?"* and attach a `watchOut`: the Module 4 notes table gives the buyer-side mechanism ("buyers compete for scarce units, bid the price up"), and bank item Q077 follows the notes. Both are true; the two sources emphasize different halves. Flag as a live source conflict rather than silently rekeying. |
| **Q189** | Rekey. The notes and `market-structure-comparison.md` both say perfect competition has **free** entry; "easy" is Module 10's word for monopolistic competition. New stem: *"Perfect competition requires which condition on entry?"* → **free entry and exit — no barriers** ✓, with "easy entry: modest barriers, low enough that many producers can enter" as a distractor whose feedback names it as the monopolistic-competition condition. This turns a wrong item into a `m10.cmp` discrimination. |
| **Q212 + Q215** | Merge and reconcile (§6.5). One item, one explanation: at `P = AVC` the losses are equal so you are economically **indifferent**; the course's stated rule (`P ≥ AVC` → operate) resolves the tie toward producing. |
| **Q256** | **Cut.** The Fulton Fish Market finding is keyed to "imperfect information" in Q221 and to "price discrimination" here, off the same stimulus, and the phrase "price discrimination" appears nowhere in the Graddy material. Keep Q221. Replace Q256 with a `m9.pd` item built on a monopoly example the course actually gave. |
| **Q264** | Rewrite the stem to be dimension-specific: *"On the number of firms and the ease of entry, monopolistic competition most resembles —"* → perfect competition ✓. The unqualified "leans toward competition" claim is not in the sources; the notes qualify it to one dimension ("closer to perfect competition **on this dimension**") and their own wrap-up says price and output fall "between the two extremes." |
| **Q347** | **Redraw `gpcloss`** so minimum AVC sits on a labelled gridline (make it exactly $8) and ask about $7. As drawn, min AVC is $7.40 at q ≈ 2.85 — unlabelled, off-gridline, and a 3-pixel margin. The key is correct and unreadable, which is worse than wrong. |
| **Q387** | **Redraw `gelastic`** with both panels on one shared quantity axis. Currently Market A spans 100→180 in 83 px and Market B spans 100→115 in 15.6 px, so "which is flatter" is an artefact of the artist's scale choice — the exact slope-versus-elasticity confusion the item is supposed to be teaching against. If not redrawn, retire the item and keep the numeric siblings. |
| **`gmclr`** | Redraw for exact tangency; ATC currently sits ~$0.27 above demand at q\* = 5, so the firm makes a hair of a loss where the whole point is zero profit. |

### 6.7 P5 — badge as extension (9 items)

The audit's off-syllabus list is eleven rows: Q178, Q217, Q260–Q262, Q307–Q309, Q311–Q313.
**Two of them come off the list.** Q178 (specialization as the cause of falling MC) is **not**
off-syllabus — HTML L1121/L1126 teach specialization for the falling leg, and correction X13 makes
the split the defensible answer to "explain the upward-sloping portion of MC." Keep it as core
`m7.shape` content. Q217 (the firm's supply curve is MC above minimum AVC) is **not** enrichment
either — the pedagogy report identifies "where the supply curve comes from" as the biggest unclosed
loop in the course, and `m8.supply` is a new core skill built around exactly that sentence. Keep and
expand. Both rows move to P1.

That leaves **nine** genuine 🔶 extension items: Q260–Q262 (taxing a monopoly), Q307–Q309 (remedy
weaknesses), Q311–Q313 (disclosure theory).

### 6.8 P6 — relocate out of mastery (4 items)

Q051, Q052, Q056, Q059 test McGlasson's graded formatting rules (subscript notation, always label
axes, the flowchart requirement, the "gray area"). They are legitimately examinable and they are not
economics. Inside the adaptive engine they dilute `m3.conv` accuracy and make a student look
proficient at supply when they have memorized a labelling convention. They move to the `x.conv`
checklist, which is reviewable and tickable and does not feed the mastery percentage.

### 6.9 What must be carried forward deliberately

- **The five source-corrections the bank already handles well:** Q029 (non-income → non-price),
  Q069 + Q147 (with `$5,000` **as a distractor**), Q123 + Q124 (the two elasticity key errors),
  Q186 (the $8-vs-$7 haircut ATC), Q179 (Clifford's loose attribution). Using the source's wrong
  figure as a distractor is exactly right, and §5's T4/T5/T9 replicate the pattern.
- **The `gmono` distractor design.** Q351 offers $34 (the demand intercept) and $10 (the MR = MC
  value) — the two errors the notes name as the standard traps. This is the best-designed item in
  the bank and it becomes `gen.mono`'s error model wholesale.
- **The three-step and four-step method items** (Q079–Q081, Q239–Q241) map directly onto the `order`
  type.
- **The 65 verified graph keys.** All 65 reproject correctly against the SVG geometry. The keys
  survive the re-authoring; only the item type changes.

---

## 7. Target counts

### 7.1 What "credible mastery" requires per skill

A mastery decision made from three items is noise. The floor:

| Requirement | Value |
|---|---|
| Minimum items per skill | **6**, or **4 static + one generator** with ≥ 30 clean variants |
| Difficulty spread per skill | at least one each at difficulty 1, 2, 3 |
| Items at difficulty 2 (mastery-bearing) | ≥ 3, so a 4-in-a-row streak goal is reachable without repeats |
| Item-type spread per skill | ≥ 2 distinct answer types; MCQ-only skills fail lint |
| Trap coverage | every skill owning a T-item ships it as a seeded diagnostic |
| Generator requirement | any skill whose core is a calculation **must** have a generator |

Rationale for "≥ 3 at difficulty 2": the mastery ladder promotes on *4 correct in a row at
difficulty 2*, and a pool of 3 means the streak is partly a memory test. Six distinct core items
makes the fourth consecutive correct answer evidence about the skill.

### 7.2 Tier targets

| Tier | Ship-1 | Ship-2 | Definition |
|---|---|---|---|
| ⬛ Core | 7 (9 for the five flagship skills) | 11–13 | The course breaks without it |
| ◧ Support | 5–6 | 8–9 | Likely tested, cheap to build |
| ◇ Recall / meta / 🔶 badged | 4 | 6 | Definitions, conventions, extensions |

Flagship skills at 9/13: `m6.dwl`, `m8.shut`, `m9.step`, `m9.mr`, `m11.pub`. Each is the payoff of
its module and each is currently under- or un-covered.

### 7.3 Per-unit totals

`Legacy` = items surviving migration (§6.2, sums to 366).

| Unit | Skills (⬛/◧/◇) | Legacy | Ship-1 | Ship-2 | Net new at Ship-1 |
|---|---|---|---|---|---|
| U0 Reading graphs | 2 (2/0/0) | 0 | 14 | 22 | **+14** |
| U2 Demand | 7 (3/4/0) | 33 | 41 | 65 | +8 |
| U3 Supply | 5 (3/1/1) | 25 | 30 | 47 | +5 |
| U4 Equilibrium | 6 (4/2/0) | 35 | 38 | 60 | +3 |
| U5 Elasticity | 9 (5/3/1) | 37 | 54 | 85 | +17 |
| U6 Surplus & DWL | 9 (6/2/1) | 41 | 56 | 88 | +15 |
| U7 Short-run costs | 11 (6/3/2) | 38 | 65 | 102 | **+27** |
| U8 Perfect competition | 12 (8/3/1) | 53 | 75 | 118 | +22 |
| U9 Monopoly | 12 (8/3/1) | 47 | 75 | 118 | **+28** |
| U10 Monopolistic competition | 7 (3/4/0) | 34 | 41 | 65 | +7 |
| U11 Market failure | 9 (6/2/1) | 23 | 56 | 88 | **+33** |
| U12 Extensions 🔶 | 1 (0/0/1) | 0 | 4 | 6 | +4 |
| **Total** | **90 (54/27/9)** | **366** | **549** | **864** | **+183** |

Plus **17 generators ≈ 2,000 clean variants**, and 3 non-mastery checklists (`x.conv` 8 drills,
`x.corr` 20 correction cards, `x.open` 20 tracked items).

**Effective practice volume at Ship-1:** 549 static items + ~2,000 generated variants. A student
grinding any calculation skill will not repeat a variant inside a session.

### 7.4 Where the 183 new Ship-1 items go

| Area | Items | Why |
|---|---|---|
| Public goods, free rider, common resources, tragedy of the commons (`m11.pub`, `m11.cr`, `m11.club`) | 20 | An entire developed section of the notes — a 2×2, a three-row table, a worked $10 billion example, a named theorem, a solutions list — with **zero** legacy coverage |
| Positive externalities and the patent exception (`m11.pos`, `m11.pigou`) | 14 | ⭐ in the notes; "the reading explicitly asks you to distinguish these" |
| Marginal product, diminishing returns, the MC = W/MP bridge (`m7.prod`, `m7.bridge`) | 13 | The glossary defines diminishing returns as "why MC falls then rises" and neither source ever defines marginal product — yet a legacy item keys to it |
| Monopoly: is it bad, the price-maker constraint, monopoly DWL, natural-monopoly regulation (`m9.bad`, `m9.constraint`, `m9.dwl`, `m9.reg`) | 29 | Two objections, the innovation debate, and the whole regulation capstone: zero coverage |
| Economic vs. accounting profit, firm supply, sunk cost, market vs. firm diagram (`m8.econ`, `m8.supply`, `m8.sunk`, `m8.diag`) | 25 | `accounting profit`, `implicit`, `sunk` all return zero hits in the legacy bank |
| Elasticity extremes, elasticity along a line, TR maximum (`m5.ext`, `m5.along`) | 17 | "Perfectly inelastic" appears in the entire 332 KB legacy file **only as an MCQ distractor** |
| Reading a curve two ways; the three area shapes (`m0.read`, `m0.area`) | 14 | Prerequisites that Modules 6 and 11 silently assume |
| Allocative vs. productive efficiency, DWL generalized, tax incidence (`m6.eff2`, `m6.dwltax`, `m6.inc`) | 12 | "Productive efficiency" appears zero times in either source, yet the comparison table has an efficiency row |
| LRATC and economies of scale (`m7.lrac`) | 6 | Load-bearing for natural monopoly and for the PC long-run result |
| Thickening `m2.dq`, `m4.both`, `m6.ps`, `m10.cap`, `m9.eff` from 3 each | 18 | Each is a ⭐ or a module payoff sitting at 3 items |
| Clifford's FC = $10 table, the box method, cross-contamination drill | 9 | The course's own practice problem, previously untested |
| Course-anchored diagrams and the hats-market figure | 6 | The canonical worked example currently has no diagram of its own |
| **Total** | **183** | |

Reconciliation with the audit's "80–90 new items": that estimate holds the skill set fixed at the
legacy 63 topics. This spec adds 27 skills from the pedagogy report, and the difference is almost
entirely those skills' floors — Modules 7, 9 and 11 alone account for 88 of the 183.

### 7.5 Assessment draws

| Instrument | Draw |
|---|---|
| Practice round | 7 items from one skill, ≥ 2 at difficulty 1 on the first round; adaptive after |
| Streak goal | "5 in a row" at difficulty 2, no hints, to move Proficient → Mastered |
| Skill quiz | 6 items, one per difficulty-2 item family, no repeats within 24 h |
| Unit test | 14–18 items spanning every skill in the unit at difficulty 2–3, including that unit's T-items; 🔶 skills excluded |
| Course challenge | 30 items across all units, weighted by unit item count, drawn only from skills already at Familiar or better, ≥ 8 must be generated variants the student has not seen |
| Corrections review | the 20 `x.corr` cards, in the fixed four-part shape, marked as met/unmet from practice history |

### 7.6 Build order

1. Schema, `emk` parser, and the four graders that cover 80% of items (`choice`, `multi`, `numeric`,
   `cloze`). Migrate P1's 276 items through steps 1–4 of §6.3 mechanically.
2. Figures: the transform registry, plus the three redraws (`gpcloss`, `gelastic`, `gmclr`). Then
   `hotspot`, and P2's 52 graph re-authorings.
3. Generators G1, G2, G3, G8, G9, G10 — the six that cover the calculation core of Modules 6–9.
4. `grid`, `multipart`, `shift`, `order`, `bin`; the 12 merges; the 22 trap items.
5. The 183 new items, Module 11 first (it has the largest gap and the shortest dependency chain),
   then Module 7's product-cost bridge, then Module 9's second half.
6. Remaining generators, Ship-2 depth, `x.conv` / `x.corr` / `x.open`.
