# Recon: Content Inventory & Fidelity Audit

**Scope.** Every markdown file under `/Users/Suro/Downloads/econ-notes/` (20 files, 2,778 lines) read in full,
plus every `<section class="view">` prose block in `/Users/Suro/Economics/site/legacy-reference.html`
(2,542 lines, 332 KB; 22 view sections, lines 331–2098), plus the machine-readable practice payload
(`TOPICS` = 63 entries, `GRAPHS` = 10 SVGs, `BANK` = 392 items, verified by parsing).

**Purpose.** This is the raw material for the skill tree. Every row below is a candidate skill, exercise
seed, or article paragraph. Nothing here is a recommendation about UI — this is the content ledger.

**Presence codes used throughout**

| Code | Meaning |
|---|---|
| `N` | In the notes only |
| `H` | In the legacy HTML only |
| `NH` | In both (may still differ in detail — differences called out) |
| `Q` | Additionally encoded as one or more of the 392 `BANK` items |

**Verification status codes**

| Code | Meaning |
|---|---|
| ✅ | Numbers reproduced and verified internally consistent by this audit |
| ⚠️ | Inconsistent, ambiguous, or under-specified — see §3 flags |
| 🔒 | Course-authentic (traceable to a named course source) |
| 🧪 | Invented for the legacy quiz engine — pedagogically sound but NOT course numbers |
| 🧠 | Claude-derived / instructor-adapted, explicitly labelled as such in the source |

---

## 0. Structural facts about the two sources

### 0.1 Notes file map

| File | Module | Lines | Sources named in the file |
|---|---|---|---|
| `00-README.md` | — | 47 | Conventions: `→`, ⚠️, ⭐, *(Claude note: …)*, subscripts S1/S2 D1/D2 E1/E2 P1/P2 Q1/Q2, P\* Q\*. Module 1 has no notes. |
| `01-module-02-demand.md` | 2 | 102 | OpenStax Ch.3 pp. ~48–57; McGlasson demand intro; McGlasson determinants |
| `02-module-03-supply.md` | 3 | 94 | OpenStax Ch.3 supply; McGlasson supply intro; McGlasson six determinants; MRU graphing tools |
| `03-module-04-equilibrium.md` | 4 | 88 | OpenStax Ch.3 pp. 61–67; McGlasson Equilibrium Intro / Changes in Demand / Changes in Supply; "Market Equilibrium in 5 minutes"; 3 chocolate-bar screencasts; Episode 14 |
| `04-module-05-elasticity.md` | 5 | 68 | "Price Elasticity of Demand" Pts 1 & 2 (non-McGlasson); short price/income/cross video; Canvas quiz **ID 518812** |
| `05-module-06-surplus-deadweight-loss.md` | 6 | 76 | "Read it!" reading (unconfirmed); McGlasson Consumer Surplus (hats); PS; social surplus; ceiling/floor; DWL |
| `06-module-07-short-run-costs.md` | 7 | 108 | Instructor-adapted reading Pts I & II; pizza-shop screencast (unconfirmed); 3 Clifford/ACDC videos |
| `07-module-08-perfect-competition.md` | 8 | 134 | Course instructions Pts I–III; McGlasson TR/TC/Profit, Profit/Loss/Breakeven, Shutdown; milk-market outside video (Ep. 26 style); orange-juice screencast (unconfirmed); Graddy |
| `08-module-09-monopoly.md` | 9 | 124 | Course instructions; textbook images; Episode 27; Clifford monopoly graphing; One Minute Economics |
| `09-module-10-monopolistic-competition.md` | 10 | 116 | Course instructions; unattributed "love child" video; episode-series toothbrush transcript; SR equilibrium image |
| `10-module-11-market-failure.md` | 11 | 136 | Course reading Pts I–V; four video transcripts never submitted |
| `reference/formula-sheet.md` | — | 64 | — |
| `reference/glossary.md` | — | 135 | 57 terms |
| `reference/graphing-conventions.md` | — | 56 | McGlasson's graded formatting rules |
| `reference/market-structure-comparison.md` | — | 46 | 3-structure table + "three things that never change" |
| `reference/source-corrections.md` | — | 65 | 10 correction entries + 3 standing principles |
| `reference/source-index.md` | — | 53 | — |
| `assignments/completed-assignments-log.md` | — | 77 | 4 QR assignments + 6 discussion posts + writing conventions |
| `open-items.md` | — | 48 | 4 attribution questions, 5 never-submitted blocks, 3 content gaps |

### 0.2 Legacy HTML view map (line ranges are exact)

| Lines | `id` | `data-title` | Reference equivalent |
|---|---|---|---|
| 331–469 | `v-home` | Overview | — (has the "two diagrams carry the whole course" framing + 2 hero SVGs) |
| 472–585 | `v-m2` | Module 02 · Demand | `01-module-02-demand.md` |
| 588–678 | `v-m3` | Module 03 · Supply | `02-module-03-supply.md` |
| 681–829 | `v-m4` | Module 04 · Equilibrium | `03-module-04-equilibrium.md` |
| 832–925 | `v-m5` | Module 05 · Elasticity | `04-module-05-elasticity.md` |
| 928–1046 | `v-m6` | Module 06 · Surplus & DWL | `05-module-06-…md` |
| 1049–1184 | `v-m7` | Module 07 · Short-run costs | `06-module-07-…md` |
| 1187–1335 | `v-m8` | Module 08 · Perfect competition | `07-module-08-…md` |
| 1338–1507 | `v-m9` | Modules 09·10 · Monopoly | `08-module-09-monopoly.md` |
| 1510–1641 | `v-m10` | Modules 09·10 · Monopolistic competition | `09-module-10-…md` |
| 1644–1734 | `v-m11` | Market failure | `10-module-11-market-failure.md` |
| 1737–1746 | `v-practice` | Practice hub | — |
| 1749–1814 | `v-formulas` | Formula sheet | `reference/formula-sheet.md` |
| 1817–1853 | `v-compare` | Market structures compared | `reference/market-structure-comparison.md` |
| 1856–1895 | `v-conventions` | Graphing rules | `reference/graphing-conventions.md` |
| 1898–1954 | `v-glossary` | Glossary | `reference/glossary.md` |
| 1957–2028 | `v-corrections` | Source corrections | `reference/source-corrections.md` |
| 2031–2098 | `v-sources` | Source index | `reference/source-index.md` |

`<style>` 10–330 · engine `<script>` 2104–2272 · data `<script>` 2273–end (`GRAPHS` at 2274, `BANK` at char offset 223,218).

### 0.3 Verified practice-engine census

- `BANK.length` = **392** ✅ (matches the "392 questions" claim in `v-practice`)
- Items carrying a graph key = **65** ✅ (matches the "65 that put a graph in front of you" claim)
- `TOPICS` = **63** ids. **55** are conceptual (`m2.dq` … `m11.info`), **8** are graph-reading
  (`m2.read`, `m4.read`, `m5.read`, `m6.read`, `m7.read`, `m8.read`, `m9.read`, `m10.read`).
- Per-module counts: m2 34 · m3 30 · m4 36 · m5 41 · m6 44 · m7 43 · m8 55 · m9 50 · m10 36 · m11 23.
  **m11 is the thinnest at 23 — and it is exactly the module where the HTML is missing half the notes' content** (§2.2).
- `GRAPHS` reuse: `gcost` 8 · `gpcprofit` 8 · `gpcloss` 7 · `gmono` 8 · `gmclr` 6 · `gshift` 6 · `gsurplus` 6 ·
  `gceiling` 7 · `gelastic` 5 · `gmove` 4.
- **Coverage hole:** there is no `m3.read` graph topic and no supply-shift quiz SVG. Module 3 has zero
  graph-reading items. Same for module 11 (a `social cost vs private cost` SVG exists in the prose at
  `v-m11` but is not in `GRAPHS` and no item references it).

---

## 1. Complete concept inventory

Every distinct teachable unit. `ID` is my proposed stable skill id — it extends the legacy `TOPICS`
namespace so the 392 existing items can be re-tagged without re-authoring.

---

### Module 2 — Demand

Legacy topics: `m2.dq`(3 Q) `m2.eff`(5) `m2.sm`(4) `m2.det`(13) `m2.two`(5) `m2.read`(4). Total 34.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m2.dq.1` | Demand = the entire curve/schedule across a range of prices | DEF | NH·Q | "Demand fell" and "quantity demanded fell" are two different claims |
| `m2.dq.2` | Quantity demanded (QD) = one point at one price | DEF | NH·Q | |
| `m2.dq.3` | Diagnosing a bad sentence: "demand for coffee fell after the price rose" | TRAP | H·Q | Own price changed → QD, not demand |
| `m2.law.1` | Law of demand: inverse relationship, curve slopes down L→R | DEF | NH·Q | |
| `m2.eff.1` | **Substitution effect** — own price ↑ → switch to cheaper alternatives → QD ↓ | DEF | NH·Q | Fish → chicken/beef |
| `m2.eff.2` | **Income effect** — own price ↓ → real purchasing power ↑ → QD ↑ | DEF | NH·Q | Fish price ↓ → dollar stretches |
| `m2.eff.3` | Both effects are **movements along one curve**, never shifts | TRAP | NH·Q | |
| `m2.eff.4` | **Income effect ≠ income as a determinant** | TRAP | **H**·Q | Determinant = you literally have more dollars → shift. Effect = existing dollars buy more because price fell → movement. HTML says McGlasson makes this explicitly; **absent from notes** |
| `m2.sm.1` | Shift vs. movement — the chapter's "#1 mistake" | TRAP | NH·Q | Own price is deliberately NOT on the determinant list |
| `m2.sm.2` | Direction rule: **right = increase, left = decrease**, judged on the **quantity axis** | RULE | NH·Q | Not by how high the curve looks on the price axis |
| `m2.sm.3` | "The test that settles every question": ask **whose price changed?** | RULE | **H** | Own price → movement, say "quantity demanded". Anything else incl. a related good's price → shift, say "demand" |
| `m2.det.1` | **Tastes and preferences** | LIST | NH·Q | Chicken ↑ / beef ↓ 1980–2014; vitamin-C health report → OJ demand ↑ (H only) |
| `m2.det.2` | **Number of consumers** | LIST | NH·Q | More buyers → right |
| `m2.det.3` | **Size / composition of population** | LIST | **N** | Aging population → hearing aids, nursing homes. ⚠️ HTML **merges** this into `m2.det.2` — see §2.3 conflict C1 |
| `m2.det.4` | **Income** → normal vs. inferior | LIST | NH·Q | Normal: income↑→demand↑. Inferior: income↑→demand↓. Inferior examples: generic groceries, used cars, apartment rentals |
| `m2.det.5` | **Prices of related goods** → substitutes / complements | LIST | NH·Q | Subs: tablets cheaper → laptop demand ↓ (N); coffee & tea, new & used cars (H). Comps: gas & SUVs, golf balls & clubs (N); coffee & cream (H) |
| `m2.det.6` | **Expectations** about future prices / conditions / future income | LIST | NH·Q | Hurricane forecast → batteries & bottled water. H adds: expect a sale → wait → demand falls now |
| `m2.det.7` | Determinant **count conflict**: textbook six vs. McGlasson's five | META | NH | See §2.3 C1 |
| `m2.two.1` | **McGlasson's two-market tracing method** | RULE | NH·Q | (1) start where the own price actually changed → show a **movement**; (2) trace into the target market → show a **shift** |
| `m2.two.2` | "Three-move method": name the determinant → check whose price changed → run two markets | RULE | **H** | HTML names it; notes have the substance without the name |
| `m2.wk.1` | New car prices ↑ → used cars | EX | NH·Q | New-car market: movement (QD↓). Used-car market: demand shifts **right** (substitute) |
| `m2.wk.2` | Free community-college tuition → textbooks | EX | **H** | Tuition is the price of courses; textbooks complement courses. Tuition ↓ → QD of courses ↑ (movement A→B) → demand for textbooks shifts **right**. Determinant = price of a **complement** |
| `m2.wk.3` | Pandemic / gyms close → at-home exercise equipment | EX | NH·Q | Tastes & preferences → right. "Equipment's price never changed, yet at that price people buy more — that is what a rightward shift means" |
| `m2.wk.4` | COVID guidelines → public transportation | EX | NH·Q | Number of consumers → left. McGlasson allows tastes/preferences as defensible |
| `m2.wk.5` | Consumer income ↑ → cars (H) / chicken (N) | EX | NH·Q | Income determinant, normal good → right |
| `m2.wk.6` | Consumers **expect** car prices to rise → cars today | EX | **H** | Shift right today. Her caution: **don't skip the word "expect"** — expected future price ≠ current price on the vertical axis. Being wrong later is irrelevant; you already acted. She ties this to financial markets |
| `m2.wk.7` | Price of a substitute for chicken ↑ / complement to chicken ↑ | EX | **N** | Chicken demand ↑ / ↓ |
| `m2.wk.8` | Salmonella scare → chicken | EX | **N** | Tastes & preferences → left |
| `m2.wk.9` | Price of fish falls | EX | **N** | No determinant — own price → movement, QD ↑ |
| `m2.wk.10` | P1→P2→P3 with points A→B→C | EX | **N** | Movement along |
| `m2.app.1` | **PG&E rate rise → home solar panels + battery storage** (QR assignment) | EX | NH·Q | Determinant = price of a related good (**substitute**). Grid electricity price ↑ → QD of grid electricity ↓ (movement in electricity market) → demand for solar shifts **right**. Two markets side by side, four-step written explanation, **handwritten** |
| `m2.err.1` | McGlasson says "non-**income** determinants" meaning "non-**price** determinants" | CORR | NH | List and logic correct; label wrong |
| `m2.g.1` | **Graph: movement along D** — points A, B, C at P₁/P₂/P₃, Q₁/Q₂/Q₃ on D₁ | GRAPH | NH | |
| `m2.g.2` | **Graph: shift of D** — D₁ → D₂ (increase) and D₁ → D₀ (decrease) | GRAPH | NH | |
| `m2.g.3` | **Graph: two-market panel** — source market (movement) beside target market (shift) | GRAPH | NH | |

---

### Module 3 — Supply

Legacy topics: `m3.sq`(5) `m3.chain`(4) `m3.det`(14) `m3.dir`(3) `m3.conv`(4). Total 30. **No `m3.read` — supply has zero graph-reading items.**

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m3.law.1` | Law of supply: price ↑ → QS ↑. Curve slopes upward | DEF | NH·Q | |
| `m3.law.2` | **Positive AND causal** — a price rise *leads to* a rise in QS | TRAP | NH·Q | McGlasson wants the causal phrasing in answers, not "correlates with" |
| `m3.sq.1` | Supply = entire curve; quantity supplied = one point | DEF | NH·Q | |
| `m3.sq.2` | **producers / suppliers / firms are used interchangeably** | META | NH·Q | A quiz may swap between them |
| `m3.chain.1` | **THE CORE CHAIN** (memorize verbatim) | RULE | NH·Q | `price or cost change → TR (=P×Q) or TC changes → profit (=TR−TC) changes → incentive to produce changes → QS / supply changes` |
| `m3.chain.2` | The chain is the expected answer to "explain the upward slope" | TRAP | **H** | Not "because of the law of supply" |
| `m3.det.1` | **1. Price of resources / inputs / factors of production** (labor, materials, capital, land) | LIST | NH·Q | H worked ex.: computer-chip price ↑ in EV market → cost ↑ → profit ↓ → **left** |
| `m3.det.2` | **2. Number of producers** | LIST | NH·Q | H worked ex.: GM and Ford enter the EV market → **right** |
| `m3.det.3` | **3. Technology** | LIST | NH·Q | H worked ex. with numbers: 100 units/hr at $100 total cost = **$1/unit**; new tech → 200 units/hr for the same $100 = **$0.50/unit** → margin doubles at the same market price → **right** |
| `m3.det.4` | **4. Taxes** | LIST | NH·Q | H worked ex.: oil heavily taxed → **left**. H adds her aside: *this one is hypothetical — oil is actually subsidized in reality, not taxed* |
| `m3.det.5` | **5. Subsidies** | LIST | NH·Q | H worked ex.: wind-energy subsidy → cost ↓ → profit ↑ → **right** |
| `m3.det.6` | **6. Expectations about future prices** | LIST | NH·Q | H worked ex.: gas-car makers expect a future price drop → expect lower future revenue → **produce more now while price is still high** → supply shifts **right today** |
| `m3.det.7` | OpenStax's alternative framing: organized around **cost of production and firm profits** | LIST | NH | Costs ↓ → profit ↑ → supply more at every price → right |
| `m3.det.8` | OpenStax extras: **natural conditions / weather** | LIST | NH | Drought damaging Chinese wheat, corn, soybean supply |
| `m3.det.9` | OpenStax extras: **government policy generally** (taxes/regulations left; subsidies right) | LIST | NH | |
| `m3.det.10` | OpenStax examples: Green Revolution seeds (technology → right); price of steel → supply of cars (inputs) | EX | NH | |
| `m3.det.11` | The determinant set is **not limited to the standard list** — any production-cost factor qualifies, e.g. **advertising costs** | RULE | NH·Q | Notes mark this 🧠; HTML states it as "her broader point" (in `v-m4`) |
| `m3.ts.1` | **Taxes and subsidies are mirror images**, and both cause **parallel shifts** — same slope, different intercept | RULE | NH·Q | |
| `m3.dir.1` | Movement vs. shift for supply; direction judged on the quantity axis | RULE | NH·Q | H: "she hammers this twice — once for computer chips, once for oil taxes," which is a signal she tests it. A shifted supply curve can look *higher* on the price axis while being a *decrease* |
| `m3.conv.1` | **Always label both axes** | META | NH·Q | Graded |
| `m3.conv.2` | **Label all curves by name** (S1, S2, D1, D2) so shift direction is unambiguous **without arrows** | META | NH·Q | Graded |
| `m3.conv.3` | **Always include the cause-and-effect flowchart / written explanation.** A graph alone is a "gray area" | META | NH·Q | Graded; her own word |
| `m3.conv.4` | **Handwritten graphs preferred / required longhand on paper** | META | NH | Digital = a model to copy from, not a submission |
| `m3.app.1` | **AI cloud computing input-cost problem** (QR assignment) | EX | NH·Q | Price of high-end liquid cooling + advanced power units drops **30%**. Determinant = price of resources/inputs. Chain: input price ↓ → TC ↓ → profit ↑ at every price → incentive ↑ → supply **right, S₁ → S₂**. Two panels: input market (price falls P₁→P₂) left, AI cloud market (supply right) right |
| `m3.g.1` | **Graph: movement along S** — A/B/C at P₁/P₂/P₃, QS₁/QS₂/QS₃ on S₁ | GRAPH | NH | |
| `m3.g.2` | **Graph: parallel shift of S** — S₁ → S₂ (increase), S₁ → S₀ (decrease) | GRAPH | NH | HTML labels this panel "Parallel shift of the curve" |
| `m3.g.3` | **Graph: two-market supply panel** | GRAPH | NH | |
| `m3.src.1` | MRU graphing practice tools | META | **N** | Named in notes source list only |

