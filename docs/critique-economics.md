I've verified every worked number, formula, generator and diagram against the notes, the legacy HTML source, and independent computation. Here are the findings.

---

# Economics Fact-Check: `design-curriculum.md`, `design-exercises.md`, `design-widgets.md`

**Method.** All 20 files under `/Users/Suro/Downloads/econ-notes/` read in full; the legacy prose (lines 1–2274 of `/Users/Suro/Economics/site/legacy-reference.html`) and the `GRAPHS`/`BANK` payloads re-parsed; every stated market equilibrium, surplus figure, cost table, elasticity, monopoly geometry, externality wedge and generator formula recomputed independently. The `gmono` and `gmclr` SVG path data were decoded back to their underlying curve equations.

**Headline.** The numeric spines are in unusually good shape — the hats market, `FIRM.pc`, `FIRM.mono`, the Clifford table, the W16 tangency and the G1/G2/G15/G17 generators all verify exactly. There are **4 substantive economics errors**, **5 arithmetic/model errors that would publish wrong answers**, **6 course-fidelity problems**, and **5 widgets with a stated model that does not work at its own stated limits**.

---

## 1. Statements of economic theory that are wrong or imprecise

### ★ E1 — "A sole supplier faces inelastic demand" is false, and the spec contradicts itself about it
**Where:** `design-curriculum.md` L503 (Lesson 2-04 §2); `design-widgets.md` L1420 (§5 register, "fifth card badged"); source is legacy HTML L894.

The card reads: *"A fifth the course reading adds: competitive dynamics. Sole supplier → inelastic demand; competitive market → elastic demand."*

This is wrong as stated. A profit-maximizing monopolist **always operates on the elastic portion** of its demand curve. Since `MR = P(1 − 1/|Ed|)` and `MC > 0`, `MR = MC` forces `|Ed| > 1`. The spec's own monopoly figure proves it: on `D: P = 20 − 0.01Q` at `Q* = 600`, `|Ed| = 100 × 14/600 = 2.33`, and `MR = 14(1 − 1/2.33) = $8 = MC` ✓.

The spec then states the correct version 200 lines later and never notices the collision:
- L1115 (Lesson 5-09 §6): *"a monopolist never operates on the inelastic half of its demand curve."*
- L535 (Lesson 2-05 §6): *"TR peaks exactly where MR = 0."*