---

### Module 4 — Equilibrium & Disequilibrium

Legacy topics: `m4.def`(6) `m4.dis`(7) `m4.adj`(7) `m4.four`(7) `m4.both`(3) `m4.read`(6). Total 36.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m4.def.1` | **Equilibrium = the single point where QD = QS** | DEF | NH·Q | |
| `m4.def.2` | ⭐ **Never say "demand equals supply."** Only *quantities* equalize, and only at one point | TRAP | NH·Q | Demand and supply are entire curves |
| `m4.def.3` | Notation **P\*** and **Q\*** (sometimes with a bar) | META | NH·Q | |
| `m4.def.4` | **Market-clearing price** = another name for P\* — sellers sell all they want, buyers buy all they want | DEF | NH·Q | |
| `m4.def.5` | A market is **more often out of equilibrium than in it**; equilibrium is constantly moving | DEF | NH·Q | |
| `m4.def.6` | The equilibrium price **need not be the prevailing price** | TRAP | **H**·Q | "Chocolate bars can be selling at $2.00 or $0.40; the theory says the market eventually returns" |
| `m4.def.7` | A given P₁/Q₁ equilibrium only holds for that set of market conditions | DEF | NH·Q | |
| `m4.dis.1` | **Shortage**: QD > QS, price below equilibrium → **upward** pressure (buyers bid up) | DEF | NH·Q | Aliases (H): excess demand, underproduction |
| `m4.dis.2` | **Surplus**: QS > QD, price above equilibrium → **downward** pressure (unsold goods pile up) | DEF | NH·Q | Aliases (H): excess supply, overproduction |
| `m4.dis.3` | Draw the price line **all the way across**; the two intersections that matter are with D and with S | META | **H** | Graphing technique |
| `m4.adj.1` | **Self-regulating market / Adam Smith's invisible hand** — the "scissors" crossing | DEF | NH·Q | No one coordinates it |
| `m4.adj.2` | Demand-side adjustment mechanism = income effect + substitution effect | RULE | **H** | Both run in reverse when price rises |
| `m4.adj.3` | Supply-side adjustment mechanism = the Module 3 chain | RULE | **H** | Producers cut back and exit, or expand and enter |
| `m4.adj.4` | Adjustment is a **series of incremental steps, not one jump** | RULE | **H** | "Sellers cut incrementally — 2%, then 5%, then 10% — only as much as is absolutely needed" |
| `m4.adj.5` | Sellers want the **maximum price they can get**, so they cut minimally | RULE | **H** | |
| `m4.adj.6` | Both disequilibrium cases are **unsustainable** under the theory | RULE | **H** | |
| `m4.adj.7` | Framing: returning to equilibrium is like **mean reversion in finance** | META | **H** | "A chaotic week isn't your new normal" |
| `m4.trap.1` | ⭐ **THE EXAM TRAP:** disequilibrium adjustment is a **movement along both curves**, not a shift | TRAP | NH·Q | Curves only shift when a determinant changes; in a surplus/shortage story no determinant has changed |
| `m4.four.1` | **The four-step analysis process** | RULE | NH·Q | 1) draw initial graph, label both axes, D₁/S₁, mark P₁/Q₁ · 2) identify demand-side or supply-side determinant · 3) increase or decrease → shift that curve · 4) read new P₂/Q₂ and **state the conclusion in words** |
| `m4.det.1` | Determinant review — demand list as given in the equilibrium screencast | LIST | **N** | taste/preferences · consumer income · number & composition of consumers · price of related goods · expectations |
| `m4.det.2` | Determinant review — supply list as given in the equilibrium screencast | LIST | **N** | cost of resources/factor inputs (land, labor, capital, natural resources) · technology · taxes · subsidies · **government regulation** · expectations. ⚠️ Note "government regulation" appears here but is *not* in McGlasson's canonical six of Module 3 |
| `m4.both.1` | ⭐ **Simultaneous same-direction shifts:** quantity change is **definite**, price change is **ambiguous** | RULE | NH·Q | Depends on relative magnitudes. Draw the equal-shift case as *one possible* outcome, but say in prose the price result isn't guaranteed |
| `m4.g.1` | **Graph: market equilibrium** with D, S, P\*, Q\*, E₁ | GRAPH | NH | |
| `m4.g.2` | **Graph: surplus/shortage bands** on one diagram | GRAPH | NH | HTML draws it on the chocolate market |
| `m4.g.3` | **Graph: shift → new equilibrium** (D₁→D₂ against S₁, E₁→E₂) | GRAPH | NH·Q | Quiz SVG `gshift` |
| `m4.g.4` | **Graph: two-shift diagram** (S₁→S₂ and D₁→D₂, E₁→E₂) | GRAPH | NH | |
| `m4.err.1` | Screencast quantity-supplied figure inconsistent with the surrounding logic | CORR | NH | ⚠️ Notes are vague; **HTML resolves it precisely** — see §4 |
| `m4.att.1` | "Episode 14" matched content already retained under another attribution; attribution corrected, content not duplicated | META | **N** | |
| `m4.gap.1` | The McGlasson screencast on **simultaneous** D and S changes was never received; nor the module's graphing practice sets | GAP | NH | |
| `m4.note.1` | In her numerical example **P and Q both come out to 3** — coincidence, not a rule | TRAP | **H** | Don't read anything into P\* and Q\* matching |

---

### Module 5 — Elasticity

Legacy topics: `m5.cls`(9) `m5.calc`(7) `m5.det`(10) `m5.rev`(6) `m5.other`(4) `m5.read`(5). Total 41.

⚠️ **This is the module with the largest notes↔HTML gap.** The notes have no formula, no numeric
elasticity, and no total-revenue rule. The HTML has all three.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m5.def.1` | **Price elasticity of demand** = how responsive QD is to a change in the good's own price | DEF | NH·Q | "Whenever you see elasticity, think **responsiveness**" |
| `m5.def.2` | The **rubber-band analogy** and its limit | META | NH·Q | Notes: the analogy is *only* an analogy; the video's whole point was to warn against taking it literally. HTML uses it straight |
| `m5.calc.1` | **Formula: Ed = %ΔQD ÷ %ΔP** | FORM | **H**·Q | **Completely absent from the notes and from `reference/formula-sheet.md`** |
| `m5.calc.2` | Ed is technically **negative**; classify on the **absolute value** | RULE | **H**·Q | The sign is a byproduct of the law of demand |
| `m5.calc.3` | **Why percentages and not dollars** | RULE | **H**·Q | Gum $1 → $2 is a **100%** jump; a textbook $100 → $101 is a **1%** jump |
| `m5.calc.4` | **The critical threshold is \|Ed\| = 1** | RULE | **H**·Q | |
| `m5.cls.1` | **Elastic**: %ΔQD > %ΔP · \|Ed\| > 1 · drawn **flatter** | DEF | NH·Q | |
| `m5.cls.2` | **Inelastic**: %ΔQD < %ΔP · \|Ed\| < 1 · drawn **steeper** | DEF | NH·Q | |
| `m5.cls.3` | **Unit elastic**: %ΔQD = %ΔP · \|Ed\| = 1 | DEF | NH·Q | |
| `m5.det.1` | **Necessity vs. luxury** | LIST | NH·Q | Necessities inelastic (natural gas for heating), luxuries elastic (cowboy boots). Notes also: luxury cars = elastic; prescription medication, electricity, basic food = inelastic |
| `m5.det.2` | **Share of income / budget** — bigger budget share → **more** elastic | LIST | NH·Q | Elastic: steak, rent. Inelastic: after-dinner mints, toothpicks — "even if both feel essential to the experience" |
| `m5.det.3` | **Availability of close substitutes** — more substitutes → more elastic | LIST | NH·Q | H adds the key sub-distinction: a **broad category** (shoes in general) is inelastic; a **specific product within it** (black high-top basketball shoes) is elastic |
| `m5.det.4` | **Time** — more time to adjust → more elastic | LIST | NH·Q | Gasoline: SR barely budges (stuck with commute and car); LR far more responsive (carpool, fuel-efficient vehicles) |
| `m5.det.5` | **A fifth factor the course reading adds: competitive dynamics** | LIST | **H** | Sole supplier → inelastic demand; competitive market → elastic demand. ⚠️ Notes say there are exactly four — see §2.3 C3 |
| `m5.det.6` | **Determinant ORDER** | META | NH | ⚠️ Notes and HTML disagree on ordering — see §2.3 C4 |
| `m5.dist.1` | **Distractor: complements are NOT a determinant.** Substitutes are | TRAP | NH·Q | Notes: "that complements/substitutes swap is a live quiz distractor and it was caught mid-quiz once already" |
| `m5.dist.2` | **Distractor: government regulations are NOT a determinant** | TRAP | NH·Q | It can affect price or supply, but is not itself a determinant of elasticity |
| `m5.rev.1` | **THE REVENUE RULE:** inelastic → **raise** price to raise TR; elastic → **lower** price to raise TR | RULE | **H**·Q | **Absent from the notes entirely.** "This is the electric company" (inelastic) vs. "this is the airlines" (elastic). Both behaving correctly. The answer to "raise or lower to boost revenue" is genuinely "it depends — on elasticity" |
| `m5.rev.2` | **Cigarette-tax policy tension** | EX | **H**·Q | A cigarette tax serves two goals at once: raise revenue **and** discourage smoking. Elastic response → big health win, weak revenue. Inelastic response → strong revenue, weak health impact. **You can't fully get both.** Same logic for any firm setting prices or running a sale |
| `m5.other.1` | **Income elasticity** — sensitivity of purchases to a change in income | DEF | NH·Q | Classifies goods **superior / normal / inferior**. Illustrated with **pizza and wine** |
| `m5.other.2` | **Cross elasticity** — how purchases of one good respond to another good's price | DEF | NH·Q | Substitutes: **pizza and spaghetti**. Complements: **hot dogs and ketchup** |
| `m5.other.3` | Closing point: economists use elasticities to **describe**; businesses use them to **predict** | META | NH·Q | |
| `m5.g.1` | **Graph: flat vs. steep demand curves side by side** | GRAPH | NH·Q | Quiz SVG `gelastic` |
| `m5.err.1` | Diet cola labeled inelastic, justified by "many substitutes" — should be **elastic** | CORR | NH | Notes name it **"Diet Frizzy Cola"**; HTML says only "a diet cola" |
| `m5.err.2` | Expensive restaurant meal labeled inelastic, justified by "a large portion of your food budget" — should be **elastic** | CORR | NH | |
| `m5.err.3` | Auto repairs on your only car, labeled inelastic because it's a necessity — **internally consistent, fine** | CORR | NH | The control case; keep it as the contrast |
| `m5.src.1` | Canvas quiz set **ID 518812** | META | **N** | |

---

### Module 6 — Consumer & Producer Surplus, Deadweight Loss

Legacy topics: `m6.cs`(7) `m6.ps`(3) `m6.soc`(6) `m6.cf`(7) `m6.dwl`(8) `m6.read`(13). Total 44.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m6.cs.1` | **Consumer surplus** = willingness to pay − what you actually paid | DEF | NH·Q | |
| `m6.cs.2` | ⭐ **Read the demand curve in reverse** — it gives the **maximum a buyer will pay for a given quantity** | RULE | NH·Q | "That reversed reading is what makes consumer surplus measurable in the first place" |
| `m6.cs.3` | Graphically: triangle **above** the equilibrium price, **below** the demand curve, out to Q\* | RULE | NH·Q | Notes: "Labeled Triangle F in the reading's example graph" |
| `m6.cs.4` | CS is **larger the lower the market price** | RULE | NH·Q | |
| `m6.cs.5` | CS is **subjective and preference-based** — zero if you have no use for the good | DEF | NH·Q | |
| `m6.ps.1` | **Producer surplus** = triangle **below** the equilibrium price, **above** the supply curve, out to Q\* | DEF | NH·Q | What producers received minus the minimum they'd have accepted |
| `m6.form.1` | **CS = ½ × base × height**, base = Q\*, height = (demand P-intercept − P\*) | FORM | NH·Q | |
| `m6.form.2` | **PS = ½ × base × height**, base = Q\*, height = (P\* − supply P-intercept) | FORM | NH·Q | |
| `m6.soc.1` | **Total / social / economic surplus = CS + PS** | FORM | NH·Q | Three names for the same thing |
| `m6.soc.2` | Social surplus is **maximized at the free-market equilibrium** | RULE | NH·Q | |
| `m6.soc.3` | **That statement is the formal definition of allocative efficiency** | DEF | **H**·Q | ⚠️ The term "allocative efficiency" **never appears in the notes' module files or glossary** |
| `m6.soc.4` | At equilibrium you cannot increase one party's surplus without decreasing the other's | RULE | **H**·Q | |
| `m6.cf.1` | **Price ceiling** = legal **maximum**; binding only **below** equilibrium; causes a **shortage**; ex. rent control | DEF | NH·Q | A ceiling above the market price is never reached, so it does nothing |
| `m6.cf.2` | **Price floor** = legal **minimum**; binding only **above** equilibrium; causes a **surplus**; ex. minimum wage | DEF | NH·Q | |
| `m6.cf.3` | ⭐ In **labor markets** the surplus from a binding minimum wage shows up as **unemployment** | RULE | NH·Q | More people want to work at that wage than employers want to hire |
| `m6.dwl.1` | **DWL is value DESTROYED, not transferred** | DEF | NH·Q | Transfers move surplus between parties; DWL eliminates it |
| `m6.dwl.2` | **DWL = total surplus at equilibrium − total surplus after intervention** | FORM | NH·Q | |
| `m6.dwl.3` | ⭐ **The short side of the market determines what trades** | RULE | NH·Q | |
| `m6.dwl.4` | ⭐⭐ **The point the screencast makes twice: higher CS ≠ greater efficiency** | TRAP | NH·Q | CS **rose** $16,000 → $20,000 under the ceiling. Total surplus **fell** $8,000. Value wasn't transferred, it was destroyed |
| `m6.g.1` | **Graph: CS + PS triangles** at equilibrium | GRAPH | NH·Q | Hats version (prose) and `gsurplus` (quiz) |
| `m6.g.2` | **Graph: price ceiling with CS / PS / DWL regions** | GRAPH | NH·Q | Hats version (prose) and `gceiling` (quiz) |
| `m6.err.1` | DWL screencast states the shortage as **"$5,000"** — should be **4,000**, and a shortage is a **quantity**, not a dollar amount | CORR | NH | Two errors in one phrase |

---

### Module 7 — Short-Run Costs

Legacy topics: `m7.fv`(6) `m7.avg`(11) `m7.mc`(4) `m7.shape`(6) `m7.box`(3) `m7.run`(5) `m7.read`(8). Total 43.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m7.firm.1` | **Theory of the firm**: a firm combines inputs — the **factors of production** (labor, capital, land, raw/component materials) — into outputs | DEF | **H** | |
| `m7.firm.2` | Cost **lists** differ wildly by industry (cars vs. software vs. haircuts) but cost **structure** follows common patterns — which is what makes the theory general | META | **H** | |
| `m7.run.1` | **Short run** = a planning horizon in which at least one input is fixed | DEF | NH·Q | |
| `m7.run.2` | The distinction is about **how much time it takes to vary inputs**, not a fixed number of months | TRAP | **H**·Q | Hire more workers today; can't build a new plant overnight |
| `m7.fv.1` | **Fixed cost (FC / TFC)** — doesn't change with output; in the short run **cannot be avoided** | DEF | NH·Q | H examples: rent on factory/retail space locked in by a lease, machinery and equipment, R&D, brand-building advertising. N/H: the pizza oven |
| `m7.fv.2` | ⭐ **A manager's salary is a fixed cost** — good exam distractor, since salary *feels* like labor | TRAP | **N** | **Absent from the HTML** |
| `m7.fv.3` | **Variable cost (VC / TVC)** — changes with output | DEF | NH·Q | Wages, raw materials; the pizza shop's cheese, dough, sauce, toppings |
| `m7.fv.4` | How much FC a firm carries varies enormously by line of business | META | **H** | Chip manufacturing needs an expensive factory; a moving business renting trucks by the day has almost none |
| `m7.form.1` | **TC = FC + VC** (also written TC = TFC + TVC) | FORM | NH·Q | "If there are only two types of costs, then total cost must be fixed plus variable" |
| `m7.form.2` | **At Q = 0, TC = FC** | RULE | **N**·Q | You still pay FC when you produce nothing |
| `m7.form.3` | **MC = ΔTC / ΔQ** | FORM | NH·Q | |
| `m7.form.4` | **AFC = FC / Q** | FORM | NH·Q | |
| `m7.form.5` | **AVC = VC / Q** | FORM | NH·Q | |
| `m7.form.6` | **ATC = TC / Q** | FORM | NH·Q | |
| `m7.form.7` | **AFC + AVC = ATC**, equivalently **ATC − AVC = AFC** | FORM | NH·Q | Holds at every quantity |
| `m7.mc.1` | MC = the cost of producing **one more unit** | DEF | NH·Q | |
| `m7.mc.2` | **There is no MC at Q = 0** — nothing to increase from | TRAP | **H**·Q | |
| `m7.mc.3` | The reading counts **six** short-run cost concepts (TC, TFC, TVC, ATC, AFC, AVC) and calls MC **the single most important cost concept** | META | **H**·Q | Clifford agrees: "not all four curves are equally important. The real important ones are marginal cost and average total cost" |
| `m7.shape.1` | **AFC** — falls continuously toward zero; an **asymptote**; never turns back up | RULE | NH·Q | |
| `m7.shape.2` | **MC** — U-shaped, down then up | RULE | NH·Q | |
| `m7.shape.3` | **Why MC falls: specialization.** More workers allow specialization → marginal product rises → additional cost per unit falls | RULE | **H**·Q | ⚠️ Notes attribute the *whole* U-shape to diminishing returns |
| `m7.shape.4` | **Why MC rises: the law of diminishing marginal returns**, because resources are fixed | RULE | NH·Q | |
| `m7.shape.5` | **AVC** and **ATC** are both U-shaped; **MC intersects each at its minimum** | RULE | NH·Q | |
| `m7.shape.6` | **AVC always lies below ATC** and creeps closer as output grows | RULE | **H**·Q | Because ATC = AVC + AFC and AFC shrinks |
| `m7.shape.7` | ⭐ **The vertical distance between ATC and AVC is AFC**, and the gap narrows as output rises | RULE | NH·Q | |
| `m7.shape.8` | **ATC starts high** because at low output TC is dominated by FC — a tiny denominator against a large numerator | RULE | **H** | |
| `m7.pull.1` | **THE PULL EFFECT** — MC < ATC pulls ATC **down**; MC > ATC pulls ATC **up**; so MC must cross ATC exactly at ATC's **minimum**. Same logic for AVC | RULE | NH·Q | Notes name the term without explaining it; **HTML explains it**. Instructor's analogy: one bad quiz score below your average pulls the average down |
| `m7.box.1` | **THE BOX / AREA METHOD** — recover totals from per-unit values read off a graph | RULE | NH·Q | **TC = ATC × Q · VC = AVC × Q · FC = AFC × Q**. Also FC = TC − VC. Notes name it; **HTML gives the formulas** |
| `m7.box.2` | Practice the box method **in both directions**: table → graph, and graph → table | META | **H** | |
| `m7.tab.1` | **Table column order used throughout the course**: labor → Q → FC → VC → TC → ATC → AVC → MC | META | **H** | Directly relevant to any table-entry exercise widget |
| `m7.g.1` | **Graph: total-cost family** — horizontal FC line, VC above it, TC = FC + VC stacked | GRAPH | NH | Clifford's aside: may show up on a test but is less important than the per-unit curves |
| `m7.g.2` | **Graph: per-unit family** — MC, ATC, AVC, AFC with MC cutting AVC then ATC at their minimums | GRAPH | NH·Q | Quiz SVG `gcost` |
| `m7.err.1` | **Barbershop arithmetic error** — reading states ATC = $8/haircut at Q = 80; its own parameters give **$7** | CORR | NH·Q | AVC = $400 ÷ 80 = $5, AFC = $160 ÷ 80 = $2 → ATC = $7. Its other figure ATC = $320 ÷ 40 = $8 at Q = 40 **is correct** |
| `m7.err.2` | Clifford transcript renders **"ABC"** where he says **AVC** (auto-caption error) | CORR | NH | |
| `m7.err.3` | **"Asymptote"** rendered **"asmtote"** | CORR | NH | |
| `m7.err.4` | Screencast narration: MC "goes from $20 to $14" between units 1 and 2 | CORR | NH | ⚠️ Notes and HTML **disagree about what's wrong here** — see §2.3 C6 |
| `m7.err.5` | Practice prompt lists **AFC twice** where **ATC** was intended | CORR | NH | |
| `m7.err.6` | The **MC formula alert** appears twice in the reading and is **truncated both times** | CORR | NH | |
| `m7.err.7` | Clifford over-compresses: "MC is U-shaped because of the law of diminishing marginal returns" | CORR | **H** | Diminishing returns explains only the upward portion; the downward portion is specialization. **This is the defensible answer if asked to explain the meaning behind the upward-sloping portion of MC** |
| `m7.warn.1` | ⚠️⚠️ **Do not cross-contaminate the module's numeric examples** | TRAP | NH·Q | Notes warn about **two** (pizza shop FC = $20 vs. Clifford FC = $10). This audit finds **four** distinct parameter sets — see §3.7 |

---

### Module 8 — Perfect Competition

Legacy topics: `m8.char`(9) `m8.rev`(5) `m8.max`(5) `m8.plb`(6) `m8.shut`(6) `m8.lr`(5) `m8.grad`(4) `m8.read`(15). Total 55 — the largest module in the bank.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m8.struct.1` | **The four market structures**: perfect competition, monopoly, monopolistic competition, **oligopoly** | LIST | **H**·Q | Oligopoly is **named but never developed** in the course material |
| `m8.char.1` | **Many buyers and many sellers**, each too small to affect market price → **price taker** | LIST | NH·Q | |
| `m8.char.2` | **Homogeneous / identical products** — perfect substitutes across sellers | LIST | NH·Q | Wheat = the textbook example; **milk** = the video's |
| `m8.char.3` | **Perfect information** | LIST | NH·Q | |
| `m8.char.4` | **Free / easy entry and exit** | LIST | NH·Q | H nuance: "easy entry is **not** the same as zero barriers — just modest financial, legal and educational barriers, low enough that many producers can enter if they choose" |
| `m8.char.5` | **Price taker** — "listed as not technically a defining characteristic, but always emphasized" | LIST | **H**·Q | Can't charge above market price (loses all customers); won't charge below (can already sell all it wants) → **perfectly elastic demand** |
| `m8.char.6` | **Firm-vs-firm advertising is wasted money** because the products are identical — but **industry-wide advertising works** | RULE | **H**·Q | "Got milk?" and "Beef, it's what's for dinner" raise demand for the whole industry. **Absent from the notes** |
| `m8.dem.1` | ⭐ **Market demand slopes down; the individual firm's demand is HORIZONTAL (perfectly elastic) at the market price** | RULE | NH·Q | |
| `m8.dem.2` | **Orange juice example**: market clears at **$100**; the firm's demand curve is a horizontal line at $100, and because price is fixed that same line **is also its MR curve** | EX | NH·Q | |
| `m8.dem.3` | Why a firm won't undercut: it couldn't handle the full industry demand and its costs would spike | RULE | **H** | |
| `m8.rev.1` | **TR = P × Q** | FORM | NH·Q | Quick check: 20 units at $10 → **TR = $200** |
| `m8.rev.2` | **AR = TR / Q = P** → the **AR curve IS the demand curve** | FORM | NH·Q | |
| `m8.rev.3` | **MR = ΔTR / ΔQ**; in PC it is **constant and equal to P** | FORM | NH·Q | |
| `m8.rev.4` | ⭐ **THE PRICE-TAKER IDENTITY: P = MR = AR** | FORM | NH·Q | |
| `m8.max.1` | ⭐ **THE GOLDEN RULE: produce where MR = MC.** Holds in **every** market structure | RULE | NH·Q | |
| `m8.max.2` | Equivalent form in PC: **P = MC**, because MR = P for a price taker | RULE | NH·Q | |
| `m8.max.3` | Second equivalent statement: **produce where TR exceeds TC by the greatest amount** | RULE | NH·Q | Different route, same answer |
| `m8.max.4` | **Below** Q\*, MC sits below the demand line so **P > MC** and it pays to keep producing | RULE | NH·Q | **Beyond** it, MC exceeds MR, so expanding destroys profit |
| `m8.max.5` | Graphically: Q\* is where **MC intersects the horizontal d = MR = AR = P line** | RULE | **H**·Q | |
| `m8.max.6` | **Worked table trap:** profit per unit tied at **$4** for both Q = 3 and Q = 4; **the target is Q = 4**, because MR = MC is the signal to stop expanding *there* | TRAP | NH·Q | H adds: **MR = MC = $5 at Q = 4**. ⚠️ See §3.6 — "profit per unit" is almost certainly a mislabel for *total* profit |
| `m8.plb.1` | **P > ATC → economic profit** | RULE | NH·Q | |
| `m8.plb.2` | **P = ATC → breakeven** (zero economic profit) | RULE | NH·Q | |
| `m8.plb.3` | **P < ATC → economic loss** | RULE | NH·Q | |
| `m8.plb.4` | **Profit = (P − ATC) × Q** — the rectangle between price and ATC out to Q\* | FORM | NH·Q | |
| `m8.plb.5` | The shortcut: **Q appears in both TR and TC, so it cancels** — just compare P to ATC | RULE | **H**·Q | |
| `m8.plb.6` | **The loss rectangle is the same size as the profit rectangle but means the opposite** — read carefully | TRAP | NH·Q | |
| `m8.econ.1` | **Accounting profit** subtracts only **explicit** costs | DEF | **N** | |
| `m8.econ.2` | **Economic profit** subtracts explicit **and implicit (opportunity)** costs | DEF | NH·Q | |
| `m8.econ.3` | **Zero economic profit is not failure** — the firm earns exactly what its resources could earn in their next best use | TRAP | NH·Q | |
| `m8.shut.1` | ⭐ **THE SHUTDOWN RULE compares P to AVC, not ATC** | RULE | NH·Q | |
| `m8.shut.2` | **P ≥ AVC → keep operating in the short run** | RULE | NH·Q | Revenue covers all variable costs and contributes toward fixed costs, which must be paid regardless. Shutting down means losing the *entire* fixed cost |
| `m8.shut.3` | **P < AVC → shut down** | RULE | NH·Q | Producing loses more than the fixed cost alone |
| `m8.shut.4` | **P = AVC → indifferent** — the loss equals fixed costs either way | RULE | **H**·Q | **Absent from the notes** |
| `m8.shut.5` | **Fixed costs are sunk in the short run** and therefore irrelevant to this decision | RULE | NH·Q | |
| `m8.shut.6` | **The firm's short-run supply curve is the portion of the MC curve above minimum AVC** | RULE | **H**·Q | **Absent from the notes.** Below that point the firm supplies nothing |
| `m8.lr.1` | Economic profit **attracts entry** → industry supply ↑ → price ↓ → entry stops once **P = ATC** → **zero economic profit** | RULE | NH·Q | H: the video calls entrants "sharks" |
| `m8.lr.2` | Losses cause **exit**, which pushes price back up until survivors break even | RULE | **N** | |
| `m8.lr.3` | ⭐ **This is the key structural contrast with monopoly**, where barriers block that entry | RULE | NH·Q | |
| `m8.grad.1` | **Graddy, "Fishing for Perfect Competition"** — the **Fulton Fish Market**, New York, which **Alfred Marshall** used as an illustration of a competitive market | EX | NH·Q | |
| `m8.grad.2` | **Finding 1 — imperfect information:** sellers charged **different prices to different buyers for identical fish**, and buyers didn't know it | EX | NH·Q | H cross-ref: *this is also textbook **price discrimination**, a monopoly behavior — carry it forward into Modules 9–10* |
| `m8.grad.3` | **Finding 2 — hidden barriers to entry:** an **organized-crime reputation** deterred entrants despite **visibly empty stalls** | EX | NH·Q | Barriers can exist without being formal or visible |
| `m8.grad.4` | **Conclusion:** perfect competition **rarely if ever exists in the real world**, but remains a useful **theoretical benchmark** | RULE | NH·Q | |
| `m8.g.1` | **Graph: market beside firm** — market sets P\*, that price becomes the firm's horizontal demand line | GRAPH | NH | |
| `m8.g.2` | **Graph: PC firm with economic profit** (MC, ATC, AVC, horizontal P=MR, profit rectangle) | GRAPH | NH·Q | Quiz SVG `gpcprofit` |
| `m8.g.3` | **Graph: PC firm with economic loss** | GRAPH | NH·Q | Quiz SVG `gpcloss` |
| `m8.g.4` | **Graph: three shutdown cases** — ① P between AVC and ATC → keep operating · ② P = AVC → indifferent · ③ P below AVC → shut down | GRAPH | **H** | |
| `m8.warn.1` | ⚠️ The instructor states explicitly that the numbers in these teaching examples are **arbitrary**, chosen for illustration rather than realism | META | NH | |
| `m8.open.1` | Two answers in the Module 8 problem set were **reported wrong but never identified** | GAP | **N** | Shakiest candidates: the graph-read ATC values at Q\* and the MC table question |
| `m8.open.2` | Orange-juice / firm-vs-market screencast attribution unconfirmed | GAP | NH | Content matches the course description, but the delivery style doesn't clearly match McGlasson's other recordings |

---

### Module 9 — Monopoly

Legacy topics: `m9.def`(9) `m9.mr`(6) `m9.step`(6) `m9.bar`(10) `m9.pd`(5) `m9.eff`(3) `m9.tax`(3) `m9.read`(8). Total 50.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m9.def.1` | **Pure monopoly = a market with a single seller.** The firm *is* the industry | DEF | NH·Q | |
| `m9.def.2` | It exists because other firms **cannot enter** — barriers to entry | DEF | NH·Q | |
| `m9.def.3` | It faces the **entire market demand curve**, which slopes downward | DEF | NH·Q | |
| `m9.def.4` | It is a **price maker**, not a price taker | DEF | NH·Q | |
| `m9.def.5` | It can pick **any price-and-quantity combination along the demand curve** and picks the most profitable one | RULE | **H**·Q | |
| `m9.def.6` | ⭐ **A monopolist cannot set price and quantity independently.** Pick one point; the curve determines the other | TRAP | **H**·Q | Raise price → quantity sold falls. Lower price → quantity sold rises |
| `m9.def.7` | **Unique product, no close substitutes** | DEF | **N** | Notes' characteristic list |
| `m9.def.8` | **Pure monopoly is rare; "monopoly POWER" is the common case** — partial rather than absolute control over price and output | DEF | **H**·Q | Near-monopoly examples: **Microsoft Windows, patented prescription drugs, cable companies**. **Absent from the notes** |
| `m9.def.9` | PC and monopoly are **the two ends of the market-structure spectrum**: same optimization rule, opposite demand-curve shape — and every difference follows from that | RULE | **H**·Q | |
| `m9.def.10` | **The source's own five characteristics** (as listed on the instructions page): 1 profit maximizer · 2 price maker · 3 high barriers to entry · 4 single seller · 5 price discrimination | LIST | **H**·Q | ⚠️ The notes give a **different five** — see §2.3 C7 |
| `m9.mr.1` | ⭐ Because demand slopes down, the monopolist must **lower price on all units** to sell one more → **P > MR at every output level** → **the MR curve lies below demand** | RULE | NH·Q | |
| `m9.mr.2` | **Output effect (positive)** — revenue gained from selling the additional unit | DEF | **H**·Q | |
| `m9.mr.3` | **Price effect (negative)** — revenue lost because all previous units now sell at the lower price | DEF | **H**·Q | This is what drags MR below price |
| `m9.mr.4` | One consequence: when the monopolist cuts price to reach new customers, **existing customers benefit too** | RULE | **H**·Q | Which is precisely the source of the price effect |
| `m9.step.1` | ⭐ **THE THREE-STEP METHOD** (the source calls it "the key"; works for monopoly and monopolistic competition alike) | RULE | NH·Q | **① MR = MC → drop down to Q\*.** **② From Q\* go UP TO THE DEMAND CURVE, then left → P\*.** Then TR = P\* × Q\*. **③ From Q\* go up to ATC, then left → ATC.** Then TC = ATC × Q\*. Profit = TR − TC |
| `m9.step.2` | ⭐⭐ **Step 2 is where almost everyone loses the point. Price comes off the demand curve — never off MR, never off MC, never off ATC** | TRAP | NH·Q | |
| `m9.step.3` | The profit/loss test at Q\* is identical to Module 8: P > ATC profit · P = ATC breakeven · P < ATC loss | RULE | NH·Q | |
| `m9.step.4` | ⭐ A monopolist earning **positive economic profit satisfies both P > ATC and P > MR = MC** | RULE | NH·Q | The first gives positive profit; the second is what makes it a monopoly rather than a price taker |
| `m9.step.5` | On the diagram: TR is the rectangle P × Q; TC is the rectangle ATC × Q; **profit is the area between price and ATC**, out to Q\* | RULE | NH·Q | |
| `m9.lr.1` | ⭐ Monopoly profits **can persist into the long run**, because barriers block the entry that would compete them away | RULE | NH·Q | |
| `m9.bar.1` | **A. Legal — government franchise**: only one firm licensed to operate the industry (the **postal service** in most countries) | LIST | NH·Q | |
| `m9.bar.2` | **A. Legal — licensing**: required to establish competence or quality — **hair stylists, bartenders, contractors, electricians, plumbers** | LIST | **H**·Q | **Absent from the notes** |
| `m9.bar.3` | **A. Legal — patents**: developing a new drug or chip costs millions; without patent protection competitors would **free ride**, so no one would invent. While the patent holds, the potential is monopoly profits for years | LIST | NH·Q | |
| `m9.bar.4` | **B. Natural monopoly**: one large firm can supply the whole market at **lower cost** than several smaller ones | LIST | NH·Q | Cause = **economies of scale** — ATC keeps falling as output expands throughout the relevant range. Genuinely more efficient to have a single producer |
| `m9.bar.5` | Natural-monopoly examples: **public utilities — water, gas, electricity.** Illustration: cheaper for one firm to lay one set of pipes than for competitors to lay a maze of duplicates | EX | NH·Q | |
| `m9.bar.6` | **C. Control over an important input — Alcoa** (Aluminum Company of America) monopolized aluminum through control of **bauxite** | EX | NH·Q | H dates it **late 1800s to the early 1940s**; N says "early twentieth century" |
| `m9.bar.7` | **C. — De Beers** of South Africa controlled roughly **80%** of world diamond output at its peak; **today under 40%**, broken by new deposits in **Russia, Canada and Australia** | EX | NH·Q | H adds: producers there began distributing outside De Beers channels |
| `m9.bar.8` | ⭐ **The source's caveat: resource control is rarely a durable source of monopoly power** — goods trade internationally, resources are widely owned, close substitutes usually appear | RULE | NH·Q | |
| `m9.bar.9` | **One Minute Economics thesis:** barriers are **complex and context-dependent, not simply good or bad** | RULE | NH·Q | Definition given: obstacles, costs or conditions that make it hard for new businesses to enter and compete |
| `m9.bar.10` | The **downside**: heavy barriers everywhere → startups can't gain a foothold → **monopolies (one dominant firm) or oligopolies (a handful)** and a "competition-free ride" for incumbents. Usually bad for consumers | RULE | **H**·Q | This is also where **oligopoly** gets its only working definition in the whole corpus |
| `m9.bar.11` | The **upside**: where **lives are at stake**, barriers are justified. **Air travel** is the example — safety, capital and regulatory standards genuinely matter | RULE | NH·Q | |
| `m9.bar.12` | **Common barrier types** as background: high startup/capital costs, economies of scale favoring incumbents, brand loyalty, government licensing and regulation, patents and proprietary technology, control of key supply/distribution channels | LIST | **H**·Q | |
| `m9.bar.13` | The channel flags **the economics of lobbying** — firms creating or reinforcing regulatory barriers to protect their position | RULE | **H** | |
| `m9.pd.1` | **Price discrimination = charging different buyers different prices for the same good.** If a question asks for the definition, use that one | DEF | **H**·Q | **Entirely absent from the notes** |
| `m9.pd.2` | Cross-reference: the **Fulton Fish Market** sellers charging different buyers different prices for identical fish **is** price discrimination — and it was Graddy's evidence the market wasn't perfectly competitive | EX | **H**·Q | |
| `m9.eff.1` | **The efficiency case against monopoly:** society wants the **allocatively efficient quantity, where price equals the additional cost of production** | RULE | **H**·Q | **Absent from the notes** |
| `m9.eff.2` | The monopoly produces **less** than that; **the missing units are deadweight loss** | RULE | **H**·Q | Stated directly: a monopoly produces too little output and charges too high a price, causing DWL |
| `m9.eff.3` | **This is why governments regulate monopolies** — imposing a **price ceiling at the socially optimal price** to force output up to the efficient level | RULE | **H**·Q | Ties Module 6's ceiling machinery to Module 9 |
| `m9.tax.1` | **Per-unit tax** hits variable cost per unit → **MC shifts up** → **P ↑, Q ↓** | RULE | **H**·Q | **Absent from the notes** |
| `m9.tax.2` | **Lump-sum tax** is one-time and hits fixed cost → **MC unchanged** → **P and Q stay the same** | RULE | **H**·Q | Profit maximization depends on **marginal** conditions. A lump-sum tax changes ATC and total profit but leaves MC untouched |
| `m9.tax.3` | The logic **mirrors the fixed-vs-variable reasoning behind Module 8's shutdown rule** | RULE | **H**·Q | Fixed costs don't affect marginal decisions, in either setting |
| `m9.obj.1` | **Objection 1 — equity/fairness:** many feel it isn't fair that monopoly owners earn **persistent economic profits** without working harder than other firms | RULE | **N** | **Absent from the HTML** |
| `m9.obj.2` | **Objection 2 — inefficiency** *(the source says most economists consider this the more serious objection)*: monopoly produces **lower output at a higher price** than PC would | RULE | **N** | The HTML has the efficiency content (`m9.eff.*`) but not the "two objections" framing or the "most economists" ranking |
| `m9.inn.1` | **The innovation debate — against monopoly:** lack of competition undermines technological advancement; monopolists get comfortable collecting profits and stop improving | RULE | **N** | **Entirely absent from the HTML** |
| `m9.inn.2` | Case: **American railroads** held strong monopoly power early last century, spent little on R&D, didn't push to improve rail transport. Advances in **substitute** transport — cars, trucks, airplanes — eventually destroyed their monopoly power | EX | **N** | |
| `m9.inn.3` | **Counter-argument:** many near-monopolists were major innovators — **Microsoft, IBM, Polaroid, Xerox** | RULE | **N** | |
| `m9.inn.4` | **Innovation is often how monopoly is obtained** in the first place, since patents grant monopoly over new products or cost-saving technology | RULE | **N** | |
| `m9.inn.5` | Monopolists still want *more* profit, so any cost-lowering or revenue-expanding innovation pays. And **patents expire**, creating an ongoing incentive to keep innovating to earn new ones | RULE | **N** | |
| `m9.g.1` | **Graph: the monopoly diagram** — D = AR, MR below it, MC, ATC, with the three-step construction annotated (① MR = MC · ② up to D · ③ up to ATC) and the profit rectangle shaded | GRAPH | NH·Q | Quiz SVG `gmono` |
| `m9.err.1` | **"Revenue confused with profit"** — the instructions page explains "profit maximizer" as charging a high price "thereby maximizing its **revenue**." Revenue is not profit | CORR | **H** | The firm maximizes **profit**, TR − TC, at MR = MC. **Repeating the source's phrasing on an exam would be marked wrong.** Absent from the notes' corrections file |
| `m9.err.2` | **Price discrimination described incorrectly** — the same page's characteristic 5 says "in an elastic market the firm will sell a high quantity if the price is less…", which describes **movement along a downward-sloping demand curve**, not price discrimination | CORR | **H** | Absent from the notes' corrections file |
| `m9.trap.1` | Recurring graph-reading traps | TRAP | NH·Q | Pulling **price from the MC or ATC curve** instead of demand · using the wrong output level (stopping one gridline early) · confusing the **MC–ATC intersection (minimum ATC / efficient scale)** with the **profit-maximizing quantity (MR = MC)** — they are different quantities |
| `m9.trap.2` | ⚠️ **Never carry numerical values between different graph problems** — each diagram uses its own parameters | TRAP | NH | |