**Correction.** The defensible claim is about the **firm's** demand curve, not the market's: an individual firm in a competitive market faces demand that is *more elastic* (perfectly elastic in PC) than the market demand curve a monopolist faces. Never "inelastic" in absolute terms. This card must move out of the "badged extension" bucket and into the **Correction Card** set (it is a source error of the same species as CC-8's revenue/profit confusion), with the exam guidance: *the reading counts five; the fifth is misstated; if asked, say the monopolist's demand is **less elastic than an individual competitive firm's**, and never that it is inelastic.*

### E2 — "Margin doubles at the same market price" — false
**Where:** `design-curriculum.md` L237 (Lesson 1-06, worked example 2).

*"100 units/hr at $100 = $1/unit; new tech → 200 units/hr for the same $100 = $0.50/unit; margin doubles at the same market price → right."*

Unit cost halving from $1.00 to $0.50 does **not** double the margin. Margin = `P − AVC`, so it rises by exactly **$0.50 per unit** at any price. The ratio `(P − 0.50)/(P − 1.00) = 2` only at `P = $1.50`. At `P = $2` the margin goes $1.00 → $1.50 (a 50% rise); at `P = $5` it goes $4.00 → $4.50 (12.5%).

**Correction:** *"Unit cost halves from $1.00 to $0.50, so at every price the per-unit margin rises by 50 cents. Higher profit at every price ⇒ more supplied at every price ⇒ shift right."* The margin claim is also unnecessary — the notes' chain (cost ↓ → profit ↑ → incentive ↑ → supply ↑) carries the example without it.

### E3 — `(MC − ATC)·Q = −FC` is stated as a general identity; it holds only for constant MC
**Where:** `design-widgets.md` L1239–1240 (W18): *"the subsidy required at marginal-cost pricing equals the fixed cost, exactly, every time — because `(MC − ATC)·Q = −FC` identically. The widget prints that identity."*

Loss at `P = MC` is `(ATC − MC)Q = TC − MC·Q = FC + VC − MC·Q`, which equals `FC` **iff `VC = MC·Q`, i.e. iff `AVC = MC`, i.e. iff marginal cost is constant.** W18's `MC = $8` is constant, so it is true there. It is false for the site's own other firm: on `FIRM.pc`, at `P = MC` with `q = 12` the loss is `$0`, not `$40`.

**Correction:** print it as *"because marginal cost here is constant, average variable cost equals it, so the whole shortfall is the fixed cost"* — and add the counter-case, since W12 (same site, same student) has a U-shaped MC where the identity fails.

### E4 — "Exact halving of output" attributed to MR's slope alone
**Where:** `design-widgets.md` L1097 (W15): *"The exact halving of output (600 vs 1,200) is called out as a consequence of `MR` having twice demand's slope."*

Twice-the-slope is necessary but not sufficient; the halving also requires **horizontal MC**. With upward-sloping MC the monopoly quantity is strictly more than half the competitive quantity. Verify on the site's own `gmono` figure: `D = 34 − 2Q`, `MC = 1 + 1.5Q` → monopoly `Q* = 6`, competitive `Q = 9.43`. That is 64%, not 50%.

Left as written this manufactures the misconception "monopoly always produces half of PC output," which W14's fixed-MC and W12's rising-MC diagrams will then contradict.

### E5 — "The $6 ceiling pushes the market into the inelastic region" — imprecise, three places
**Where:** `design-curriculum.md` L484 (2-03 §5); `design-exercises.md` L1636 (G6); L2146 (T7).

`|Ed| = 0.50` is the elasticity at the point `(6,000, $6)` **on the demand curve** — a point the market never reaches. Under the ceiling only **2,000** hats trade, and `|Ed|` at `Q = 2,000` is **3.50**, firmly elastic. As written a student will conclude the rationed market is operating inelastically.

**Correction:** *"At the $6 ceiling price, the corresponding point on the demand curve is `Q = 6,000`, where `|Ed| = 0.50` — inelastic. Note that trade is rationed to 2,000, which is a different point on the same curve where `|Ed| = 3.50`."*

### E6 — "Overproduction"/"underproduction" as aliases for surplus/shortage
**Where:** `design-curriculum.md` L303 (1-08 §1); echoed in `design-widgets.md` L613 (W05 readout `Aliases: excess supply, overproduction`).

Harmless in Unit 1, but Unit 6 uses **overproduction** in the precise efficiency sense (market Q above the efficient Q). Worse, the alias points the wrong way under a binding floor: sellers *offer* `QS`, but the quantity actually traded is `QD`, which is **below** `Q*` — the intervention causes under-trading, not over-production. Keep *excess supply / excess demand* and drop the other pair, or restrict them to Unit 6.

---

## 2. Formulas, worked numbers, generators and graph descriptions that produce wrong results

### ★ E7 — `gen.mono` models the `gmono` diagram's MC as constant. Two published answers are wrong.
**Where:** `design-exercises.md` L1718–1756 (G10) and L2291 (T16). Also `design-widgets.md`'s W14 inherits the same MR-below-demand framing but with its own (internally sound) parameters.

I decoded the legacy `gmono` SVG path data back to its curves:

| Curve | Actual equation (from the SVG) |
|---|---|
| D | `P = 34 − 2Q` ✓ matches spec |
| MR | `P = 34 − 4Q` ✓ matches spec |
| **MC** | **`P = 1 + 1.5Q`** — upward-sloping, *not* constant |
| ATC | U-shaped, minimum **$13 at Q ≈ 7.9** |

`MC(6) = 1 + 1.5(6) = $10`, which is where the spec's `m = 10` came from — but it is MC *at Q = 6*, not MC everywhere. Consequences:

| Spec claim (L1730, L1736, L2291) | Correct value |
|---|---|
| `Qc = (a − m)/b = 12` | **`Qc = 9.4286`** (solve `34 − 2Q = 1 + 1.5Q`) |
| `DWL = ½ × 12 × 6 = $36` | **`DWL = ½ × 3.4286 × 12 = $20.57`** |
| — | at `Q = 12`, `D = $10` but `MC = $19`: Q = 12 is far *past* the competitive point |

`Q* = 6` and `P* = $22` survive only by coincidence, because `MC(6)` happens to equal 10.

**The model is also self-refuting.** Under constant `MC = $10` with `ATC(6) = $14`, we get `FC = $24` and `ATC = 10 + 24/Q`, which is **strictly decreasing — it has no minimum and MC never crosses it.** Yet the same generator publishes `q-at-min-atc ≈ 7.8` as a distractor (L1749) and Example 2 registers a `min-atc` near-miss at `(7.8, 13)` with T2 feedback *"You went to where MC crosses ATC"* (L545, L576). Under its own stated model that point does not exist. (`10 + 24/7.8 = 13.08`, which is why the y-value looks plausible — but it is a falling ATC, not a minimum.)

**Fix:** change G10's model to `MC = m₀ + m₁Q` and derive `Qc` from `a − bQ = m₀ + m₁Q ⇒ Qc = (a − m₀)/(b + m₁)`, and `DWL = ½(Qc − Q*)(P* − MC(Q*))`. Keep the constant-MC closed forms only for W14/W15's `FIRM.mono`, where `MC = $8` genuinely is constant. Recompute T16's stated `$36`.

### ★ E8 — W13's N = 120 row is not an equilibrium
**Where:** `design-widgets.md` L987.

| | Spec | Correct (solving `MC(q) = 22 − 0.01·N·q` on `FIRM.pc`) |
|---|---|---|
| Firm q | 10.88 | **11.036** |
| Market Q | 1,306 | **1,324** |
| Market P | $8.94 | **$8.76** |
| Firm profit | −$11.30 | **−$14.33** |

The spec's own numbers are mutually inconsistent: at `q = 10.88`, `MC = $8.575`, which is *below* the stated price of $8.944, so the firm would expand. The N = 60 / 80 / 100 rows are all exact — only the 120 row is wrong, which suggests it was interpolated rather than solved.

### E9 — W05's chocolate adjustment sequence: prices don't match the surpluses, and the terminus is unreachable
**Where:** `design-widgets.md` L619.

*"Stepping from $1.60 gives $1.44 → $1.30 → $1.24 → $1.20 with the surplus shrinking 200 → 120 → 72 → 43 → 0."*

With `surplus(P) = 500P − 600` and a 40%-of-gap rule:

| Step | Spec price | Correct price | Surplus |
|---|---|---|---|
| 0 | $1.60 | $1.60 | 200 ✓ |
| 1 | $1.44 | $1.44 ✓ | 120 ✓ |
| 2 | **$1.30** | **$1.344** | 72 ✓ |
| 3 | **$1.24** | **$1.2864** | 43.2 ✓ |
| 4 | **$1.20 / surplus 0** | **$1.2518** | **25.9 — never reaches 0** |

The surplus sequence is right; the price sequence after step 1 is not. And a constant-fraction rule converges asymptotically — it never lands on $1.20, so a "Jump to equilibrium" button is required rather than implied. Separately, the keyboard spec sets the range step to **$0.05**, which cannot represent $1.344 or $1.2864 at all.

### E10 — Same scenario, two incompatible parameter sets (violates the specs' own R4)
**Where:** `design-widgets.md` L336 (`MARKET.steel`) and L1172 (W17) vs `design-exercises.md` L1913 (G15).

| | W17 / `MARKET.steel` | G15 "steel" |
|---|---|---|
| Demand | `P = 20 − 0.01Q` | `P = 30 − 0.01Q` |
| Private supply | `P = 4 + 0.01Q` | `P = 6 + 0.01Q` |
| `Q_market` | 800 | 1,200 |
| `Q_efficient` (e = $4) | 600 | 1,000 |
| DWL | $400 | $400 |

Both are internally correct (I verified each), and both label themselves the steel-mill case. A student meets `800 → 600` in the widget and `1,200 → 1,000` in the exercise, with an identical DWL — the exact "answers that look almost right" failure mode the notes warn about and R4 forbids. Pick one; the widget's is the better choice because `MARKET.steel` is already declared as a canonical parameter set.

### E11 — T10 is a single-select item with two correct options
**Where:** `design-exercises.md` L2183–2194.

Stem: *"At `P* = $10` in the hats market, which statement is correct?"* Options include `QD = QS = 4,000 hats` ✓ and *"consumer surplus equals producer surplus"* — which the spec's own feedback concedes *"here it happens to be **true** — both are $16,000."* Marking a true statement wrong on a "which statement is correct" stem is indefensible, and it is precisely the kind of item that teaches students to distrust the grader.

**Fix:** rewrite the stem to *"which statement is true **of equilibrium in general**?"*, or change the distractor to *"consumer surplus must equal producer surplus"* (false as stated), and keep the coincidence note as post-grading feedback.

### E12 — W09's `|Ed| at equilibrium 1.25` under a $4 tax
**Where:** `design-widgets.md` L793.

The readout block is the `t = $4` state, where the market sits at `Q = 3,000`, `P_buyer = $12`. Elasticity there is `−500 × 12/3000 = **−2.00**`, not 1.25. If the label means the *pre-tax* equilibrium, say so (`|Ed| at the untaxed equilibrium`); otherwise it will be read as a live readout that is wrong at every `t > 0`.

### E13 — Three specs disagree about whether `MP = 75/45` is derivable
**Where:** `design-widgets.md` L835 (W10 preset 3: *"the widget reports MP = 75/45 = 1.67 units per worker at that row"*); `design-curriculum.md` L778 (4-02 §7: *"MP = 5/3 units per worker"*); `design-exercises.md` L2002 (G17: *"`TC = $1,300` and `MC = $45` **cannot be placed on any row**"*).

The arithmetic is sound in all three (`MC = W/MP ⇒ MP = 75/45 = 5/3`) and does **not** require knowing which row it sits on — G17 is over-restrictive. But the widget's phrasing *"at that row"* does assert a row placement, which G17 correctly says is unsupported. Reconcile: keep the derivation, drop the row claim (*"wherever MC = $45 occurs, marginal product there is 5/3 units per worker"*), and keep G17's `x.open` flag on the rest of the table.

---

## 3. Places the spec "corrects" the course in a way that could cost marks

### ★ E14 — CC-6's "MC from $20 to $14" is not an error, and the two specs disagree about it
**Where:** `design-curriculum.md` §9 CC-6 (*"the MC figures don't match the underlying math"* → *"re-derive the MC values"*, drilled by a mandatory `spot-the-error` item) vs `design-exercises.md` L1534 (G3 second seed: *"the narration's '$20 to $14' is the actual MC sequence, not an arithmetic error"*) and L2336 (T22 bins *"MC of $14 between units 1 and 2"* as a legitimate pizza-shop figure).

The exercises spec is right. The legacy site carries the full pizza-shop table at L1168–1177:

| Q | VC | FC | TC | MC |
|---|----|----|----|----|
| 1 | 20 | 20 | 40 | **20** |
| 2 | 34 | 20 | 54 | **14** |

`MC(1) = 40 − 20 = $20`; `MC(2) = 54 − 40 = $14`. *"Marginal cost goes from $20 to $14 between the first and second units"* is **exactly correct**. The confusion is downstream: the legacy site's own correction note (L1984) misreads the narration as describing one unit's MC "as a range," and the notes' `source-corrections.md` inherited that misreading.

**This is a fidelity problem in both directions.** The site must not silently delete the correction (R2), but it must also not drill a `spot-the-error` item asserting that a correct statement is wrong. Rewrite CC-6 as a **three-layer card**: (a) the notes and the legacy site both flag this as an error; (b) it is not one — here is the table; (c) the real Module 7 transcript errors are "ABC"→AVC and "asmtote"→asymptote, which *are* genuine and stay in the card. Then move the `spot-the-error` drill onto those two.

### E15 — The "specialisation vs. diminishing returns" split never tells the student the course's own single-cause answer
**Where:** `design-curriculum.md` L829–832 (4-04 §3–4, CC-7); `design-widgets.md` L892–896 (W11).

Both correctly say diminishing returns explains only the rising leg, and both correctly say the rising-leg question keys to diminishing returns. Neither says what to write when the question is **"Why is MC U-shaped?"** — and that is the form the course actually uses. The notes' own Module 7 file states it flatly: *"**MC** — always goes **down then up**, because of the **law of diminishing marginal returns**."* A student drilled only on the split will reject the single-cause option the course keys as correct.

**Add to CC-7:** *"If the question asks about the U-shape as a whole and offers 'the law of diminishing marginal returns,' that is the keyed answer — Clifford's phrasing, and the notes'. The split is the more precise version and is what you write when asked to explain either leg specifically."*

### E16 — W03's seventh bin for "government regulation" trains a response with no exam analogue
**Where:** `design-widgets.md` L529–531.

Routing "government regulation" to a bin labelled *"the course says two different things"* is honest about the conflict but wrong as a drill: on an exam following the Module 4 equilibrium screencast — which lists government regulation among the supply determinants — the keyed answer is **supply shifts left**. A student who has been trained to file it in a special bin has no exam behaviour to fall back on.

`design-curriculum.md` L253 handles this correctly (*"Both are defensible; know that the lists differ so a mismatch doesn't read as an error"*). Align the widget: **accept "Supply shifts left" as correct**, and surface the conflict as a post-grading note rather than as a bin.

### E17 — W10 discards a real course table it believes is missing
**Where:** `design-widgets.md` L831–833: *"Pizza shop, FC = $20 — FC is the only figure the notes preserve, so this preset ships with the VC column **empty**."*

The full table exists in the legacy site (VC = 20, 34, 50, 80; TC = 40, 54, 70, 100) and `design-exercises.md` G3 already uses it as its second canonical seed. Shipping an empty column suppresses course content the student was actually taught, and it is what led to the CC-6 confusion above. Load the real table; keep the blank-fill mode as an *exercise* variant.

### E18 — Positive externalities are modelled on opposite sides of the market in different specs
**Where:** `design-widgets.md` L1191 (W17: *"subsidy shifts supply down; the market under-produces"*) vs `design-curriculum.md` L1300 (6-02 §6: *"Social **benefit** sits **above** private demand"*) and `design-exercises.md` L1918 (G15: *"social *benefit* above private demand by `e`"*).

Two different (both legitimate) models: a positive **production** externality lowers social cost below private cost; a positive **consumption** externality raises social benefit above private demand. They produce different diagrams for the same skill `fail.positive-externality`.

The notes' examples decide it: **education and inoculations are consumption externalities** (MSB above D), and only Silicon Valley clustering is a production one. Standardise on the demand-side mirror (2 of 3 specs already use it), and make W17's toggle move the *benefit* curve above D while still shifting supply down by the subsidy as the remedy.

### E19 — W05 attributes a 40%-of-gap rule to the source's "2%, then 5%, then 10%"
**Where:** `design-widgets.md` L605, L619–620.

The source (legacy L757) describes **increasing** percentage cuts. A constant 40%-of-gap rule produces **decreasing absolute** cuts ($0.16, $0.096, $0.058…). The widget cites the quote as if the rule implemented it. Either implement the stated 2/5/10 ladder, or keep the 40% rule and label it as the site's own smoothing (`BEYOND THE COURSE`) with the source's ladder shown separately.

### E20 — T1's MCQ fallback mixes Diagram A and Diagram B
**Where:** `design-exercises.md` L2060: *"options $12 / $19 / $30 / $22 on a `Q = 300, MC = $12, ATC = $19, D = $30` diagram."*

`Q = 300` is **Diagram A**'s MR = MC quantity; `P = $30` is **Diagram B**'s price. The notes state the rule explicitly — *"Never carry numerical values between different graph problems"* — and the spec's own R4 and T21 enforce it. Rebuild the fallback on one diagram, or drop it (the hotspot is the primary anyway).

### E21 — A constructive note: 5-03 §7's ambiguity *is* resolvable, and resolving it strengthens the flag
**Where:** `design-curriculum.md` L957.

The spec says *"The course calls the tied figure 'profit per unit'; on the numbers given it is almost certainly *total* profit. Flag the ambiguity rather than resolving it silently."* Good instinct — and the arithmetic settles it. Under the per-unit reading, profit/unit = $4 at both Q = 3 and Q = 4 means `ATC = P − 4 = $1` at both, so `TC(3) = $3`, `TC(4) = $4`, and `MC(4) = $1` — contradicting the source's own *"MR = MC = $5 at Q = 4"* (legacy L1258). Under the total-profit reading: `TC(3) = $11`, `TC(4) = $16`, `MC(4) = $5` ✓ consistent. **The per-unit reading is arithmetically impossible.** Say so on the card; a demonstrated contradiction is far more useful to the student than "probably."

---

## 4. Widgets whose stated economics does not actually work

### ★ E22 — W07's elasticity model divides by zero at one stated endpoint and cannot represent the other
**Where:** `design-widgets.md` L666–668, L697, L710.

The widget declares *"a slope slider that rotates demand about the equilibrium point, with hard stops at **perfectly elastic (horizontal)** and **perfectly inelastic (vertical)**"*, and its readout formula is `Ed = −(1/b)(P/Q) = −P/(bQ)`.

- **Perfectly elastic stop:** horizontal ⇒ `b = 0` ⇒ `Ed = −P/0`. Division by zero; the readout emits `-Infinity` or `NaN`.
- **Perfectly inelastic stop:** vertical requires `b = ∞`, which the plot engine's declared curve form `plot.line({kind:'linear', a, b, sign})` (`P = a − bQ`) cannot represent at all.
- **Point handle:** a native range over `Q` starting at 0 gives `Ed = −18/(0.002 × 0)` at the left end.

**Fix:** (a) special-case both limits in `econ.js` and render the strings `|Ed| → ∞ (perfectly elastic)` and `|Ed| = 0 (perfectly inelastic)` rather than computing them; (b) add a `kind:'vertical'` curve form (or parameterise by angle θ and use the `Q = k(a − P)` form, where perfectly inelastic is `k = 0`); (c) clamp the point handle to `Q ∈ [100, 8900]`.

### E23 — W12's `$10` snap and "breakeven at $10" are silently invalidated by its own FC slider
**Where:** `design-widgets.md` L916, L932, L950.

The widget offers a fixed-cost slider `$0 → $80` and simultaneously snaps the price handle at `$10.00` and `$6.11`, calling them *"the two thresholds a student must memorise."* Min AVC is FC-independent, so `$6.11` is safe. Min ATC is not:

| FC | Breakeven price (min ATC) | Shutdown price (min AVC) |
|---|---|---|
| $0 | **$6.11** at q = 8 | $6.11 |
| $20 | **$8.23** at q = 10.58 | $6.11 |
| **$40** | **$10.00** at q = 12 | $6.11 |
| $60 | **$11.59** at q = 13.06 | $6.11 |
| $80 | **$13.08** at q = 13.93 | $6.11 |

At `FC = 0` the two thresholds **coincide** and the "operate at a loss" band vanishes entirely — a degenerate state the widget's four-state status chip has no case for. Make the `$10` snap a computed `minATC(FC)` snap, retitle the readout *breakeven price*, and either exclude `FC = 0` or add an explicit fifth state for it.

### E24 — G10's `q-at-min-atc` distractor cannot exist under G10's own model
Covered in E7; restated here because it is a *widget/figure* failure as much as a generator one. If `gmono` is redrawn to match a constant-MC model, the T2 trap (*"the MC–ATC intersection is the profit-maximizing quantity"*) — one of the three recurring traps the Module 9 notes name explicitly — loses its geometry on that figure. Keep the rising MC and fix the algebra, not the other way round.

### E25 — W08 never names the floor-mode surplus "unemployment"
**Where:** `design-widgets.md` L722, L731.

Floor mode *"relabels the axes to wage and hours of labour"* and reports a $14-floor mirror (traded 2,000, CS $4,000, PS $20,000, DWL $8,000 — all verified correct). But the notes' ⭐ point for Module 6 is that in a labour market **the surplus is unemployment**: `QS − QD = 6,000 − 2,000 = 4,000`. The widget computes that gap and never labels it. `gen.ceiling`'s floor variant does (`design-exercises.md` L1503); the widget should match, since it is the one the student will be looking at.

### E26 — W17's `Market Q` label is ambiguous at the optimum
**Where:** `design-widgets.md` L1181: readout reads `Market Q 600 · Efficient Q 600 · Overproduction 0`.

Arithmetically correct at `t = e = $4`. But "Market Q" is being used for the *post-tax* quantity while "Efficient Q" is the untaxed social optimum, so at `t = 0` the two labels describe genuinely different concepts and at `t = e` they collide. Rename to `Quantity traded` / `Efficient quantity` so the student can read the convergence rather than having to infer it.

---

## Verified correct — do not touch

For the record, everything below was recomputed independently and is exact:

- **Hats spine** (`P = 18 − 0.002Q` / `P = 2 + 0.002Q`): `P* = $10`, `Q* = 4,000`, CS/PS/TS `$16k/$16k/$32k`; `$6` ceiling → QS 2,000, QD 6,000, shortage 4,000, WTP $14, CS $20,000, PS $4,000, DWL $8,000; `$14` floor → the exact mirror; forgone-gains route to $8,000; the `½bh` trap value of $12,000. Point elasticities 3.50/1.25/1.00/0.50 and TR $40,000/$40,500/$36,000. All ✓.
- **Chocolate market**: `P* = $1.20`, `Q* = 300`; $1.60 → 200/400; $0.80 → 400/200; the shortage-of-100 exercise answer `$1.00` (350/250). ✓
- **`FIRM.pc`** (`α = 5/144, β = 5/9, γ = 25/3, FC = 40`): `min AVC = 55/9 = $6.111 at q = 8` and `min ATC = $10.00 at q = 12`, both with `MC` crossing **exactly** at the minimum analytically; `β² = 0.3086 < 3αγ = 0.8681` ⇒ `MC > 0 ∀q`; every W12 row ($14/$10/$8/$6.11/$5.50) including the $17.57 fixed-cost contribution. ✓
- **Entry/exit** at N = 60, 80, 100 (`$13.50/850/$45.96`, `$11.56/1,044/$19.61`, `$10.00/1,200/$0.00`). ✓ Only N = 120 is wrong (E8).
- **`FIRM.mono`**: `Q* 600 / P* $14 / ATC $10 / profit $2,400 / TR $8,400 / TC $6,000`; CS ledger `$7,200 = $1,800 + $3,600 + $1,800` balancing at every λ; average-cost pricing `Q = 1,089.9, P = $9.10, DWL = $60.61`; marginal-cost pricing loss `−$1,200 = −FC`. ✓
- **W16 monopolistic competition** — the standout. `|dATC/dq|` at `q = 9` is `0.424383`, and the declared demand slope is `0.4244`. That is **genuine analytic tangency**, not an eyeballed drawing: `MR(9) = MC(9) = $6.771` and `P(9) = ATC(9) = $10.590` simultaneously, with excess capacity `12 − 9 = 3` and a cost penalty of exactly `$0.59`. Short run at `a = 18` also exact (`q = 10.97, P = $13.34, ATC = $10.06, profit $35.99`). ✓
- **Tax wedge** `Q = 4,000 − 250t`, `P_b = 10 + 0.5t`, `DWL = 125t²`, revenue-maximising `t = $8` → `$16,000`; incidence `bD/(bD+bS)` giving 80/20/50. ✓
- **Clifford's table** and the clean-row filter — the `TC % Q === 0` rule really does select the cells Clifford works (a genuinely elegant validation; the only over-claim is "precisely," since AVC(1) and AFC(1) are clean but unworked).
- **G1, G2, G5, G11, G13, G14, G15, G16, G17** — every formula and every worked instance verifies, including G17's `MC = W/MP` table where `MC(L=3) = AVC(L=3) = $12` lands the MC–AVC crossing exactly at the AVC minimum.
- **Barbershop** `MC = ΔVC/ΔQ = $240/40 = $6 > AVC $5` (curriculum 4-04 §10) — correct, and consistent with `$80/barber` and 2→5 barbers.
- **Pizza Shack** (`$1,600 + $2,400 = $4,000` at 800 → ATC $5, AVC $3, AFC $2) and the `$100 × 100M = $10bn` defence example. ✓
- **A1–A4 adjudications** in `design-exercises.md` §6.1 — I re-checked all eight prose citations (L656, L757, L758, L779, L1112, L1202, L1209, L1211, L1313). Every one is present as claimed. A4's handling of Q072 (surface the source-vs-source conflict rather than rekey) is the correct call.

---

## Appendix — non-economics inconsistencies worth resolving before build

1. **Three incompatible skill-ID namespaces.** `design-curriculum.md` uses 76 dotted-English ids (`demand.law-and-language`); `design-exercises.md` uses 90 ids in `m<module>.<slug>` form (`m2.dq`); `design-widgets.md` uses the latter. No mapping exists in any of the three. Nothing can be wired until one wins.
2. **Item totals disagree.** Curriculum §8.4: 392 → **580**. Exercises §7: 366 migrated + 183 new = **549** Ship-1, 864 Ship-2. `366 + 188 = 554 ≠ 580`.
3. **Coordinate-order convention.** `design-curriculum.md` L1114 writes *"Draw MR from ($18, 0) to (0, 4,500)"* — `(P, Q)`; L484 writes *"($10, 4,000)"* — `(P, Q)`; `design-widgets.md` L772 writes *"holding (4,000, $10) fixed"* — `(Q, P)`. Fix before anyone draws from these instructions.
4. **W07's colour band** paints the inelastic stretch of a *demand* curve in **teal**, which is the site's reserved supply colour (`#12796b`). Use a tint of crimson plus a dash pattern.