---

### Module 10 — Monopolistic Competition

Legacy topics: `m10.def`(7) `m10.dem`(4) `m10.sr`(4) `m10.lr`(5) `m10.cap`(3) `m10.cmp`(7) `m10.read`(6). Total 36.

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m10.def.1` | **Definition:** a market structure in which **many producers of somewhat different products compete** | DEF | NH·Q | It has features of both PC and monopoly but **sits closer to competition** |
| `m10.def.2` | The **"love child" of perfect competition and monopoly** | META | NH·Q | Borrows many-firms + free entry from PC, downward-sloping demand from monopoly. H frames the split as: like monopoly → **price makers**; like PC → **easy entry, no real barriers**; unlike PC → **similar but not identical products** |
| `m10.def.3` | **Three basic characteristics:** product differentiation · many sellers · free entry and exit | LIST | **H**·Q | H's enumerated version |
| `m10.def.4` | Notes' four-item version: many firms · differentiated but highly similar and highly substitutable products · easy entry and exit · **a little, but not much, market power** | LIST | **N** | |
| `m10.def.5` | **Real-world examples**: restaurants, clothing stores, beauty salons, video stores, hardware stores, coffee houses. "Monopolistically competitive markets are common in the real world" | EX | **H**·Q | **Absent from the notes** |
| `m10.def.6` | **Coffee house illustration**: many buyers and sellers with low barriers (the PC side), but each shop differs by **location, décor, products and service** (the market-power side) | EX | **H** | |
| `m10.def.7` | **Restaurant illustration**: a restaurant holds a "monopoly" over its own **unique name, menu, service quality and location** while facing many competitors selling prepared meals | EX | **H** | |
| `m10.def.8` | Sellers can be regarded as **"monopolists of their own particular brands"** — but competition happens among many firms selling brands that are similar without being identical | META | **H** | |
| `m10.def.9` | **The toothbrush example** — dozens of brands, all recognizably the same product, each slightly differentiated | EX | NH·Q | |
| `m10.dem.1` | Demand facing each producer is a **small fraction of overall market demand** | RULE | NH·Q | |
| `m10.dem.2` | It is **highly, but not perfectly, elastic** → **downward-sloping but fairly flat** | RULE | NH·Q | |
| `m10.dem.3` | ⭐ **THE CONTRAST CHAIN WORTH MEMORIZING:** PC firm = **horizontal** (no price control) → MC firm = **downward-sloping, fairly flat** (a little price control) → monopoly = **steeper downward-sloping** (substantial price control) | RULE | NH·Q | |
| `m10.sr.1` | **Graph it like the monopoly graph:** downward demand → MR below demand → MC → MR = MC gives q\* → use the demand curve for price | RULE | NH·Q | |
| `m10.sr.2` | ⭐ Universal restatement: **MR = MC gives quantity; demand gives price; ATC gives cost per unit at that quantity** | RULE | NH·Q | |
| `m10.sr.3` | **Short run (behaves like a monopolist):** the firm can **make money, lose money, or break even** | RULE | NH·Q | It has enough market power to set a price above or below its cost per unit |
| `m10.sr.4` | SR construction detail: TR is the rectangle P\* × q\*; TC is the rectangle from q\* up to ATC and across; **profit is the difference between the two rectangles** | RULE | **H** | |
| `m10.lr.1` | **Long run (behaves like PC):** the firm ends up **just breaking even** — zero economic profit | RULE | NH·Q | Because of very little market power + **free entry and exit** |
| `m10.lr.2` | **SR profit → entry**: other firms see the profit → **enter** → they draw customers away → the existing firm's **demand curve shifts LEFT (and MR with it)** → the firm eventually breaks even. Entry continues **as long as profits still exist** | RULE | NH·Q | |
| `m10.lr.3` | **SR loss → exit**: some firms **exit** → their customers shift to the sellers who remain → remaining firms' **demand curves increase** until they break even → exit stops | RULE | NH·Q | |
| `m10.lr.4` | ⭐⭐ **THE PRECISE LONG-RUN CONDITION: ATC touches (is tangent to) the demand curve exactly at the output where MR = MC.** At that point the TR and TC rectangles are identical, so TR = TC and profit = 0 | RULE | NH·Q | **It is tangency AT THAT OUTPUT — not ATC at its minimum** |
| `m10.cap.1` | ⭐ **EXCESS CAPACITY** — a PC firm in LR equilibrium operates at the **most efficient point, the lowest per-unit cost on the LRATC curve**; a monopolistically competitive firm always operates **just shy of peak efficiency** — slightly higher cost per unit, producing fewer units | RULE | NH·Q | 🧠 **Both sources flag that the course describes the concept but never names it.** The textbook term is *excess capacity* |
| `m10.cmp.1` | **The recap comparison table** (number of firms · product · entry/exit · profit rule · SR outcome · LR profit) | LIST | NH·Q | Reproduced in both, identical content |
| `m10.cmp.2` | ⭐ **THE GENERAL PRINCIPLE: only a firm with barriers to entry can sustain profits in the long run** | RULE | NH·Q | |
| `m10.cmp.3` | **Price and output land between the two extremes:** producing **more than a monopoly but less than PC**, and charging **less than a monopoly but more than PC** | RULE | NH·Q | |
| `m10.g.1` | **Graph: SR monopolistic competition** — d, MR, MC, ATC, P, q\*, profit rectangle | GRAPH | NH | |
| `m10.g.2` | **Graph: LR monopolistic competition** — d tangent to ATC at q\*, P = ATC, ATC min to the right of q\*, the gap labeled **excess capacity** | GRAPH | NH·Q | Quiz SVG `gmclr` |
| `m10.err.1` | **Truncated transcript** — Source C / the toothbrush video cuts off mid-sentence at **5:49** on "charging less than monopoly but more…" | CORR | NH | The completion is almost certainly "…than a perfectly competitive market," **but that phrase is not in the submitted text** |
| `m10.err.2` | **Three transcription slips in the monopolistic competition video** | CORR | **H** | (a) "But it's in the **short run** where we're going to see some differences" → from context must be **long run**, since the speaker is transitioning into the long-run analysis. (b) "when they enter the **firm**" → "enter the **market**." (c) "this **highland** area is our total cost" → almost certainly **"highlighted."** **Absent from the notes' corrections file** |
| `m10.prob.1` | **Diagram A** graph-reading problem | EX | **N** | MR = MC at **Q = 300**. ATC at that quantity reads **between $18 and $20**. The **$18 gridline is the ATC minimum**, which occurs at a **higher quantity (~Q = 350)** — so at Q = 300 the ATC value sits slightly above $18. *(The alternative reading of exactly $18 was argued and rejected.)* **Absent from the HTML** |
| `m10.prob.2` | **Diagram B** graph-reading problem | EX | **N** | MR = MC at **Q = 400 units/week**, with **P = $30** read up to the demand curve. At 350 units MR still exceeds MC, so the firm would gain by expanding — **350 is the trap answer**. ⚠️ The notes also state Q = 400 is where MC crosses ATC on that diagram — see §3.9. **Absent from the HTML** |
| `m10.gap.1` | The monopolistic-competition page promises "screencasts" (plural) and a problem set; **no McGlasson transcript and no problem set were submitted** | GAP | NH | |

---

### Module 11 — Market Failure

Legacy topics: `m11.def`(7) `m11.neg`(7) `m11.rem`(5) `m11.info`(4). Total 23 — **the thinnest module, and the one where the HTML is a strictly earlier snapshot than the notes.**

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `m11.def.1` | **Market failure = when a market does not operate efficiently** | DEF | **H**·Q | |
| `m11.def.2` | ⭐ **The efficiency of markets rests on one quiet assumption: that only the buyer and the seller are affected by the transaction.** Break it and you get third-party effects and inefficiency | RULE | **H**·Q | |
| `m11.def.3` | **THE FOUR SOURCES OF MARKET FAILURE: externalities · public goods · asymmetric information · the free rider problem** | LIST | NH·Q | Externalities is the one developed most fully in the submitted material |
| `m11.def.4` | **Externality (also called a spillover)** = the effect of a market exchange on a third party **external to** the exchange | DEF | NH·Q | |
| `m11.def.5` | **Positive externality → the private market supplies TOO LITTLE.** Education is the standard example | RULE | NH·Q | |
| `m11.def.6` | **Negative externality → the market supplies TOO MUCH.** Pollution is the standard example | RULE | NH·Q | |
| `m11.def.7` | ⭐ **THE ROOT CAUSE OF BOTH: producers and consumers receive the WRONG SIGNALS.** Prices fail to reflect the full costs or benefits | RULE | NH·Q | |
| `m11.cost.1` | **Private cost** — the costs the transacting firm actually pays | DEF | NH·Q | |
| `m11.cost.2` | **External cost** — the costs borne by third parties, which the firm avoids paying | DEF | NH·Q | |
| `m11.cost.3` | **Social cost = private + external** | FORM | **N** | ⚠️ The equation is stated in the notes; **the HTML shows the social-cost curve on a graph but never writes the identity** |
| `m11.cost.4` | **Internalize** — to make a firm bear a cost it was previously pushing onto others. That's the entire point of a corrective tax | DEF | NH·Q | |
| `m11.neg.1` | ⭐ **The steel-mill mechanism:** the firm pays for labor, capital, energy and raw materials — but **NO ONE OWNS THE AIR**, so it does not pay for using it. Because those external costs are avoided, its **private costs are lower than the true costs to society**, which is why its supply curve sits **BELOW** the true social-cost curve | RULE | NH·Q | H phrasing: "it takes in clean air and returns dirty air" |
| `m11.neg.2` | Neighbors suffer **disease, dirty houses, property damage, and falling property values (a real loss of wealth)** | EX | NH·Q | |
| `m11.neg.3` | **Result: the market OVERPRODUCES.** Market quantity is **above** the efficient quantity | RULE | NH·Q | |
| `m11.neg.4` | **Driving a car — separating the two cost types** | EX | NH·Q | **Private:** purchase, maintenance, insurance, fuel. **External:** smog and emissions, congestion, highway wear, climate effects. H adds the consequences: health problems and accelerated climate change |
| `m11.neg.5` | **Everyday small-scale versions:** a loud stereo at 2am, a barking dog, a 7am leaf blower | EX | NH·Q | |
| `m11.rem.1` | **Pollution tax / corrective tax:** estimate the external cost, then tax the firm that amount, forcing it to **internalize** | RULE | NH·Q | H adds the **weakness: requires knowing the exact size of the external cost** |
| `m11.rem.2` | **Regulation:** prohibit the activity outright, or mandate a specific abatement technology | RULE | **H**·Q | **Weakness: the regulator must know the best available technology for every industry.** Notes list "regulation" as a remedy but not its weakness |
| `m11.rem.3` | **Tolls** as a remedy | RULE | **N** | |
| `m11.rem.4` | ⭐ **Most economists prefer the pollution tax — two stated reasons:** (1) it moves society toward the **efficient level of output**; (2) it gives firms an **ongoing incentive to innovate and reduce pollution further**, which a fixed technology mandate does not | RULE | **H**·Q | **Absent from the notes** |
| `m11.pos.1` | **Positive externalities:** benefits spill over to third parties, so the market **underproduces** | RULE | **N** | |
| `m11.pos.2` | Examples: **education, inoculations, and Silicon Valley clustering** (firms benefit from each other's proximity and knowledge) | EX | **N** | **Absent from the HTML** |
| `m11.pos.3` | **Remedy = subsidy**, which mirrors the corrective tax. 🔗 Same mechanism as the tax/subsidy determinants back in **Module 3**: a tax raises per-unit cost, a subsidy lowers it | RULE | **N** | **Absent from the HTML** |
| `m11.pos.4` | ⭐ **TECHNOLOGY SPILLOVERS ARE THE EXCEPTION — note the asymmetry** | RULE | **N** | Subsidies would require **measuring** the spillover, and technology spillovers are difficult to measure. A **patent** lets the breakthrough firm capture most of the profits → **internalizes the externality** → restores the incentive to invest in R&D. The source calls patent protection "one of the most effective ways" to handle spillovers. **⭐ So: negative externality → tax. Standard positive externality → subsidy. Technology spillover → PATENTS (property rights), NOT subsidies. The reading explicitly asks you to distinguish these.** **Entirely absent from the HTML** |
| `m11.pub.1` | **Two defining properties: RIVAL** (one person's consumption prevents another's) and **EXCLUDABLE** (easy/cheap to keep non-payers from consuming) | DEF | **N** | **Absent from the HTML** |
| `m11.pub.2` | **Private good** — rival ✓ excludable ✓ — cheeseburger, food, clothing, cars, houses | LIST | **N** | |
| `m11.pub.3` | **Public good** — rival ✗ excludable ✗ — **national defense** | LIST | **N** | Source's definition: consumable simultaneously with everyone else even if you don't pay |
| `m11.pub.4` | **Common resource** — rival ✓ excludable ✗ — **ocean fish, congested freeways, the Internet** | LIST | **N** | |
| `m11.pub.5` | 🧠 The 2×2 grid has a **fourth cell — excludable but non-rival**, sometimes called a **club good** or artificially scarce good. **The source does NOT cover it. Don't assume it's on the exam** | META | **N** | Explicitly marked as a Claude note |
| `m11.fr.1` | **Free rider** = a person who benefits from something without expending effort or paying for it | DEF | **N** | |
| `m11.fr.2` | ⭐ **The national-defense numerical example** | EX | **N** | See §3.11. **Punchline: if everyone attempts to take a free ride, the ride will not exist.** Therefore the **free-rider problem prevents the private market from supplying efficient amounts of public goods** → government provides them |
| `m11.cr.1` | **Common resources = goods owned by everyone and therefore owned by no one.** No ownership → **little incentive to conserve** or use efficiently | RULE | **N** | |
| `m11.cr.2` | **Tragedy of the commons** = private incentives failing to provide adequate maintenance of public resources | DEF | **N** | |
| `m11.cr.3` | **Fish:** rival (a fish taken isn't available to others) + non-excludable (anyone with a boat and a rod can catch one) | EX | **N** | |
| `m11.cr.4` | **"Freeway" is a misnomer** — no property rights, so you can't exclude others, so drivers compete for limited space → **congestion as a negative externality** | EX | **N** | |
| `m11.cr.5` | **Internet:** simultaneous access → overcrowding → the site slows down | EX | **N** | |
| `m11.cr.6` | **Solutions to the common-property-rights problem:** assigning property rights, and charging for use (tolls) | RULE | **N** | |
| `m11.info.1` | **Asymmetric information** — one party to a transaction knows more than the other | DEF | NH·Q | |
| `m11.info.2` | **Disclosure theory** holds that sellers voluntarily disclose their superior information — **but it isn't individually rational** for a seller to disclose truthfully, and **the buyer knows that**, which undermines the disclosure even when it happens | RULE | **H**·Q | Disclosure is only perceived as truthful **if the seller is punished for failing to reveal exchange-relevant information.** **Absent from the notes** |
| `m11.info.3` | **George Akerlof** won the **Nobel Prize** for analyzing this in the **used car market** — the **lemons problem** | EX | NH·Q | |
| `m11.info.4` | **Adverse selection** — the market problem Akerlof analyzed; the informed party's private knowledge skews **who participates** in the market and **on what terms** | DEF | NH·Q | |
| `m11.g.1` | **Graph: negative externality** — D, S = private cost, a social-cost curve above it, Q_efficient < Q_market, band labeled **overproduction** | GRAPH | **H** | **Not in `GRAPHS`; no quiz item uses it.** A coverage hole |
| `m11.g.2` | **Graph: positive externality** (social benefit above private benefit, underproduction) | GRAPH | — | **Exists in NEITHER source.** Must be authored |
| `m11.err.1` | ⚠️ **"Moral hazard" appears ONLY in a figure/inset caption**, alongside asymmetric information and adverse selection, **with no body-text definition anywhere in the reading** | CORR | NH | Treat as possibly testable but **undefined by this source** |
| `m11.meta.1` | **Module number was never confirmed.** It follows the monopolistic competition module | GAP | NH | |
| `m11.meta.2` | **Four video transcripts referenced in the reading were never submitted**, attribution unknown for all four — **not assumed to be McGlasson** | GAP | NH | H names them: a market-failure overview; externalities (costs and benefits of positive and negative); public goods (non-excludable and non-rivalrous); the Akerlof lemon problem |
| `m11.meta.3` | **Deadline attached to this module's work: July 26 at 11:00pm** | META | **N** | |

---

### Cross-module reference content

| ID | Concept | Type | Src | Detail |
|---|---|---|---|---|
| `ref.two.1` | ⭐ **"Two diagrams carry the whole course."** Modules **2–6 are all one graph** (a market: D, S, P\*, Q\*). Modules **7–10 are all a second graph** (a single firm: cost curves + marginal revenue). Almost every question asks you to **read a point, move along a curve, or shift a curve** on one of those two pictures | META | **H** | The single most valuable organizing idea in either source. **Absent from the notes.** It should be the spine of the course home page |
| `ref.which.1` | **"Which graph do I draw?" decision table** | RULE | **H** | Whole market → the market diagram (M2–6) · one firm's output decision → the firm diagram (M7–10) · a PC firm → **both, side by side** · value created or destroyed → the market diagram with shaded CS/PS/DWL (M6) · a third party harmed or helped → the market diagram with a **second cost curve for social cost above private cost** (market failure) |
| `ref.three.1` | ⭐ **THE THREE THINGS THAT NEVER CHANGE** | RULE | NH | 1. **MR = MC gives the quantity** — in every structure, always. 2. **The demand curve gives the price** at that quantity — never read price off MC or ATC. 3. **ATC at that quantity gives cost per unit**, and comparing it to P gives profit/loss/breakeven |
| `ref.one.1` | ⭐ **THE ONE THING THAT DOES CHANGE: the relationship between P and MR.** PC: horizontal firm demand → P = MR. Everyone else: firm demand slopes down → must cut price on all units → **MR falls faster than price** → P > MR | RULE | NH | |
| `ref.cmp.1` | **The market-structure comparison table** — 13 rows in the notes, 13 in the HTML, largely identical | LIST | NH | HTML adds a **"Course examples"** row: PC → wheat, milk, the Fulton Fish Market · MC → restaurants, coffee houses, clothing stores, beauty salons, hardware stores · Monopoly → utilities, patented drugs, postal service, Alcoa, De Beers |
| `ref.olig.1` | **Oligopoly is named as the fourth market structure but was never developed** in the assigned material | GAP | **H** | Only working definition anywhere in the corpus: "a handful of dominant firms" (§`m9.bar.10`) |
| `ref.conv.1` | **McGlasson's graded formatting rules** (5 non-negotiables) | META | NH | See `m3.conv.1–4` plus: **say "quantity demanded," not "demand," when you mean a point**, and **never write "demand equals supply"** |
| `ref.conv.2` | **Subscript notation table**: S1/S2 · D1/D2 · E1/E2 · P1/P2, Q1/Q2 · P\*/Q\* | META | NH | |
| `ref.conv.3` | **QR assignment page format**: name/course/date header · question restated in italics · line-by-line work shown · **answers underlined** · labeled, colour-coded graphs · written explanation in **plain student voice**, not polished academic prose | META | NH | |
| `ref.write.1` | **Discussion-post writing conventions** | META | **N** | Casual, conversational **first-person student voice** · contractions and informal phrasing · **no em dashes** · minimum **two paragraphs of 5–7 sentences each** · free of spelling and grammatical errors · **peer replies 5–7 sentences, addressed by name**, engaging the classmate's specific argument before extending it. **Absent from the HTML** |
| `ref.chain.1` | **The two chains worth memorizing verbatim** | RULE | **H** | Supply side: the M3 chain. Demand side: the income effect and substitution effect explain why the curve slopes down, and **both are movements along it** |

---

## 2. DELTA TABLES

### 2.1 In the legacy HTML but NOT in the notes

Authenticity judgement key: **🔒 course-authentic** (specific, source-attributed, carries source-level
detail an inventor wouldn't produce) · **🧠 derived** (explicitly flagged as such in the source) ·
**🧪 invented** (constructed for the quiz engine) · **❓ unverified** (plausible but no named source).

| # | Content | Where | Authenticity | Reasoning |
|---|---|---|---|---|
| D1 | **Elasticity formula `Ed = %ΔQD ÷ %ΔP`**, the sign convention, and the `\|Ed\| = 1` threshold | `v-m5`, `v-formulas` | 🔒 | Attributed to "Micro Ep. 16." The notes' module 5 is unusually thin (68 lines, no formula at all), consistent with a note-taking session that skipped a source. This is real course material the notes dropped |
| D2 | **Elasticity and total revenue — the revenue rule** (inelastic → raise price; elastic → lower price; electric company vs. airlines) | `v-m5`, `v-formulas` | 🔒 | Same source. Standard Ep.-series content, and the "both firms are behaving correctly / it depends" framing is idiosyncratic enough to be transcribed, not invented |
| D3 | **Cigarette worked example**: price ↑ 10% → smoking ↓ 7% → Ed = −0.7 → inelastic; plus **youth vs. adult smokers** | `v-m5` | 🔒 | The youth/adult sub-point (adults have more disposable income and a longer, stronger addiction → adult demand is *even more* inelastic) is a specific transcript detail |
| D4 | **Cigarette-tax policy tension** — revenue vs. health, can't fully get both | `v-m5` | 🔒 | |
| D5 | **A fifth elasticity determinant: competitive dynamics** (sole supplier inelastic; competitive market elastic), attributed to the course reading | `v-m5` | 🔒 but ⚠️ | Attributed to a named source, but **directly contradicts the notes' "four determinants"**. See C3 |
| D6 | **Broad category vs. specific product** (shoes in general = inelastic; black high-top basketball shoes = elastic) | `v-m5` | 🔒 | |
| D7 | **Basketball shoes (10%/20%), natural gas (10%/5%), unit elastic (20%/20%)** numeric illustrations | `v-m5` | 🔒 | Natural gas + cowboy boots appear in the notes without numbers; the HTML supplies them |
| D8 | **The four market structures named as a set, incl. oligopoly** | `v-m8`, `v-compare` | 🔒 | |
| D9 | **Perfect-competition advertising point**: firm-vs-firm advertising wasted; **industry-wide advertising works — "Got milk?", "Beef, it's what's for dinner"** | `v-m8` | 🔒 | Two real campaign slogans tied to a specific pedagogical claim; classic milk-market-video content |
| D10 | **"Easy entry ≠ zero barriers"** nuance | `v-m8` | 🔒 | |
| D11 | **P = AVC → indifferent** (the third shutdown case) | `v-m8`, `v-formulas` | 🔒 | Completes McGlasson's three-case shutdown screencast; the notes only captured two cases |
| D12 | **The firm's short-run supply curve = the portion of MC above minimum AVC** | `v-m8` | ❓ | Standard textbook result, no source named in the HTML, and the notes never mention it. **Flag for verification against the course instructions page before presenting as course-required** |
| D13 | **Shutdown case numbers**: ① q\*=50, P\*=$8, ATC=$10, AVC=$6 → AFC=$4, operating loss $100 vs. shutdown loss $200; ③ ATC=$10, AVC=$9, P=$8 | `v-m8` | 🔒 | Reuses the q\* = 50 firm from McGlasson's breakeven screencast, so it's the same worked firm — strong authenticity signal |
| D14 | **MR = MC = $5 at Q = 4** in the PC worked table | `v-m8` | 🔒 | |
| D15 | **"Sharks"** framing for long-run entrants | `v-m8` | 🔒 | Odd enough to be a transcript quote |
| D16 | **Pure monopoly is rare; monopoly POWER is common** — Microsoft Windows, patented prescription drugs, cable companies | `v-m9` | 🔒 | |
| D17 | **The source's own five monopoly characteristics** (profit maximizer / price maker / high barriers / single seller / price discrimination) | `v-m9` | 🔒 | **Confirmed authentic by the fact that the HTML then criticises two of them** (§D18). An inventor doesn't invent a list and then attack it |
| D18 | **Two wording problems in the monopoly source**: "maximizing its **revenue**" (revenue ≠ profit) and price discrimination mis-explained as movement along demand | `v-m9`, `v-corrections` | 🔒 | Same reasoning. These are genuine source-level catches missing from `source-corrections.md` |
| D19 | **Output effect / price effect** named, plus the **$4 → $3 worked numbers** (+$3, −$2, MR = $1) | `v-m9` | 🔒 | The notes reference "the $4 → $3 example in the revenue table" without the arithmetic; the HTML supplies it. ✅ Verified: TR($4,2)=$8 → TR($3,3)=$9, ΔTR=$1 |
| D20 | **Existing customers benefit when the monopolist cuts price** | `v-m9` | 🔒 | |
| D21 | **Licensing as a legal barrier** — hair stylists, bartenders, contractors, electricians, plumbers | `v-m9` | 🔒 | A five-item occupational list is transcript-shaped |
| D22 | **Price discrimination: definition + Fulton Fish Market cross-reference** | `v-m9`, `v-glossary` | 🔒 | The cross-reference is 🧠 editorial, the definition is 🔒 |
| D23 | **The efficiency case against monopoly** — allocatively efficient quantity, DWL from missing units, government regulation by **price ceiling at the socially optimal price** | `v-m9` | 🔒 | The notes have "Objection 2 — inefficiency" but *no* DWL and *no* price-ceiling remedy |
| D24 | **Taxing a monopoly: per-unit vs. lump-sum** with the marginal-conditions logic | `v-m9` | ❓ | Standard intermediate-micro content, no source named, absent from the notes. **The strongest candidate for "invented or imported"** in the whole HTML. Keep, but label as an extension |
| D25 | **One Minute Economics barrier-type list** + **the economics of lobbying** + the **oligopoly definition** | `v-m9` | 🔒 | |
| D26 | **Monopolistic competition real-world examples**: restaurants, clothing stores, beauty salons, **video stores**, hardware stores, coffee houses | `v-m10` | 🔒 | "Video stores" dates the source material — an inventor writing in 2026 wouldn't add it |
| D27 | **Coffee house and restaurant illustrations**; **"monopolists of their own particular brands"** | `v-m10` | 🔒 | |
| D28 | **Three transcription slips in the MC video** (short run→long run; enter the firm→market; highland→highlighted) | `v-m10`, `v-corrections` | 🔒 | |
| D29 | **Chocolate-bar market full parameter set + both step-by-step adjustments** | `v-m4` | 🔒 | See §3.4 — fully internally consistent, and the HTML's Module 4 correction depends on these exact numbers |
| D30 | **"Sellers cut incrementally — 2%, then 5%, then 10%"**; **mean-reversion framing**; **"P and Q both come out to 3 is a coincidence"** | `v-m4` | 🔒 | |
| D31 | **Four demand-side and two supply-side equilibrium worked examples** (coffee/caffeine, bicycles/income, new cars/used-car prices, cars/gas prices; coffee/roasting cost ↓, cars/capital equipment ↑) | `v-m4` | 🔒 | Matches "Changes in Demand (four worked examples)" and "Changes in Supply (two worked examples)" **as described in the notes' own source-index** — an exact structural match |
| D32 | **Aliases**: excess supply/overproduction, excess demand/underproduction | `v-m4`, `v-glossary` | 🔒 | |
| D33 | **Technology determinant numbers**: 100 units/hr @ $100 = $1/unit → 200 units/hr @ $100 = $0.50/unit | `v-m3` | 🔒 | |
| D34 | **Computer chips → EV market**, **GM and Ford enter**, **oil tax is hypothetical (oil is actually subsidized)**, **gas-car makers expecting a price drop produce more NOW** | `v-m3` | 🔒 | The "oil is actually subsidized in reality" aside is a live-narration hedge; nobody invents that |
| D35 | **Income effect ≠ income as a determinant** callout | `v-m2` | 🔒 | |
| D36 | **Free community college tuition → textbooks** two-market example (price of a complement) | `v-m2` | 🔒 | |
| D37 | **"Don't skip the word 'expect'"** + the financial-markets tie-in | `v-m2` | 🔒 | |
| D38 | **McGlasson groups the determinants into FIVE** (substitutes + complements as one heading) vs. the textbook's six | `v-m2` | 🔒 but ⚠️ | See C1 |
| D39 | **Allocative efficiency** named and defined as "social surplus is maximized at equilibrium" | `v-m6`, `v-glossary` | 🔒 | |
| D40 | **Barbershop example**: FC = $160/day, $80/barber/day, TC at 2 barbers = $320 | `v-m7` | 🔒 | ✅ Reconciles exactly with the notes' `m7.err.1` correction, which uses those same parameters. Decisive proof of authenticity |
| D41 | **Pizza Shack**: TFC $1,600 + TVC $2,400 = TC $4,000 at Q = 800 → ATC $5, AFC $2, AVC $3 | `v-m7` | 🔒 | ✅ Internally consistent |
| D42 | **The pizza-shop table with FC = $20**: Q 0–4, VC 0/20/34/50/80, TC 20/40/54/70/100, MC —/20/14/16/30 | `v-m7` | 🔒 | ✅ Verified against ΔTC. The notes know FC = $20 exists but **never reproduce the table** |
| D43 | **Table column order**: labor → Q → FC → VC → TC → ATC → AVC → MC | `v-m7` | 🔒 | |
| D44 | **Specialization explains the FALLING portion of MC** (Clifford over-compresses) | `v-m7`, `v-corrections` | 🧠 | Explicitly framed as a correction to the source — a derived improvement, correctly labeled |
| D45 | **The pull effect explained** (not just named) + the quiz-grade analogy | `v-m7` | 🔒 | Notes name "the pull effect" as bare terminology; the HTML supplies the mechanism |
| D46 | **Box method formulas** TC = ATC×Q, VC = AVC×Q, FC = AFC×Q, with Clifford's Q = 5 reading (MC $20, ATC $14, AVC $12, AFC $2 → TC $70, VC $60, FC $10) | `v-m7`, `v-formulas` | 🔒 | ✅ Verified against Clifford's FC=$10 table |
| D47 | **"No MC at Q = 0"**; **"six cost concepts, MC is the most important"**; Clifford's quote about MC and ATC | `v-m7` | 🔒 | |
| D48 | **Theory of the firm** intro; **short run defined by flexibility, not months**; FC examples (lease, machinery, R&D, brand advertising); chip-fab vs. truck-rental contrast | `v-m7` | 🔒 | |
| D49 | **Disclosure theory** in asymmetric information | `v-m11` | 🔒 | Specific and non-obvious ("disclosure is only perceived as truthful if the seller is punished for failing to reveal") |
| D50 | **Regulation's weakness** + **"most economists prefer the pollution tax," with two reasons** | `v-m11` | 🔒 | |
| D51 | **"Two diagrams carry the whole course"** framing + the two hero SVGs | `v-home` | 🧠 | Editorial synthesis, not from a source. **Keep it — it's the best pedagogical idea in either artifact** |
| D52 | **"Which graph do I draw?" decision table** | `v-compare` | 🧠 | Editorial synthesis |
| D53 | **The 10 quiz SVGs (`gcost`, `gpcprofit`, `gpcloss`, `gmono`, `gmclr`, `gshift`, `gsurplus`, `gceiling`, `gelastic`, `gmove`) and all their parameters** | data script | 🧪 | **NONE of these numbers are course numbers.** All ten are constructed. All ✅ internally consistent (verified — §3.12–3.20). They must be labelled as practice constructions, never presented as course examples |
| D54 | **All 392 `BANK` items** and the `TOPICS` taxonomy | data script | 🧪 wrapper / 🔒 content | The item *wording* is authored; the *facts and numbers inside* are traceable to the notes and prose in every case sampled |
| D55 | **HTML-only glossary terms**: invisible hand · elasticity · allocative efficiency · short run · the pull effect · product differentiation · market failure · price discrimination | `v-glossary` | 🔒 | |

### 2.2 In the notes but NOT in the legacy HTML

| # | Content | Where | Why it matters |
|---|---|---|---|
| E1 | **Module 11: the entire public-goods / free-rider / common-resources half of the module** | `10-module-11-…md` L76–121 | ~45 lines of the richest module content in the corpus: the rival/excludable 2×2, the private/public/common-resource table, national defense, the tragedy of the commons, fish, freeways, the Internet, property rights and tolls. **The HTML explicitly says this material "hasn't yet been developed."** The HTML is a strictly earlier snapshot here |
| E2 | **Module 11: positive externalities in full** — underproduction, education/inoculations/**Silicon Valley clustering**, the **subsidy** remedy, and the Module 3 cross-link | same, L55–63 | |
| E3 | **Module 11: ⭐ the technology-spillover asymmetry** — spillovers are hard to *measure*, so **patents** (property rights) rather than subsidies. "The reading explicitly asks you to distinguish these" | same, L65–74 | **The single highest-value exam item missing from the HTML.** It is a three-way discrimination question (tax / subsidy / patent) that the source flags as explicitly tested |
| E4 | **Module 11: the national-defense numeric example** ($100 × 100 million households = $10 billion) and the free-rider punchline | same, L96–105 | The only numeric example in the whole market-failure module |
| E5 | **Module 11: `social cost = private + external` written as an identity** | same, L25 | The HTML draws the curve but never writes the equation |
| E6 | **Module 11: club good** 🧠 note (excludable, non-rival — the 4th cell the source doesn't cover) | same, L88–90 | An honest "don't assume this is on the exam" guardrail |
| E7 | **Module 11 deadline: July 26 at 11:00pm** | same, L136 | |
| E8 | **Module 9: the whole "Is monopoly bad?" section** — Objection 1 equity/fairness; Objection 2 inefficiency *(the source says most economists consider this the more serious one)* | `08-module-09-…md` L92–100 | The HTML has efficiency content but not the two-objection structure or the "most economists" ranking |
| E9 | **Module 9: the innovation debate** — American railroads (little R&D, killed by substitute transport modes); the counter-argument (Microsoft, IBM, Polaroid, Xerox; innovation is often *how* monopoly is obtained; patents expire → ongoing incentive) | same, L102–114 | ~13 lines, entirely absent from the HTML. Prime discussion/free-response material |
| E10 | **Module 9: "unique product with no close substitutes"** as an explicit characteristic | same, L18 | Present in the notes' 5-characteristic list, absent from the HTML's (which uses the source's different 5) |
| E11 | **Module 10: Diagram A and Diagram B graph-reading problems** with their parameters and the rejected-alternative reasoning | `09-module-10-…md` L99–116 | Real course problem-set items. The HTML has none of them |
| E12 | **Module 8: cost-curve area questions** — labeled rectangles **edbg = Total Fixed Cost = $4,000** and **edcf = Loss = $1,000** | `07-module-08-…md` L127–128 | Course problem-set items. Underlying diagram not captured — see §3.10 |
| E13 | **Module 8: MC table question** — profit-maximizing output at **Q = 14 units**, where **MC = MR = $13** | same, L129–130 | Course problem-set item. Table not captured — see §3.10 |
| E14 | **Module 8: "two answers reported wrong but never identified"** and which candidates are shakiest | same, L132–134 | An open loop the site should surface, not hide |
| E15 | **Module 8: accounting profit** defined (explicit costs only) as the contrast to economic profit | same, L86–87 | The HTML defines economic profit but never names accounting profit |
| E16 | **Module 8: losses cause exit, which pushes price back up until survivors break even** | same, L105–106 | The HTML covers entry but not the exit half |
| E17 | **Module 7: ⭐ "a manager's salary is also a fixed cost"** — flagged as a good exam distractor since salary *feels* like labor | `06-module-07-…md` L20–21 | A named trap, absent from the HTML |
| E18 | **Module 7: Clifford's full FC = $10 table** (7 rows) and his worked averages | same, L41–57 | The HTML uses Clifford's Q = 5 column for the box method but **never reproduces the table.** ✅ Fully verified — §3.6 |
| E19 | **Module 7: 🔗 "ABC LLC has a Fixed Cost of $10…" IS Clifford's exact table** | same, L59–61 | A cross-source identity worth surfacing as a study tip |
| E20 | **Module 7: the graded QR assignment** — $75/day per unit of labor, anchors VC = $375, TC = $1,300, MC = $45, five calculations, two graphs, four-page PDF | same, L100–108 | ⚠️ Parameter set incomplete — §3.8 |
| E21 | **Module 7: `At Q = 0, TC = FC`** stated explicitly | same, L23 | |
| E22 | **Module 5: the good is named "Diet Frizzy Cola"** | `04-module-05-…md` L61 | The HTML flattens it to "a diet cola." Keep the specific name — it makes the item findable in the Canvas quiz |
| E23 | **Module 5: the rubber-band analogy is ONLY an analogy** — the video's whole point was warning against taking it literally | same, L12–14 | The HTML uses the analogy straight, losing the caution |
| E24 | **Module 5: Canvas quiz ID 518812**; luxury cars = elastic; prescription meds / electricity / basic food = inelastic; "caught mid-quiz once already" | same, L4, L33, L36–38 | |
| E25 | **Module 4: the two determinant-review lists as given in the equilibrium screencast**, incl. **"government regulation"** on the supply side | `03-module-04-…md` L52–57 | Not in McGlasson's canonical six from Module 3 — a genuine list-membership discrepancy the site should show |
| E26 | **Module 4: the Episode 14 attribution correction** (matched content already retained under another attribution) | same, L85–88 | |
| E27 | **Module 2: four worked scenarios** — price of a substitute for chicken ↑ · price of a complement to chicken ↑ · salmonella scare → chicken · price of fish falls · the P1→P2→P3 / A→B→C movement | `01-module-02-…md` L80–90 | The HTML replaces the chicken family with a car/tuition family |
| E28 | **Module 2: "size / composition of population" as a SEPARATE 3rd determinant** with the aging-population example | same, L40–41 | The HTML merges it into #2 |
| E29 | **Module 2: tablets got cheaper → demand for laptops fell** (substitute example) | same, L49 | |
| E30 | **Module 3: MRU graphing practice tools** as a named source | `02-module-03-…md` L4 | |
| E31 | **`assignments/completed-assignments-log.md` in its entirety** — 4 QR assignments and **6 discussion posts** | whole file | See E32–E37. The HTML says outright: "Practice questions, quiz items and assignment prompts are deliberately left out." That is a deliberate omission the rebuild should reverse |
| E32 | Discussion: **economic systems / meritocracy** — 2 reasons (incentives; fairness). Peer reply to Sole Antonini | log L33–36 | |
| E33 | Discussion: **education — skill building vs. signaling** (Cowen vs. Tabarrok): Scandinavian schooling studies, self-employed earners, South Korea's growth; the **peacock tail** analogy, unnecessary degree requirements, conscientiousness signaling. Peer reply to Caroline Bolanos | log L38–42 | |
| E34 | Discussion: **Big Tech monopolies** (Kat Chrysostom video): data ownership, the **78% digital ad market share** figure, individuals owning and being compensated for personal data. Peer reply to Alexander Brick, distinguishing earned dominance from data lock-in. ⚠️ *statistics flagged for verification against the actual video* | log L44–48 | Ties directly to Module 9 |
| E35 | Discussion: **perfect competition as a real-world model** — argued NOT accurate, using Graddy's two findings. Peer reply to Evelyn Kruger | log L50–55 | Ties directly to Module 8 |
| E36 | Discussion: **Starbucks in Australia** — (1) expanded too aggressively: **87 stores** before organic demand, **$105 million** in losses, **61 locations closed in 2008**; (2) failed to adapt to Australia's cafe culture (mid-20th-c. Italian and Greek immigrant influence, local barista relationships, espresso over commodity coffee). **Gloria Jean's** as the contrasting success (adapted its menu, franchised by Australians). Peer reply to Alexander Brick | log L57–63 | Ties to Modules 2 and 10 |
| E37 | Discussion: **intangible values of work** (Barry Schwartz TED talk, concurrent course) — connected to Tim Kasser/materialism and to course supply/incentives material. Peer reply to Ines Graham on "idea technology" and Adam Smith | log L65–68 | |
| E38 | **Writing conventions** for discussion posts (`ref.write.1`) | log L72–77 | |
| E39 | **`open-items.md` in its entirety** — 4 attribution questions, 5 never-submitted blocks, 3 content gaps | whole file | The HTML's corrections page covers *most* of this but not all — see §5.2 |
| E40 | **Notes glossary terms missing from the HTML glossary** (14): asymmetric information · AFC · AR · ATC · AVC · common resource · excludable · free rider · Golden Rule · marginal revenue · monopolistic competition · monopoly · perfect competition · public good · quantity supplied · rival · tragedy of the commons | `reference/glossary.md` | The HTML glossary is ordered pedagogically (order of introduction) and drops the cost/revenue acronyms entirely |
| E41 | **`00-README.md` notation conventions** (→, ⚠️, ⭐, *(Claude note: …)*) | README L35–43 | The provenance vocabulary. The new site needs an equivalent, visible badge system |
| E42 | **"Module 1 predates this knowledge base — no notes were built for it"** | README L44–47 | An explicit, honest scope boundary |

### 2.3 Direct conflicts — the two sources disagree

These are not gaps. They are contradictions, and each one needs an adjudicated answer in the rebuild.

| # | Conflict | Notes say | HTML says | Recommended resolution |
|---|---|---|---|---|
| **C1** | **Number of demand determinants** | **Six**, with "number of consumers" (#2) and "size/composition of population" (#3) as **separate** items. Carries a 🧠 hedge: "some printings fold these together… if the exam asks for exactly six by name, **use the instructor's spoken list over the book's numbering**" | **Five**, merging them into "Number and composition of consumers," and explains the discrepancy the other way: "the textbook's figure lists six; **McGlasson groups them into five**, because she treats substitutes and complements as one heading rather than two" | **The two explanations are incompatible** — they attribute the merge to different pairs. Present **both lists explicitly**, teach the union, and make the count itself a flagged uncertainty rather than picking one. The notes' own advice (prefer the instructor's spoken list) should be surfaced verbatim |
| **C2** | **OpenStax demand page range** | pp. ~48–57 | pp. 52–57 | Use **pp. 52–57** (the HTML's is unhedged; the notes' carries a `~`) |
| **C3** | **Number of elasticity determinants** | **Four**, exhaustive. "**Not on the list:** government regulations. Also not on the list: availability of close complements" | **Four from the videos + a fifth from the course reading: competitive dynamics** | Teach **four as the canonical answer** (the notes are emphatic and tie it to a live quiz distractor) and present **competitive dynamics as a fifth the course reading adds**. Never make "how many are there?" a graded item |
| **C4** | **Order of the elasticity determinants** | 1 substitutes · 2 necessity/luxury · 3 budget share · 4 time | 1 necessity/luxury · 2 budget share · 3 substitutes · 4 time | Order is not load-bearing here (unlike McGlasson's supply six, where the notes explicitly say "in her order"). Adopt the HTML's order (it matches the Part 2 video's structure) but **never test ordering** |
| **C5** | **Module 4's inconsistent-figure correction** | Vague: "a quantity supplied figure that doesn't square with the surrounding logic… re-derive from the graph" | Precise: the transcript says QS goes **"from 200 to 150"** as price rises; must be **250**, since 350 − 250 = a shortage of 100 | **Use the HTML's version.** ✅ Independently verified against the chocolate market's linear schedules (§3.4) |
| **C6** | **Module 7's "$20 to $14" narration glitch** | Frames it as an **arithmetic error**: MC "from $20 to $14 between the first and second units, **inconsistent with the underlying math**" | Frames it as a **phrasing** problem: the values are right, the narration should have said **TC goes from $40 to $54, an increase of $14, so MC is $14** — not "a range" | **Use the HTML's version.** ✅ The pizza-shop table (VC 0/20/34/50/80) gives MC = 20 then 14 exactly. The notes' framing is itself wrong and should be corrected in the rebuild, with the correction noted |
| **C7** | **Monopoly's five characteristics** | one firm · unique product · blocked entry · price maker · faces the entire market demand curve | profit maximizer · price maker · high barriers to entry · single seller · price discrimination *(with 2 of the 5 then criticised as badly worded)* | The HTML's list **is the source's list** (proven by the accompanying critiques). The notes' list is a **cleaned-up rewrite**. Show **the source's list as the source's**, with the two corrections attached, and offer the notes' version as the defensible restatement |
| **C8** | **Alcoa's dates** | "early twentieth century" | "late 1800s to the early 1940s" | Use the HTML's (more specific, and consistent with the actual Alcoa antitrust timeline) |
| **C9** | **Why MC is U-shaped** | Whole U attributed to the law of diminishing marginal returns (repeating Clifford) | Split: **specialization** for the falling portion, **diminishing returns** for the rising portion, with Clifford's version flagged as loose | Use the HTML's split, and **keep the flag** — the HTML explicitly says this is the answer if asked to explain the upward-sloping portion |
| **C10** | **Diet cola's name** | "**Diet Frizzy Cola**" | "a diet cola" | Use the notes' specific name |
| **C11** | **The Module 5 rubber band** | Only an analogy; the video's point was warning against taking it literally | Used straight as an explanatory device | Present it as the HTML does but **restore the notes' caution** as a callout |
| **C12** | **Module 10's characteristic count** | Four (many firms · differentiated but highly substitutable · easy entry/exit · a little market power) | Three ("the three basic characteristics": product differentiation · many sellers · free entry and exit) | The HTML's three is the source's enumerated list; the notes' fourth item (a little market power) is a consequence, not a listed characteristic. Teach three, note the fourth as the implication |

---

## 3. Every worked numeric example, with full reproducible parameter sets

Each block below is stated so a diagram or an exercise generator can rebuild it exactly.
✅ = I verified every derived figure. ⚠️ = flagged.

### 3.1 🔒✅ The hats market — Module 6 (McGlasson, the module's running example)

```
Demand:  linear, P-intercept $18,  slope 500 units per $1  →  QD = 500 × (18 − P)
Supply:  linear, P-intercept $2,   slope 500 units per $1  →  QS = 500 × (P − 2)
Equilibrium:  P* = $10,  Q* = 4,000 hats
```

| Quantity | At equilibrium | Under a **$6 price ceiling** |
|---|---|---|
| QD | 4,000 | **6,000** |
| QS | 4,000 | **2,000** |
| Shortage | 0 | **4,000 units** |
| Quantity traded | 4,000 | **2,000** (short side of the market) |
| Willingness to pay at the traded quantity | $10 | **$14** (= 18 − 2000/500) |
| **Consumer surplus** | **$16,000** = ½ × 4,000 × ($18 − $10) | **$20,000** = ½ × (12 + 8) × 2,000 |
| **Producer surplus** | **$16,000** = ½ × 4,000 × ($10 − $2) | **$4,000** = ½ × 2,000 × ($6 − $2) |
| **Total surplus** | **$32,000** | **$24,000** |
| **Deadweight loss** | — | **$8,000** |

✅ **Fully consistent.** DWL cross-checks as a triangle: ½ × (4,000 − 2,000) × ($14 − $6) = $8,000.
The QD = 6,000 and QS = 2,000 figures in the notes are exactly what the two stated intercepts and the
stated equilibrium imply, which independently confirms the parameter set.
⭐ Teaching point attached: **CS rose $16,000 → $20,000 while total surplus fell $8,000. Higher CS ≠ efficiency.**
⚠️ Source error attached: the screencast says the shortage is **"$5,000."** Correct: **4,000**, and it is a **quantity**.

### 3.2 🔒✅ Clifford / ACDC Econ cost table — Module 7 (**FC = $10**)

| Q | VC | FC | TC | MC | AFC | AVC | ATC |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 10 | **10** | — | — | — | — |
| 1 | 10 | 10 | **20** | **10** | 10 | 10 | **20** |
| 2 | 17 | 10 | **27** | **7** | **5** | 8.50 | 13.50 |
| 3 | 25 | 10 | **35** | **8** | 3.33 | 8.33 | 11.67 |
| 4 | 40 | 10 | **50** | **15** | 2.50 | **10** | 12.50 |
| 5 | 60 | 10 | **70** | **20** | **2** | **12** | **14** |
| 6 | 110 | 10 | **120** | **50** | 1.67 | 18.33 | **20** |

✅ Every MC verifies against ΔTC. The course's explicitly worked cells (bolded in the AFC/AVC/ATC columns):
**ATC(6) = $20 · AFC(2) = $5 · AVC(4) = $10 · ATC(1) = $20 · at Q = 5: AVC $12, AFC $2, ATC $14** — and
12 + 2 = 14 ✓, the identity holding at every row.
🔗 **This is the same table as the practice problem "ABC LLC has a Fixed Cost of $10 and Variable Costs as seen in the table."**
🔗 **This is also the source of the HTML's box-method reading at Q = 5** (MC $20, ATC $14, AVC $12, AFC $2
→ TC = $14×5 = $70 ✓, VC = $12×5 = $60 ✓, FC = $2×5 = $10 ✓, or TC − VC = $10 ✓).

### 3.3 🔒✅ The pizza-shop table — Module 7 (**FC = $20**, a different source)

| Q | VC | FC | TC | MC |
|---|---|---|---|---|
| 0 | 0 | 20 | 20 | — |
| 1 | 20 | 20 | 40 | **20** |
| 2 | 34 | 20 | 54 | **14** |
| 3 | 50 | 20 | 70 | **16** |
| 4 | 80 | 20 | 100 | **30** |

✅ Verified against ΔTC. MC dips 20 → 14 then climbs 14 → 16 → 30 — "MC dips then climbs" showing up in a table.
⚠️ **This table is the evidence that resolves conflict C6** (§2.3): the narration's "$20 to $14" is the
actual MC sequence, not an arithmetic error.

### 3.4 🔒✅ The chocolate-bar market — Module 4 (HTML only)

```
Demand:  ($1.60, 200) ($1.20, 300) ($0.80, 400)   →  linear, 250 units per $1
Supply:  ($1.60, 400) ($1.20, 300) ($0.80, 200)   →  linear, 250 units per $1
Equilibrium:  P*₁ = $1.20,  Q*₁ = 300  (perfectly symmetric)
```

| Price | QD | QS | Condition |
|---|---|---|---|
| $1.60 | 200 | 400 | **Surplus = 200** |
| $1.40 | 250 | 350 | Surplus = 100 |
| $1.20 | 300 | 300 | **Equilibrium** |
| $1.00 | 350 | 250 | Shortage = 100 |
| $0.80 | 400 | 200 | **Shortage = 200** |

✅ Every intermediate step in both worked adjustments falls exactly on these schedules.
**Surplus path:** $1.60 (surplus 200) → sellers cut → ~$1.40 (surplus 100, some suppliers exit as TR↓ →
profit↓, consumers slide down D) → ~$1.20 (cleared).
**Shortage path:** $0.80 (shortage 200) → sellers raise price → ~$1.00 (QS **250**, QD **350**, shortage 100)
→ ~$1.20. At each step: higher price → higher TR → higher profit → existing sellers produce more and
outside sellers enter.
⚠️ **This is what resolves conflict C5**: the transcript's "200 to 150" must be **250**, because 350 − 250 = 100.

### 3.5 🔒✅ The barbershop — Module 7 (the arithmetic-error case)

```
FC = $160 per day (space and equipment)
Labor is the ONLY variable cost, at $80 per barber per day  →  VC = barbers × $80
```

| Barbers | VC | FC | TC | Q (haircuts) | ATC |
|---|---|---|---|---|---|
| 2 | $160 | $160 | **$320** | 40 | **$8** ✅ (the reading's correct figure) |
| 5 | $400 | $160 | **$560** | 80 | **$7** ⚠️ (the reading says **$8** — error) |

✅ The correction verifies: AVC = $400 ÷ 80 = **$5**, AFC = $160 ÷ 80 = **$2**, so ATC = **$7**.
The example also embeds diminishing returns (20 haircuts/barber at 2 barbers, 16 at 5).

### 3.6 🔒✅ Pizza Shack — Module 7 (a third, separate parameter set)

```
TFC = $1,600   TVC = $2,400   TC = $4,000   Q = 800 pizzas
ATC = $4,000 ÷ 800 = $5   ·   AFC = $1,600 ÷ 800 = $2   ·   AVC = $2,400 ÷ 800 = $3
Identity check: $2 + $3 = $5 ✅
```

### 3.7 ⚠️ **Module 7 has FOUR mutually incompatible parameter sets, not two**

The notes warn about two (`FC = $20` vs `FC = $10`). The full set is:

| Set | Fixed cost | Unit | Source |
|---|---|---|---|
| Clifford / ACDC | **$10** | abstract units | Clifford video |
| Pizza shop | **$20** | pizzas | screencast (attribution unconfirmed) |
| Barbershop | **$160/day** | haircuts | course reading Part I |
| Pizza Shack | **$1,600** | pizzas | course reading Part II |

**Recommendation:** every Module 7 exercise must carry a visible "which firm are we in?" chip.
This is the single most likely source of a wrong answer in the whole course.

### 3.8 ⚠️ Module 7 QR assignment — **parameter set INCOMPLETE, not reproducible**

```
Each unit of labor costs $75 per day.
Pre-filled anchor values used to verify accuracy:  VC = $375  ·  TC = $1,300  ·  MC = $45
Five calculations required:  TC at Q=5 · VC at Q=12 · ATC at Q=15 · AVC at Q=20 · MC at Q=12
Two graphs: (1) FC, VC, TC vs. output;  (2) AVC, ATC, MC vs. output
Deliverable: print-optimized four-page letter-size PDF
```

⚠️ **Cannot be reproduced.** VC = $375 implies 5 units of labor, but the **production table mapping labor
to output was never captured**, and **FC is never stated**. TC = $1,300 and MC = $45 cannot be placed on
any row. Do not attempt to regenerate this assignment — present it as an archived assignment record only.

### 3.9 🔒 Perfect competition — the profit/loss/breakeven triple (McGlasson)

```
Same firm in all three cases:  q* = 50,  P* = $5   →  TR = $250 always.  Only ATC changes.
```

| Case | ATC | TC | Result |
|---|---|---|---|
| Economic profit | $3 | $150 | **+$100** |
| Breakeven | $5 | $250 | **$0** |
| Economic loss | $7 | $350 | **−$100** |

✅ Consistent. ⚠️ Instructor states explicitly that **these numbers are arbitrary, chosen for teaching**.
Teaching point: the loss rectangle is the same *size* as the profit rectangle but means the opposite.

### 3.10 🔒 Perfect competition — the shutdown triple (HTML only, same q\* = 50 firm)

| Case | Parameters | Decision |
|---|---|---|
| ① P between AVC and ATC | q\* = 50, P\* = **$8**, ATC = **$10**, AVC = **$6** → AFC = **$4** | **Keep operating.** Loss = ($10 − $8) × 50 = **$100**. Shutting down would lose the full fixed cost, $4 × 50 = **$200** |
| ② P = AVC exactly | — | **Indifferent.** The loss equals fixed costs either way |
| ③ P below AVC | ATC = **$10**, AVC = **$9**, P = **$8** | **Shut down.** Cannot cover variable costs |

✅ Consistent. Case ① is the clearest possible statement of *why* the rule is AVC and not ATC.

### 3.11 ⚠️ Perfect competition — the MR = MC worked table (**under-specified**)

```
Stated: MR = MC = $5 at Q = 4  (HTML).  "Profit per unit is tied at $4 for both Q = 3 and Q = 4" (both sources).
Target output = Q = 4, because MR = MC is the signal to stop expanding THERE.
```

⚠️ **Internally inconsistent as literally stated.** If *profit per unit* = P − ATC = $4 at both Q = 3 and
Q = 4, then ATC is identical at both quantities, which forces MC(4) = ATC = $1 — contradicting MC = $5.
**The economically coherent reading is that TOTAL profit is tied at $4**, which is exactly what MR = MC at
Q = 4 implies (the 4th unit adds $5 of revenue and $5 of cost, so total profit is unchanged from Q = 3).
**Both sources repeat the same mislabel.** The underlying table was never captured.
**Recommendation:** rebuild the exercise around total profit, and surface the ambiguity as a flagged note
rather than silently choosing.

### 3.12 ⚠️ Module 8 problem-set items — **NOT reproducible**

```
Cost-curve area question:  labeled rectangles  edbg = Total Fixed Cost = $4,000  ·  edcf = Loss = $1,000
Marginal cost table question:  profit-maximizing output Q = 14 units, where MC = MR = $13
```

⚠️ Neither the diagram (with its e/d/b/g/c/f vertices) nor the MC table was captured. **These are named
answers with no reproducible question.** Also: *two answers in this problem set were reported wrong but
never identified*; the shakiest candidates are the graph-read ATC values at Q\* and the MC table question —
so **the Q = 14 / $13 answer is itself suspect.** Surface both facts together.

### 3.13 🔒 Monopoly — the $4 → $3 revenue decomposition

```
Cut price from $4 to $3 to attract a 3rd customer.
  Output effect  = +$3   (revenue from the new unit)
  Price effect   = −$2   (the first 2 customers each now pay $1 less)
  MR = $3 − $2  = $1   <   P = $3  ✅
```
✅ Cross-check: TR(P=$4, Q=2) = $8 → TR(P=$3, Q=3) = $9, so ΔTR = $1. Exact.

### 3.14 ⚠️ Module 10 — Diagram A (notes only)

```
MR = MC at  Q = 300.
ATC at Q = 300 reads BETWEEN $18 and $20.
The $18 gridline is the ATC MINIMUM, which occurs at a HIGHER quantity, around Q = 350.
→ at Q = 300 the ATC value sits SLIGHTLY ABOVE $18.
(The alternative reading of exactly $18 was argued and REJECTED, because the ATC minimum
 and the MR = MC intersection occur at different quantities on this graph.)
```
Reproducible as a *reading task* but not as an exact-value task — the underlying image is gone.
The rejected-alternative reasoning is the valuable part and should become a hint-ladder step.

### 3.15 ⚠️ Module 10 — Diagram B (notes only) — **internally tense**

```
MR = MC at  Q = 400 units per week.  P = $30, read UP TO THE DEMAND CURVE.
At 350 units MR still exceeds MC, so the firm would gain by expanding — 350 is the trap answer.
"The Q = 400 point is ALSO where MC crosses ATC on that particular diagram."
```
⚠️ **The last clause contradicts the module's own headline principle.** If MC crosses ATC at the same
quantity where MR = MC, then the firm is producing at minimum ATC — which is the perfectly competitive
long-run result, not the monopolistically competitive one, and it collapses the very distinction
(`m9.trap.1`, `m10.cap.1`) that both sources insist on. It is geometrically *possible* for a short-run
diagram, but it is a pedagogically unfortunate coincidence.
**Recommendation:** reproduce Diagram B **without** the MC–ATC coincidence, or reproduce it as drawn and
attach an explicit "note that on this particular diagram these coincide — that is a property of this
drawing, not a rule" callout.

### 3.16 🔒✅ National defense / free rider — Module 11 (notes only)

```
Private protection is worth $100 to you.
100,000,000 households, each willing to contribute $100.
Total = 100,000,000 × $100 = $10,000,000,000  =  $10 billion  ✅
Free-rider reasoning: "if I don't give $100 and everybody else does, I'm equally well
protected PLUS I keep my $100."
Punchline: IF EVERYONE ATTEMPTS TO TAKE A FREE RIDE, THE RIDE WILL NOT EXIST.
```

### 3.17 🔒 Textbook gasoline schedule — Modules 3 & 4 (OpenStax)

```
Supply:  at $1.00/gal → 500 million gallons  ·  at $2.20/gal → 720 million gallons
Equilibrium:  $1.40/gal,  600 million gallons
```
✅ Not linear, and correctly so — this is OpenStax Table 3.4's actual (concave) schedule. No flag.

### 3.18 🔒✅ Module 3 technology determinant

```
Before:  100 units per hour at $100 total cost  →  $1.00 per unit
After:   200 units per hour at the same $100    →  $0.50 per unit
→ margin doubles at the same market price → supply shifts RIGHT
```

### 3.19 🔒 Module 5 elasticity numbers

| Example | %ΔP | %ΔQD | Ed | Class |
|---|---|---|---|---|
| Basketball shoes | +10% | −20% | −2.0 | **Elastic** |
| Natural gas | +10% | −5% | −0.5 | **Inelastic** |
| Unit-elastic illustration | +20% | −20% | −1.0 | **Unit elastic** |
| **Cigarettes** | **+10%** | **−7%** | **−0.7** | **Inelastic** |
| Percentage rationale — gum | $1 → $2 = **+100%** | — | — | vs. a textbook $100 → $101 = **+1%** |

✅ All consistent. **Note: the course uses simple percentage change, never the midpoint/arc formula.**
The midpoint method appears nowhere in either source — do not introduce it.

### 3.20 🔒 Module 8 quick revenue check

```
A firm sells 20 units at $10  →  TR = $200.
```

### 3.21 🔒 Module 3 QR assignment

```
Input price drops 30%  (high-end liquid-cooling systems + advanced power units,
inputs to AI cloud computing).
Chain: input price ↓30% → TC ↓ → profit (TR − TC) ↑ at every price → incentive ↑ → supply RIGHT, S₁ → S₂.
Two-market graph: input market left (price falls P₁ → P₂), AI cloud computing market right (S shifts right).
```

### 3.22 🔒 Discussion-post figures (assignments log)

| Figure | Context | Status |
|---|---|---|
| **78%** digital ad market share | Big Tech monopolies / Kat Chrysostom video | ⚠️ **Explicitly flagged in the notes for verification against the actual video** — never presented as a fact |
| **87 stores** opened, **$105 million** in losses, **61 locations closed in 2008** | Starbucks in Australia | 🔒 as recorded |
| **80%** → **under 40%** | De Beers world diamond output | 🔒 course source |
| **1980–2014** | chicken consumption rose while beef fell | 🔒 OpenStax |

### 3.23 🧪 The ten legacy quiz diagrams — **INVENTED, all verified consistent**

**None of these are course numbers.** All were constructed for the practice engine. They are pedagogically
sound and every derived value checks out, so they are reusable — but they must be visibly labelled as
practice constructions, never as course examples.

| Key | Parameters | Derived values used in items | ✅ |
|---|---|---|---|
| `gcost` | Cost family; axis P 8/16/24/32, Q 2/4/6/8. **At Q = 6: MC $16, ATC $12, AVC $9** | AFC = $12 − $9 = **$3** · TC = $12×6 = **$72** · VC = $9×6 = **$54** · FC = $3×6 = **$18** (= $72 − $54). MC > ATC ⇒ ATC rising | ✅ |
| `gpcprofit` | **Same cost family as `gcost`.** P = MR = AR = **$16**, ATC **$12**, AVC **$9**, **q\* = 6** | Profit/unit **$4** · total profit **$24** · TR **$96** · TC **$72** · implied FC **$18** | ✅ (MC = $16 at Q = 6 in `gcost` ⇒ MC crosses P = $16 at q = 6 — the two SVGs are the same firm) |
| `gpcloss` | Axis P 6/12/18/24. P = MR = **$11**, ATC **$14**, AVC **$8**, **q\* = 5** | Loss/unit **$3** · total loss **$15** · TR **$55** · TC **$70** · implied FC **$30**. "If price fell to $7 → shut down" | ✅ arithmetic. ⚠️ the $7 shutdown claim requires **min AVC > $7**; not readable from the labels alone — verify against the path geometry before reusing |
| `gmono` | Axis P 9/18/27/36, Q 2…14. D, MR, MC, ATC. **MR = MC = $10 at Q\* = 6.** P read off D = **$22**. ATC at Q\* = **$14** | Profit/unit **$8** · total profit **$48** · TR **$132** · TC **$84**. P $22 > MC $10 ⇒ allocatively inefficient | ✅ |
| `gmclr` | Axis P 6/12/18/24, Q 2…14. Monopolistic-competition long run. **q\* = 5** (MR = MC), **P = ATC = $14** (tangency), **ATC min at Q = 9** | Zero economic profit · the 5-vs-9 gap = **excess capacity** | ✅ — and the 5 ≠ 9 gap is exactly the point the notes insist on |
| `gshift` | Market. Axis P 7/14/21/28, Q 200…1000. D₁, D₂, S₁. **E₁ = ($12, 400)**, **E₂ = ($16, 600)** | Both P and Q rise; supply never moved (movement along S₁) | ✅ |
| `gsurplus` | Market. Axis P 4/8/12/16/20, Q 300…1200. **D intercept $16, S intercept $4, P\* = $10, Q\* = 600.** Both slopes 100 units per $1 | CS (A) = ½×600×($16−$10) = **$1,800** · PS (B) = ½×600×($10−$4) = **$1,800** · TS = **$3,600** | ✅ |
| `gceiling` | **Same market as `gsurplus`**, plus a **$7 ceiling** | QS = **300**, QD = **900**, shortage **600**, traded **300**. WTP at Q=300 = **$13**. CS = ½×(9+6)×300 = **$2,250** · PS = ½×300×($7−$4) = **$450** · TS = **$2,700** · **DWL = $900** (= ½×300×$6 ✓) | ✅ **Exemplary construction** — it reproduces the hats-market lesson at a second, independent parameter set |
| `gelastic` | Two panels, same price fall **$10 → $8 (−20%)**. **Market A: Q 100 → 180** (+80%, Ed = −4, elastic, flatter). **Market B: Q 100 → 115** (+15%, Ed = −0.75, inelastic, steeper) | Market B firm should **raise price** to raise TR | ✅ Uses simple % change, matching the course |
| `gmove` | Single D₁ with points A and B. Axis P 5/10/15/20, Q 100…500 | Movement along = change in **quantity demanded**; own price fell | ✅ |

**Coverage gaps in the quiz-graph set:** no supply-shift diagram (Module 3 has zero graph items), no
two-market panel, no total-cost-family diagram (FC/VC/TC stacked), no negative-externality diagram, no
short-run monopolistic-competition diagram, no monopoly-loss diagram, no price-floor diagram, and no
simultaneous-shift diagram.

---

## 4. Source corrections and open items that MUST be preserved and surfaced

The brief is explicit: these corrections are content, not bugs. Below is the **merged, deduplicated,
adjudicated** list — 20 corrections and 17 open items. The union is larger than either source alone.

### 4.1 Corrections — the merged canonical list

| # | Module | Correction | In notes | In HTML | Adjudicated statement |
|---|---|---|---|---|---|
| X1 | 2 | **"non-income determinants"** → **non-price determinants** | ✓ | ✓ | McGlasson repeatedly says "non-income determinants" where she means non-price. **Her list and her logic are correct; only the label is wrong. Read past it.** |
| X2 | 4 | Shortage-screencast quantity-supplied figure | vague | **precise** | The transcript says QS goes **"from 200 to 150"** as price rises. That has to be a transcription error for **250**. A higher price *increases* QS, and 250 is the figure that makes the arithmetic work: 350 − 250 = a shortage of 100. ✅ verified §3.4 |
| X3 | 5 | **Diet Frizzy Cola** labeled inelastic, justified by "many substitutes" | ✓ (named) | ✓ (unnamed) | More substitutes means **more elastic**. **By the video's own rule it should be elastic.** *(Later confirmed as an error by the quiz content itself.)* |
| X4 | 5 | **Expensive restaurant meal** labeled inelastic, justified by "a large portion of your food budget" | ✓ | ✓ | A larger budget share also means **more elastic**. **Should be elastic.** *(Also later confirmed.)* |
| X5 | 5 | **Auto repairs on your only car**, labeled inelastic because it's a necessity | ✓ | ✓ | **NOT an error — internally consistent and fine.** Keep it as the contrast case so the pattern is learnable, not just memorized |
| X6 | 6 | DWL screencast states the shortage as **"$5,000"** | ✓ | ✓ | **Two things are wrong.** The correct figure is **4,000**, and a shortage is a **quantity**, not a dollar amount. Use 4,000 units |
| X7 | 7 | Reading states **ATC = $8 per haircut at Q = 80** | ✓ | ✓ | Its own parameters give **$7**: AVC = $400 ÷ 80 = $5, AFC = $160 ÷ 80 = $2 → ATC = $7. **Its other figure, ATC = $320 ÷ 40 = $8 at Q = 40, is correct** |
| X8 | 7 | Clifford transcript renders **"ABC"** where he says **AVC** | ✓ | ✓ | Auto-caption error |
| X9 | 7 | **"Asymptote"** rendered **"asmtote"** | ✓ | ✓ | Auto-caption error |
| X10 | 7 | Screencast narration: MC "goes from **$20 to $14**" between units 1 and 2 | ✓ (mis-framed) | **✓ resolved** | **Use the HTML's resolution:** based on the total-cost values, what it should say is that **TC goes from $40 to $54, an increase of $14 — so MC is $14**, not a range. ⚠️ The notes' framing ("inconsistent with the underlying math") is itself incorrect; §3.3 proves the table is fine |
| X11 | 7 | Practice prompt lists **AFC twice** where **ATC** was intended | ✓ | ✓ | Duplicate label |
| X12 | 7 | The **MC formula alert** appears twice in the reading, **truncated both times** | ✓ | ✓ | |
| X13 | 7 | Clifford: "MC is U-shaped **because of the law of diminishing marginal returns**" | ✗ | ✓ | **Over-compressed.** Diminishing returns explains only the **upward** portion; the **downward** portion is **specialization**. Splitting the two causes is the defensible version, **and it's the answer if you're asked to explain the meaning behind the upward-sloping portion of MC** |
| X14 | 9·10 | Monopoly instructions page lists "profit maximizer" but explains it as charging a high price **"thereby maximizing its revenue"** | ✗ | ✓ | **Revenue is not profit.** The firm maximizes **profit, TR − TC, at MR = MC. Repeating the source's phrasing on an exam would be marked wrong** |
| X15 | 9·10 | The same page's characteristic 5 explains price discrimination as *"in an elastic market the firm will sell a high quantity if the price is less…"* | ✗ | ✓ | That describes **movement along a downward-sloping demand curve**, not price discrimination. **The real definition: charging different buyers different prices for the same good** |
| X16 | 9·10 | Monopolistic-competition video: *"But it's in the **short run** where we're going to see some differences"* | ✗ | ✓ | From context this has to be **the long run** — the speaker is transitioning into the long-run analysis |
| X17 | 9·10 | Same video: *"when they enter the **firm**"* | ✗ | ✓ | Should be **"enter the market"** |
| X18 | 9·10 | Same video: *"this **highland** area is our total cost"* | ✗ | ✓ | Almost certainly **"highlighted"** |
| X19 | 9·10 | Toothbrush video **truncated mid-sentence at 5:49** on *"charging less than monopoly but more…"* | ✓ | ✓ | The completion is almost certainly **"…than a perfectly competitive market," but that phrase is not actually in the submitted text.** Surface the truncation, don't paper over it |
| X20 | 11 | **"Moral hazard"** appears **only in a figure/inset caption**, alongside asymmetric information and adverse selection | ✓ | ✓ | **No definition anywhere in the body text.** Treat as **possibly testable but undefined by this source.** If it's testable you'll need the inset or the video |

### 4.2 The three standing principles (`source-corrections.md` L59–65)

These are the corpus's editorial constitution and should be visible in the rebuilt site, not buried:

1. **Flag rather than assume** source identity when a transcript's origin is unclear.
2. **Distinguish Claude-derived** calculations and conclusions from what the source explicitly stated.
3. **Never cross-contaminate numerical examples** between sources — each worked example uses its own
   parameters (Module 7's pizza shop FC = $20 vs. Clifford's FC = $10 is the clearest case).

Plus a fourth, from `v-corrections`: **the instructor states explicitly that the numbers in the perfect
competition profit examples are arbitrary, chosen for teaching.**

### 4.3 Open items — attribution questions

| # | Item | In notes | In HTML | Status |
|---|---|---|---|---|
| O1 | **Module 8 — firm-vs-market demand screencast (orange juice).** Instructor voice unclear; never confirmed whether McGlasson or the outside series | ✓ | ✓ | **OPEN.** Carried forward since the Module 8 session. HTML adds: "the content matches the course description, but the delivery style doesn't clearly match McGlasson's other recordings" |
| O2 | **Module 6 — the "Read it!" reading source.** CS/PS/social surplus/ceiling-floor passages share a header style but never carried a textbook name or page number the way the OpenStax Ch. 3 excerpts did | ✓ | ✓ | **OPEN.** Likely OpenStax (a later chapter) but unconfirmed |
| O3 | **The episode-numbered series (Episodes 14, 25, 26, 27).** Creator never identified; logged inconsistently across sessions | ✓ | ✓ **partly resolved** | **PARTLY RESOLVED by the HTML:** the monopolistic-competition video explicitly refers back to **Ep. 25 (toothbrushes and market structures), Ep. 26 (competition), Ep. 27 (monopoly)**. So the PC video in Module 8 and the monopoly + monopolistic-competition videos are **all one numbered series by a single non-McGlasson creator** — still unnamed. ⚠️ Note the notes' source-index files **Episode 14 under McGlasson**, while the HTML's source-index also lists "McGlasson Ep. 14." Whether Ep. 14 belongs to the same unnamed series or is McGlasson's own is **still open** |
| O4 | **Module 7 — pizza-shop screencast.** Transcript unattributed; style matched the established instructor pattern but never confirmed | ✓ | ✓ | **OPEN.** HTML files it as "attribution likely but unconfirmed" |
| O5 | **Module 7 — the course readings** read as OpenStax-derived but instructor-adapted; the classroom examples aren't OpenStax | ✗ | ✓ | **Filed as instructor-adapted** |
| O6 | **Module 8 — the formal market-structure definitions** on the instructions page may be OpenStax-derived, though the **"Did you notice?" boxes** and the **"I'm confused! / Clear up the confusion!" dialogue** are clearly the instructor's own commentary layered on top | ✗ | ✓ | HTML only. Note this reveals two named instructional devices in the course materials that appear nowhere else in the corpus |
| O7 | **Market failure — four referenced videos** have no transcripts and no known attribution. **Not assumed to be McGlasson** | ✓ | ✓ | **OPEN** |

### 4.4 Open items — material referenced but never submitted

| # | Module | Missing material |
|---|---|---|
| O8 | **4** | The **McGlasson screencast on simultaneous changes in demand and supply**, and the module's **graphing practice sets**. *(HTML adds: "the rule above is solid and comes from the assigned work, but there may be additional worked examples in that screencast")* |
| O9 | **7** | The **cost tables and graphics that didn't paste through**, the **MC formula alert** (truncated both times it appeared), and **the graphing lesson on the following page** |
| O10 | **9** | **Four embedded videos** named on the instructions page: (1) "Watch it! Barriers to Entry" · (2) "Watch it! Characteristics and Outcomes of Monopoly" · (3) "Watch it! Screencast on Graphing Monopoly" *(likely McGlasson, unconfirmed)* · (4) "View it! Monopoly Graph: Review & Practice" |
| O11 | **9** | **Images:** the **revenue table (P, Q, TR, AR, MR)**, two graph screenshots, the **"Cotton Monopoly Visual,"** and the **"Horizontal Demand Curve for PC Firm"** graphic |
| O12 | **10** | The page promises **"screencasts" (plural)** and a **problem set**; no McGlasson transcript and no problem set were submitted. Also graph images |
| O13 | **11** | **Four video transcripts** referenced in the reading. HTML names them: a **market failure overview**; **externalities** (costs and benefits of positive and negative); **public goods** (non-excludable and non-rivalrous definitions); the **Akerlof lemon problem** on asymmetric information in the used car market |

### 4.5 Open items — content gaps

| # | Gap |
|---|---|
| O14 | **"Moral hazard"** — figure caption only, no body-text definition (= X20). **Possibly testable, undefined by the source** |
| O15 | **Module 10 Source C transcript truncated at 5:49** (= X19) |
| O16 | **Module 8 problem set — two answers reported wrong but never identified.** Shakiest candidates: the **graph-read ATC values at the profit-maximizing quantity** and the **marginal cost table question** *(i.e. the Q = 14 / MC = MR = $13 item in §3.12 is itself under suspicion)* |
| O17 | **Module 11's module number was never confirmed.** It follows Modules 9·10 but has not been confirmed as Module 11. Both sources hedge it (`10-module-11-…md` line 3; HTML's `data-title` is literally *"Market failure"* with an eyebrow reading *"Module number unconfirmed"*) |
| O18 | **Module 1 has no notes at all** — "Module 1 predates this knowledge base." An explicit scope boundary |
| O19 | **Oligopoly** is named as the fourth market structure but **was never developed** in the assigned material |
| O20 | **Discussion-post statistics flagged for verification** — the 78% digital-ad-market-share figure was flagged for checking against the actual Kat Chrysostom video before submission, and there is no record that it was |

### 4.6 How these must be surfaced (constraints on the rebuild)

1. **Corrections are first-class content, attached to the concept, not quarantined on a "corrections" page.**
   Every one of X1–X20 sits on a specific skill (e.g. X6 belongs on `m6.dwl`, X13 on `m7.shape.3/4`).
   The legacy site gets this half-right: it inlines them in the module prose *and* aggregates them. Keep both.
2. **Never silently fix.** The user's brief is explicit. The pattern to preserve is: *state what the source
   said → state why it's wrong → state the correct version → say which one to write on an exam.*
   X14 is the model: "**Repeating the source's phrasing on an exam would be marked wrong.**"
3. **X5 is not a correction and must not be presented as one.** It is the control case.
4. **Open items are live, not archived.** O1–O20 should be resolvable/checkable state in the rebuilt site
   (an item can be marked resolved), because several of them (O3, O16, O20) are genuinely closable.
5. **Provenance badges are required.** The corpus uses four provenance levels — 🔒 source-stated,
   🧠 Claude-derived, ⚠️ source error, 🧪 practice construction. The notes encode this with `⭐ / ⚠️ /
   *(Claude note: …)*`. The rebuild needs a visible equivalent, especially so the 🧪 quiz numbers
   (§3.23) are never mistaken for course numbers.
6. **Cross-contamination guards.** §3.7's four Module 7 parameter sets and `m9.trap.2` ("never carry
   numerical values between different graph problems") both demand a per-exercise "which example are we
   in?" affordance.

---

## 5. Summary of what the rebuild inherits

| Dimension | Count |
|---|---|
| Distinct teachable concepts inventoried (§1) | **~330** across 10 modules + cross-module reference |
| Formulas | **28** (revenue 5, cost 9, profit 4, elasticity 4, surplus 4, misc 2) |
| Named decision rules | **19** |
| Enumerated lists that must stay in the course's own order | **9** (demand determinants ×2 orderings · McGlasson's supply six · OpenStax supply · elasticity four (+1) · PC's four characteristics · monopoly's five ×2 versions · monopolistic competition's three · barriers A/B/C · the four sources of market failure · public/private/common goods) |
| Fully reproducible worked numeric examples | **17** (§3.1–3.6, 3.9, 3.10, 3.13, 3.16–3.21) |
| Numeric examples that are **NOT** reproducible | **4** (§3.8 QR assignment, §3.12 Module 8 problem set ×2, §3.14/3.15 Module 10 diagrams) |
| Numeric examples flagged as internally inconsistent or tense | **2** (§3.11 "profit per unit tied at $4", §3.15 Diagram B's MC–ATC coincidence) |
| Graph types that must exist | **21** (see §1 `*.g.*` rows) |
| Graph types the legacy site already has as reusable SVGs | **10** (all 🧪 invented, all ✅ verified) |
| Graph types missing entirely | **8+** (supply shift, two-market panel, total-cost family, positive & negative externality, SR monopolistic competition, monopoly loss, price floor, simultaneous shift) |
| Source corrections to preserve | **20** (§4.1) — the notes have 12, the HTML has 17, the union is 20 |
| Open items to preserve | **20** (§4.3–4.5) |
| Direct notes↔HTML conflicts needing adjudication | **12** (§2.3) |
| Content in HTML but not notes | **55 blocks** (§2.1) |
| Content in notes but not HTML | **42 blocks** (§2.2) |
| Existing reusable quiz items | **392**, tagged to **63** topics, **65** graph-linked |
| Existing quiz items whose topic has **zero** items | 0, but **module 3 has no graph items and module 11 has only 23 items total** |

**The single most important structural finding:** the two artifacts are **snapshots at different times**,
not a document and its summary. The HTML is *ahead* on Modules 2–10 (richer transcripts, more worked
numbers, more source-error catches) and *behind* on Module 11 (missing the entire public-goods /
free-rider / positive-externality half that the notes have). **Neither source is a superset. The rebuild
must merge, and must adjudicate the 12 conflicts in §2.3 rather than silently preferring one file.**
