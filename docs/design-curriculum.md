# Design: Curriculum Architecture

**Deliverable.** The full course tree for the rebuild: 6 units → 43 lessons → 76 mastery-tracked skills, plus article outlines, unit-test blueprints, a course-challenge blueprint, and mastery definitions.

**Sources of truth.** All 20 files under `/Users/Suro/Downloads/econ-notes/` (read in full), the prose and practice payload of `/Users/Suro/Economics/site/legacy-reference.html`, and the two prior recon documents (`docs/recon-content-inventory.md`, `docs/recon-pedagogy-gaps.md`).

**Verified census this design is built against** (re-parsed, not taken on trust): `TOPICS` = 63 ids, `BANK` = 392 items, per-topic counts confirmed and summing to 392. Every one of the 63 is assigned a home in §8.

---

## 0. Design contract

Five rules that constrain everything below. A writer or exercise author who breaks one of these has broken the spec.

**R1 — The notes define scope; the gaps define depth.** Nothing in the notes may be dropped, softened, or renamed. New material (marginal product, the half-way rule for MR, productive efficiency, the trapezoid) is added *around* the course content, never in place of it, and is visually badged `BEYOND THE COURSE` so the student always knows which half an exam can ask about.

**R2 — Source errors are content, not bugs.** Every entry in `reference/source-corrections.md` becomes a **Correction Card**: an inline block in the article at the exact point the error occurs, stating (a) what the source said, (b) what is actually true, (c) what to write on an exam. Ten cards, listed in §9. Corrections are additionally drilled by a dedicated exercise type (`spot-the-error`) and are sampled by the course challenge. They are never silently fixed.

**R3 — McGlasson's idiosyncrasies are graded content.** Her determinant lists in *her* order, her "non-income determinants" slip, her two-market method, her four-step process, her ban on "demand equals supply," her insistence that the law of supply is *causal* and not merely correlational, her formatting rules (label both axes, name every curve, always attach the cause-and-effect flowchart, handwrite the QR work) all get their own skills or article sections. Where a standard textbook would disagree, the article says so and tells the student which answer earns the points.

**R4 — Numeric examples never cross-contaminate.** Each worked example carries a visible provenance chip naming its parameter set. The known collision — Module 7's pizza shop at **FC = $20** versus Clifford's table at **FC = $10** — is called out on the page, and the exercise engine must never draw a stem from one set and an answer from another. Same rule for the two monopolistic-competition diagrams (A: MR = MC at Q = 300; B: MR = MC at Q = 400, P = $30).

**R5 — One numeric spine, reused.** The hats market is the course's best-specified example and it is internally consistent, so it carries the whole back half of Units 2 and 3 rather than being confined to Module 6. Canonical parameters, verified:

| | |
|---|---|
| Demand | **P = 18 − 0.002Q** (P-intercept $18, Q-intercept 9,000) |
| Supply | **P = 2 + 0.002Q** (P-intercept $2) |
| Equilibrium | **P\* = $10, Q\* = 4,000** |
| CS / PS / Total | **$16,000 / $16,000 / $32,000** |
| $6 ceiling | QD = 6,000 · QS = 2,000 · shortage **4,000 units** · traded **2,000** |
| Under ceiling | CS **$20,000** · PS **$4,000** · Total **$24,000** · **DWL $8,000** |
| MR (derived) | **MR = 18 − 0.004Q**, hits zero at **Q = 4,500** |
| Point elasticity | 3.50 @ Q=2,000 · **1.25 @ Q=4,000** · **1.00 @ Q=4,500** · 0.50 @ Q=6,000 |
| Total revenue | $40,000 @ $10 · **$40,500 @ $9 (max)** · $36,000 @ $6 |

Every one of these figures is either stated in the notes or derives from stated figures with no free parameters. Reusing this one market across surplus, elasticity, revenue, and deadweight loss means each new idea costs the student a concept, not a concept plus a new set of numbers.

---

## 1. Course map

| Unit | Title | Modules | Lessons | Skills | Legacy Qs |
|---|---|---|---|---|---|
| **1** | **How markets work** | 2, 3, 4 | 10 | 17 | 100 |
| **2** | **Elasticity: putting a number on responsiveness** | 5 | 6 | 7 | 41 |
| **3** | **Surplus, efficiency, and intervention** | 6 | 4 | 7 | 44 |
| **4** | **Inside the firm: production and short-run costs** | 7 | 5 | 9 | 43 |
| **5** | **Market structures: from price takers to price makers** | 8, 9, 10 | 13 | 27 | 141 |
| **6** | **When markets fail** | 11 | 5 | 9 | 23 |
| | | | **43** | **76** | **392** |

Unit order follows the course order exactly. The student sat this sequence; the site should not renumber their semester.

**Two structural departures from the legacy site, both deliberate:**

1. **Modules 9 and 10 do not get their own top-level containers.** The legacy site put perfect competition, monopoly, and monopolistic competition in three sibling views, which hides the fact that they are one method applied three times. Unit 5 teaches the firm's toolkit once (revenue → golden rule → profit test → shutdown) and then varies exactly one input: the shape of the demand curve the firm faces. `structures.compare` at the end is then a summary, not a fourth topic.

2. **Module 11's public-goods material gets full lesson weight despite having zero legacy questions.** The notes develop rival/excludable, the $10 billion national-defense free-rider calculation, and the tragedy of the commons in detail; the legacy site marks all of it "not yet developed." Unit 6 unions the two sources, so roughly half of Unit 6's exercises must be authored fresh (§10).

---

## 2. Unit 1 · How markets work

> **Promise:** Given any news headline about a market, you can say which curve moves, which way it moves, and what happens to price and quantity — and draw it the way it gets graded.

**Modules:** 2 (Demand), 3 (Supply), 4 (Equilibrium & Disequilibrium)
**Lessons:** 10 · **Skills:** 17 · **Legacy questions available:** 100

### Lesson 1-01 · `law-of-demand`

**Title:** What "demand" actually means
**Objective:** Distinguish demand from quantity demanded and explain the downward slope using the substitution and income effects.
**Skills:** `demand.law-and-language`, `demand.two-effects`
**Prerequisites:** none (course entry point)

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A1` below |
| 2 | Worked example | **"Diagnose the sentence"** — walk 4 real sentences, deciding demand vs. quantity demanded for each |
| 3 | Exercise | `demand.law-and-language` · MCQ + dropdown-in-sentence · 4-in-a-row |
| 4 | Worked example | **The fish market** — price of fish falls, both effects traced on one curve |
| 5 | Exercise | `demand.two-effects` · MCQ + multi-select · 5-in-a-row |

**Article A1 outline**

1. **Two words that are not the same.** *Demand* = the entire curve/schedule, the whole price-quantity relationship across a range of prices. *Quantity demanded (QD)* = one point on that curve at one price. State plainly that this distinction is the backbone of the whole course and reappears in every later module.
2. **The law of demand.** Price up → QD down; price down → QD up. Inverse relationship, so the curve slopes **downward left to right**. Show the curve with three labelled points A/B/C at P₁/P₂/P₃.
3. **Why it slopes down — the substitution effect.** Own price rises → buyers switch to relatively cheaper alternatives → QD of the pricier good falls. Course example: price of fish ↑ → people buy chicken or beef instead → QD of fish ↓.
4. **Why it slopes down — the income effect.** Own price falls → *real* purchasing power rises → you can afford more → QD rises. Course example: price of fish ↓ → your dollar stretches further.
5. **Both effects are movements, never shifts.** One curve, sliding along it. Say it explicitly — this is where the module's central error starts.
6. **⚠️ The trap: the income *effect* is not the income *determinant*.** Two-column contrast. *Effect:* the price fell, so your existing dollars buy more → **movement along** the curve. *Determinant:* you literally have more dollars → **shift** of the curve. McGlasson makes this distinction explicitly and it is a live exam item.
7. **Saying it out loud.** The sentence "demand for coffee fell after the price of coffee rose" is wrong. Own price changed, so it is *quantity demanded* that fell. Give the student the repair.

---

### Lesson 1-02 · `demand-shifts-and-determinants`

**Title:** What makes the whole curve move
**Objective:** Name McGlasson's demand determinants, classify any given change as a shift or a movement, and predict the shift's direction.
**Skills:** `demand.shift-vs-movement`, `demand.determinants`, `demand.normal-inferior`, `demand.substitutes-complements`
**Prerequisites:** `law-of-demand`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A2` below |
| 2 | Exercise | `demand.shift-vs-movement` · dropdown-in-sentence ("this is a change in [demand / quantity demanded] because [own price / a determinant] changed") · 5-in-a-row |
| 3 | Interactive | **Determinant sorter** — drag 12 scenario cards onto the six determinants |
| 4 | Exercise | `demand.determinants` · multi-select + drag · 5-in-a-row |
| 5 | Worked example | **Chicken, five ways** — the notes' own table run as a walkthrough |
| 6 | Exercise | `demand.normal-inferior` · MCQ · 4-in-a-row |
| 7 | Exercise | `demand.substitutes-complements` · MCQ + dropdown · 5-in-a-row |

**Article A2 outline**

1. **The #1 mistake the chapter warns about.** A change in the good's **own price** is deliberately NOT on the determinant list — own price moves you *along* the curve. A change in any **determinant** shifts the whole curve.
2. **The test that settles every question.** Ask: **whose price changed?** Own price → movement, and you say "quantity demanded." Anything else — including a *related* good's price — → shift, and you say "demand."
3. **The determinants, in the order the course gives them.** Numbered list, each with the course's own example:
   1. **Tastes and preferences** — chicken consumption rose while beef fell, 1980–2014; a vitamin-C health report raising OJ demand.
   2. **Number of consumers** — more buyers → right.
   3. **Size / composition of population** — an aging population raising demand for hearing aids and nursing homes.
   4. **Income** — normal vs. inferior (§4).
   5. **Prices of related goods** — substitutes vs. complements (§5).
   6. **Expectations** about future prices or conditions — hurricane forecast → batteries and bottled water; expecting a sale → wait → demand falls now.
   ⚠️ **Count conflict box.** The chapter says six. Some printings fold "number of consumers" and "composition of population" into one and split something else out. **If the exam asks for exactly six by name, use the instructor's spoken list over the book's numbering.**
4. **Income: normal vs. inferior.** Normal — income ↑ → demand ↑ (right). Inferior — income ↑ → demand ↓ (left). Course examples of inferior goods: generic groceries, used cars, apartment rentals.
5. **Related goods: substitutes vs. complements.** Substitutes are used *in place of* each other — substitute's price ↑ → demand for your good ↑. Course examples: tablets got cheaper → demand for laptops fell; coffee and tea; new and used cars. Complements are used *together* — complement's price ↑ → demand for your good ↓. Course examples: gas and SUVs, golf balls and clubs, coffee and cream.
6. **Expectations: don't drop the word "expect."** A rise in the *expected future* price is not a rise in the price on the vertical axis. Demand shifts right **today**. Whether the expectation turns out correct is irrelevant — the student already acted. McGlasson ties this to how financial markets behave.
7. **📌 Correction Card — Module 2.** McGlasson repeatedly says **"non-income determinants"** where she means **non-price determinants**. Her list and her logic are correct; only the label is wrong. On an exam, write *non-price*.

---

### Lesson 1-03 · `graphing-standards`

**Title:** Drawing a graph the way it gets graded
**Objective:** Apply McGlasson's labeling and explanation requirements, and read shift direction off the quantity axis rather than the price axis.
**Skills:** `graph.direction-rule`, `graph.mcglasson-format`
**Prerequisites:** `demand-shifts-and-determinants`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A3` below |
| 2 | Interactive | **Shift builder** — drag D₁ to a new position; the widget names the shift (increase/decrease) and shows both the horizontal and vertical readings live |
| 3 | Exercise | `graph.direction-rule` · click-on-graph + MCQ · 5-in-a-row |
| 4 | Interactive | **Grading rubric checklist** — a deliberately under-labelled graph; click every missing element |
| 5 | Exercise | `graph.mcglasson-format` · multi-select · 4-in-a-row |

**Article A3 outline**

1. **Right = increase, left = decrease.** Judged by position on the **horizontal (quantity) axis**, not by the price level. State it as the rule first.
2. **Why the rule is "right" and not "up"** *(BEYOND THE COURSE — but it makes the rule stop feeling arbitrary).* Every shift can be read two ways and both describe the same shift.
   - **Horizontally, at a fixed price:** *how much more do they want at this same price?* An increase in demand means at P = $10 buyers now want 6,000 hats instead of 4,000. Further **right**.
   - **Vertically, at a fixed quantity:** *what is the most they'd pay for this same quantity?* An increase in demand also means at Q = 4,000 buyers now pay up to $14 instead of $10. Further **up**.
   Demand is *defined* as quantity as a function of price, so the horizontal read is the one matching the definition. And only "right" survives both curves: an increase in **demand** is right *and up*, but an increase in **supply** is right *and down*. "Up = increase" gives the wrong answer for supply. **"Right" is the only rule that works for both.**
   > **Flag forward:** the vertical read is not a curiosity. Lesson 3-01 asks you to "read the demand curve in reverse" to get willingness to pay — that *is* the vertical read. Lesson 6-02 draws the social-cost curve *above* private supply — also purely vertical. Learn it once here.
3. **McGlasson's non-negotiables** (these are graded; skipping them costs points even when the economics is right):
   1. **Label both axes.** Price vertical, quantity horizontal. Always.
   2. **Label every curve by name** — S1, S2, D1, D2 — so shift direction is unambiguous **without relying on arrows**.
   3. **Always include the cause-and-effect flowchart / written explanation.** A graph on its own is incomplete; she calls it a **"gray area."**
   4. **Handwritten, longhand, on paper** for QR assignments. Digital versions are models to copy from, not submissions.
4. **Subscript notation.** S1/S2 · D1/D2 · E1/E2 · P1/P2 · Q1/Q2 · P\* and Q\* for equilibrium (sometimes written with a bar).
5. **A warning about how shifts look.** A shifted curve can sit *higher* on the price axis while being a *decrease*. This is exactly why the rule is anchored to the quantity axis. Show the supply case, because that is where the illusion bites.
6. **QR assignment page format.** Name / course / date header · question restated in italics · line-by-line work shown · **answers underlined** · labeled, color-coded graphs · written explanation in plain student voice.

---

### Lesson 1-04 · `two-market-tracing`

**Title:** McGlasson's two-market method
**Objective:** Given a price change in one market, show it as a movement there and as a shift in the connected market.
**Skills:** `demand.two-market`
**Prerequisites:** `graphing-standards`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A4` below |
| 2 | Worked example | **New cars → used cars** (the notes' canonical case) |
| 3 | Worked example | **Free community-college tuition → textbooks** |
| 4 | Worked example | **PG&E rates ↑ → home solar** — the graded QR assignment, all four steps |
| 5 | Exercise | `demand.two-market` · two-panel click-on-graph + ordering · 4-in-a-row |

**Article A4 outline**

1. **What the method is for.** When a price change in one market affects another, the answer is never one graph. It is two, side by side.
2. **The two moves.** (1) Start in the market where the **own price actually changed** and show it there as a **movement along** the curve. (2) Trace the consequence into the **target market**, where it lands as a **shift**.
3. **The three-move version she teaches.** Name the determinant → check whose price changed → run the two markets.
4. **Worked: new car prices rise.** New-car market: movement, QD falls as buyers slide along the curve. Used-car market: demand shifts **right**, because used cars are a substitute.
5. **Worked: free community-college tuition.** Tuition is the price of courses; textbooks complement courses. Tuition ↓ → QD of courses ↑ (movement A→B) → demand for textbooks shifts **right**. Determinant = price of a **complement**.
6. **Worked: the graded assignment — PG&E → home solar.** Grid electricity price ↑ → QD of grid electricity ↓ (movement, electricity market) → demand for solar panels and battery storage shifts **right** (electricity market panel left, solar panel right). Determinant = **price of a related good, a substitute**. Four-step written explanation. Submitted **handwritten**.
7. **The rest of the course's demand cases, as a table.** Pandemic closes gyms → home exercise equipment, tastes and preferences, right — *"the equipment's price never changed, yet at that price people buy more; that is what a rightward shift means."* COVID guidelines → public transportation, number of consumers, left (McGlasson allows tastes/preferences as defensible). Salmonella scare → chicken, tastes, left. Consumer income ↑ → chicken/cars, income, normal good, right. Price of fish falls → *no determinant*, movement only.

---

### Lesson 1-05 · `law-of-supply`

**Title:** The law of supply and the chain that explains it
**Objective:** State the law of supply causally and write out the profit chain McGlasson expects on every supply question.
**Skills:** `supply.law-and-chain`
**Prerequisites:** `law-of-demand`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A5` below |
| 2 | Interactive | **Chain builder** — drag the five links into order; the widget rejects wrong orderings with a targeted hint |
| 3 | Worked example | **Gasoline** — $1.00/gal → 500 million gallons; $2.20/gal → 720 million; one curve, three points |
| 4 | Exercise | `supply.law-and-chain` · ordering + free-response-select + MCQ · 5-in-a-row |

**Article A5 outline**

1. **The law.** Price ↑ → quantity supplied ↑. Curve slopes **upward** left to right, the opposite of demand.
2. **⭐ Positive AND causal.** McGlasson stresses that a price rise actively *leads to* a rise in quantity supplied — it does not merely correlate with it. She wants the causal phrasing in written answers. Give the student the sentence to write.
3. **Supply vs. quantity supplied.** Same structure as demand: *supply* = the entire curve; *quantity supplied (QS)* = one point at one price. Terminology note: she uses **producers, suppliers, and firms interchangeably**, and a quiz may swap between them.
4. **⭐ THE CORE CHAIN — memorize verbatim.** Set it as a display block:
   > price or cost change → **TR (= P × Q)** or **TC** changes → **profit (= TR − TC)** changes → incentive to produce changes → **QS / supply** changes
5. **This chain is the expected answer, not "the law of supply."** If asked to explain the upward slope, writing "because of the law of supply" restates the question. Write the chain.
6. **Worked: gasoline.** At $1.00/gal suppliers offer 500 million gallons; at $2.20/gal they offer 720 million. Only the own price changed, so these are points along **one** curve — a movement, not a shift.
7. **Forward pointer.** *(BEYOND THE COURSE)* The chain is a motivation, not a derivation — it explains why more, but not *how much more*, and not why the incentive ever runs out. Lesson 5-06 answers that from the cost curves. Both answers are correct; the chain is the one McGlasson grades.

---

### Lesson 1-06 · `supply-shifts-and-determinants`

**Title:** The six determinants of supply
**Objective:** Name McGlasson's six determinants in her order, run each through the profit chain, and explain why tax and subsidy shifts are parallel.
**Skills:** `supply.determinants`, `supply.tax-subsidy-parallel`
**Prerequisites:** `law-of-supply`, `graphing-standards`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A6` below |
| 2 | Worked example | **Technology, with numbers** — 100 units/hr at $100 = $1/unit; new tech → 200 units/hr for the same $100 = $0.50/unit; margin doubles at the same market price → right |
| 3 | Exercise | `supply.determinants` · drag-to-category + dropdown-in-sentence · 5-in-a-row |
| 4 | Worked example | **AI cloud computing** — the graded QR assignment, two-market panel |
| 5 | Exercise | `supply.tax-subsidy-parallel` · click-on-graph (pick the correctly-drawn parallel shift) + MCQ · 4-in-a-row |

**Article A6 outline**

1. **McGlasson's six, in her order.** Each gets the chain run through it explicitly:
   1. **Price of resources / inputs / factors of production** (labor, materials, capital, land) — computer-chip price ↑ in the EV market → cost ↑ → profit ↓ → **left**.
   2. **Number of producers** — GM and Ford enter the EV market → **right**.
   3. **Technology** — see the worked example → **right**.
   4. **Taxes** — oil heavily taxed → **left**. *Her own aside: this one is hypothetical; oil is actually subsidized in reality, not taxed.*
   5. **Subsidies** — wind-energy subsidy → cost ↓ → profit ↑ → **right**.
   6. **Expectations about future prices** — gas-car makers expect a future price drop → expect lower future revenue → **produce more now while the price is still high** → supply shifts **right today**.
2. **OpenStax frames the same list differently.** The book organizes around **cost of production and firm profits**: costs fall → profit up → supply more at every price → right. It adds **natural conditions / weather** (drought hurting Chinese wheat, corn, soybean supply) and **government policy generally** (taxes and regulations left, subsidies right). Its examples: Green Revolution seeds (technology → right), the price of steel affecting car supply (inputs).
3. **The list is not closed.** Any production-cost factor qualifies — including things like **advertising costs**. Say this; it prevents the student from rejecting a valid determinant just because it isn't one of the six words.
4. **⚠️ A seventh word appears in Module 4.** The equilibrium screencast's supply list includes **government regulation**, which is *not* in her canonical six. Both are defensible; know that the lists differ so a mismatch doesn't read as an error.
5. **⭐ Taxes and subsidies are mirror images.** A tax raises per-unit cost → left. A subsidy lowers per-unit cost → right. **Both cause parallel shifts — same slope, different intercept.** Draw it. This parallel-shift geometry is exactly what Lesson 6-02's corrective tax reuses.
6. **Movement vs. shift, supply edition.** Movement only from the good's own price. Everything else shifts the curve. She hammers direction twice — once for computer chips, once for oil taxes — which is a signal she tests it.
7. **Worked: the graded QR assignment.** Price of high-end liquid cooling and advanced power units (inputs to AI cloud computing) drops **30%**. Determinant = **price of resources/inputs**. Chain: input price ↓ → TC ↓ → profit ↑ at every price → incentive ↑ → supply increases → **S1 → S2, right**. Two panels: input market left (price falls P₁ → P₂), AI cloud market right (supply shifts right).

---

### Lesson 1-07 · `finding-equilibrium`

**Title:** Where the two curves meet
**Objective:** Define equilibrium precisely, in the vocabulary the instructor requires.
**Skills:** `eq.definition`
**Prerequisites:** `law-of-supply`, `demand-shifts-and-determinants`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A7` below |
| 2 | Interactive | **Equilibrium finder** — drag the price line; a readout shows QD, QS, and the gap, snapping to "cleared" at P\* |
| 3 | Exercise | `eq.definition` · click-on-graph + dropdown-in-sentence · 4-in-a-row |

**Article A7 outline**

1. **Equilibrium = the single point where QD = QS.** Notated **P\*** and **Q\***.
2. **⭐ Never say "demand equals supply."** Demand and supply are entire curves — whole sets of price-quantity pairs. Only the *quantities* equalize, and only at one point. This is a stated instructor requirement; put it in a call-out.
3. **Market-clearing price.** Another name for P\*: sellers sell all they want, buyers buy all they want, nothing is left over and nobody is turned away.
4. **Equilibrium is a moving target.** A market is **more often out of equilibrium than in it**. A given P₁/Q₁ equilibrium holds only for that set of market conditions; change the conditions and there is a new one.
5. **The equilibrium price need not be the prevailing price.** Chocolate bars can be selling at $2.00 or at $0.40; the theory says the market eventually returns, not that it is there now.
6. **Course reference point.** The textbook gasoline market clears at **$1.40/gal, 600 million gallons** — the same market whose supply schedule you used in Lesson 1-05.
7. **A coincidence to ignore.** In one of her numerical examples P and Q both come out to 3. That is a coincidence of the numbers chosen, not a rule. Don't read anything into P\* and Q\* matching.

---

### Lesson 1-08 · `shortage-surplus-and-adjustment`

**Title:** Shortage, surplus, and how the market fixes itself
**Objective:** Identify disequilibrium, predict the direction of price pressure, and explain why the correction is a movement and not a shift.
**Skills:** `eq.shortage-surplus`, `eq.adjustment-is-movement`
**Prerequisites:** `finding-equilibrium`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A8` below |
| 2 | Interactive | **Disequilibrium bands** — set a price above or below P\*; the widget shades the QD–QS gap, names it, and animates the incremental correction |
| 3 | Exercise | `eq.shortage-surplus` · numeric entry (size of the gap) + dropdown · 5-in-a-row |
| 4 | Exercise | `eq.adjustment-is-movement` · MCQ with shift-vs-movement distractors · 5-in-a-row |

**Article A8 outline**

1. **The two cases.** Table: **Shortage** — QD > QS, price below equilibrium, **upward** pressure, because buyers compete for scarce units and bid the price up. Aliases: excess demand, underproduction. **Surplus** — QS > QD, price above equilibrium, **downward** pressure, because unsold goods pile up and sellers cut prices. Aliases: excess supply, overproduction.
2. **How to draw it.** Draw the price line **all the way across**. The two intersections that matter are with D and with S; the horizontal distance between them *is* the shortage or surplus.
3. **The Phoenix housing case.** 2005 — price below equilibrium → shortage → bidding wars, homes selling within hours. 2008 — price above equilibrium → surplus → homes sitting unsold for months, some abandoned. Same market, both cases, three years apart.
4. **The self-regulating market.** The chocolate-bar screencasts frame this as **Adam Smith's invisible hand**: nobody coordinates it, but surpluses and shortages generate exactly the price pressure needed to clear them.
5. **The two mechanisms, named.** Demand side: the income and substitution effects from Lesson 1-01, running in reverse when price rises. Supply side: the profit chain from Lesson 1-05 — producers cut back and exit, or expand and enter.
6. **Adjustment is incremental, not a jump.** Sellers want the **maximum price they can get**, so they cut minimally — 2%, then 5%, then 10% — only as much as is absolutely needed. Both disequilibrium states are unsustainable under the theory, but the path is a staircase.
7. **⭐⭐ THE EXAM TRAP.** Disequilibrium adjustment is a **movement along both curves**, not a shift. Curves shift only when a *determinant* changes, and in a shortage/surplus story **no determinant has changed** — price is simply doing its job. Give the student the diagnostic: *if nothing on either determinant list changed, nothing shifts.*
8. **A framing that helps.** Returning to equilibrium is mean reversion — a chaotic week isn't your new normal.

---

### Lesson 1-09 · `shifting-equilibrium`

**Title:** The four-step process
**Objective:** Run McGlasson's four-step analysis on any single-curve shift and state the new equilibrium in words.
**Skills:** `eq.four-step-analysis`
**Prerequisites:** `shortage-surplus-and-adjustment`, `supply-shifts-and-determinants`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A9` below |
| 2 | Worked example | **Chocolate bars** — one demand-side change, all four steps, ending in a written conclusion |
| 3 | Interactive | **Four-step runner** — a scenario appears; the student completes each step in turn (pick side → pick direction → drag the curve → read off P₂/Q₂) and the widget blocks step *n+1* until step *n* is right |
| 4 | Exercise | `eq.four-step-analysis` · click-on-graph + ordering + dropdown · 5-in-a-row |

**Article A9 outline**

1. **⭐ The four steps, verbatim.**
   1. **Draw the initial graph.** Label both axes, label D1 and S1, mark P1 and Q1.
   2. **Identify whether the change is a demand-side or supply-side determinant.**
   3. **Determine increase vs. decrease** and shift that curve accordingly.
   4. **Identify the new P2 and Q2 and state the conclusion in words.**
2. **Step 2 is the one people skip.** Before deciding direction, decide *which list the determinant is on*. A price of a related good is on the demand list; a price of an input is on the supply list. Both are "a price went up," and they move different curves.
3. **Determinant review as the equilibrium screencast gives it.** Demand: taste/preferences · consumer income · number & composition of consumers · price of related goods · expectations about future prices. Supply: cost of resources/factor inputs (land, labor, capital, natural resources) · technology · taxes · subsidies · **government regulation** · expectations. ⚠️ Note again that "government regulation" appears here but not in the canonical six of Lesson 1-06.
4. **Reading the new equilibrium.** Demand right → P up, Q up. Demand left → P down, Q down. Supply right → P down, Q up. Supply left → P up, Q down. Present as a 2×2 the student can rebuild rather than memorize, by tracing one curve against a fixed other.
5. **Step 4 is graded.** "State the conclusion" means a sentence, not two arrows. Model the sentence: *"Because tastes shifted toward home exercise equipment, demand increased from D1 to D2; the equilibrium moved from E1 to E2, raising both the equilibrium price and the equilibrium quantity."*

---

### Lesson 1-10 · `simultaneous-shifts`

**Title:** When both curves move
**Objective:** Determine which of price and quantity is definite and which is ambiguous, for all four combinations.
**Skills:** `eq.simultaneous-shifts`
**Prerequisites:** `shifting-equilibrium`

**Items in order**
| # | Type | Detail |
|---|---|---|
| 1 | Article | `A10` below |
| 2 | Worked example | **E-bikes** — the graded QR assignment (technology → supply right; infrastructure → tastes → demand right) |
| 3 | Interactive | **Magnitude slider** — both curves shift right; drag the relative size of the two shifts and watch P\* move up, down, or not at all while Q\* only ever rises |
| 4 | Exercise | `eq.simultaneous-shifts` · dropdown-in-sentence (rises / falls / ambiguous) · 5-in-a-row |

**Article A10 outline**

1. **The case the course gives you.** When D and S both shift in the **same direction**: **quantity change is definite; price change is ambiguous**, because it depends on the relative magnitudes of the two shifts. Draw the equal-shift case as *one possible* outcome, and say in the prose that the price result isn't guaranteed.
2. **⚠️ Gap note.** McGlasson's screencast on simultaneous changes was never received, and neither were the module's graphing practice sets. The single case above is what the course actually delivered. Everything in §3 is the derivation that covers the other three.
3. **Deriving the other three instead of memorizing them** *(BEYOND THE COURSE)*. You already know two facts: an **increase in demand** raises P and raises Q; an **increase in supply** lowers P but raises Q. So check each variable separately — **the variable both shifts push the same way is determined; the variable they push against each other on is ambiguous.**

   | | Price | Quantity |
   |---|---|---|
   | D↑ S↑ | up / down → **ambiguous** | both up → **rises** |
   | D↓ S↓ | **ambiguous** | both down → **falls** |
   | D↑ S↓ | both up → **rises** | up / down → **ambiguous** |
   | D↓ S↑ | both down → **falls** | **ambiguous** |

   The pattern to say out loud: **same-direction shifts pin down quantity; opposite-direction shifts pin down price.**
4. **Worked: the e-bike assignment.** Technology breakthrough lowering production costs → supply determinant **technology** → **S1 → S2 (right)**. City infrastructure expansion raising consumer preference → demand determinant **tastes and preferences** → **D1 → D2 (right)**. Equilibrium **E1 → E2**. Quantity definitely rises; price direction is ambiguous. Handwritten.
5. **How to write an ambiguous answer.** Don't dodge it. Name the definite variable, name the ambiguous one, and say what it depends on: *"whichever shift is larger."*

---

### Unit 1 test blueprint

**Format:** 22 items · adaptive ordering (misses inject a related easier item) · pass bar **80%** · retake allowed after 24h or after any 3 skill exercises are re-run.

| Source lesson | Items | Required answer types |
|---|---|---|
| 1-01 law-of-demand | 2 | 1 dropdown-in-sentence |
| 1-02 demand-shifts | 4 | ≥1 multi-select, ≥1 drag-to-category |
| 1-03 graphing-standards | 2 | 1 click-on-graph |
| 1-04 two-market-tracing | 2 | 1 two-panel click-on-graph |
| 1-05 law-of-supply | 2 | 1 ordering (the chain) |
| 1-06 supply-shifts | 3 | ≥1 drag-to-category |
| 1-07 finding-equilibrium | 2 | 1 click-on-graph |
| 1-08 shortage/surplus | 3 | 1 numeric entry (gap size) |
| 1-09 four-step | 1 | click-on-graph |
| 1-10 simultaneous | 1 | dropdown |

**Mandatory trap items (must appear, every attempt):**
- One item where the *own price* changed and "demand decreased" is the attractive wrong answer.
- One item distinguishing the **income effect** from the **income determinant**.
- One disequilibrium item whose distractors are "supply shifts left" / "demand shifts right" (the correct answer is *movement along both*).
- One item asking for the *non-price* determinant label, with "non-income determinant" offered as a distractor (Correction Card CC-1).
- One supply-shift graph where the decreased curve sits visibly *higher* on the price axis.

---

## 3. Unit 2 · Elasticity: putting a number on responsiveness

> **Promise:** You can put a number on how much buyers care about a price change, read it off a graph, and use it to tell a business whether to raise or cut price.

**Modules:** 5 · **Lessons:** 6 · **Skills:** 7 · **Legacy questions available:** 41

⚠️ **Unit-level authoring note.** This is the module with the largest notes↔site gap. The **notes contain no formula, no numeric elasticity, and no total-revenue rule**; the legacy site has all three, and `reference/formula-sheet.md` lists only the three classification conditions. Everything numeric in this unit therefore comes from the site, not the notes, and must be badged as coursework-adjacent rather than "from your notes."

### Lesson 2-01 · `what-elasticity-means`

**Title:** Responsiveness, and the three classes
**Objective:** Classify demand as elastic, inelastic, or unit elastic from a comparison of percentage changes.
**Skills:** `elas.meaning-and-classes`
**Prerequisites:** `law-of-demand`

**Items:** Article `B1` → interactive **"two curves, one price cut"** side-by-side comparer → exercise `elas.meaning-and-classes` (MCQ + dropdown, 5-in-a-row).

**Article B1 outline**
1. **Whenever you see elasticity, think responsiveness.** Price elasticity of demand = how responsive quantity demanded is to a change in the good's **own** price. It answers "how much" questions about consumer behavior.
2. **⚠️ The rubber band is only an analogy.** The video's framing was a warning against taking it literally — elasticity has nothing to do with physical stretchiness. Flag this because the legacy site uses the analogy straight and the notes explicitly push back on it.
3. **The three classifications.** Table: **Elastic** %ΔQD > %ΔP (quantity moves proportionately *more* than price) · **Inelastic** %ΔQD < %ΔP · **Unit elastic** %ΔQD = %ΔP.
4. **Own price only.** Elasticity of demand is about a movement *along* the curve. If a determinant changed, you are in the wrong module. (Forward pointer to 2-06, where the other two elasticities turn out to be about shifts.)

---

### Lesson 2-02 · `calculating-elasticity`

**Title:** Putting a number on it
**Objective:** Compute Ed from percentage changes, classify on the absolute value, and know when the midpoint formula is required.
**Skills:** `elas.formula`
**Prerequisites:** `what-elasticity-means`

**Items:** Article `B2` → worked example **cigarettes** (−7% ÷ +10% = −0.7, inelastic) → exercise `elas.formula` (numeric entry, 4-in-a-row) → worked example **the base problem** → exercise `elas.formula` midpoint variant (numeric entry, 3-in-a-row, badged).

**Article B2 outline**
1. **The formula.** **Ed = %ΔQD ÷ %ΔP.** State that this is not in the notes or on the semester formula sheet — it comes from the video series — so it belongs on any formula sheet the student rebuilds.
2. **The sign.** Ed is technically **negative**, because of the law of demand. **Classify on the absolute value.** The sign is a byproduct, not information. *(Contrast forward: in 2-06 the sign IS the information.)*
3. **Why percentages and not dollars.** Gum $1 → $2 is a **100%** jump. A textbook $100 → $101 is a **1%** jump. Same dollar, wildly different pressure on the buyer.
4. **The threshold is |Ed| = 1.** Above → elastic. Below → inelastic. Exactly 1 → unit elastic.
5. **Worked: cigarettes.** Price +10%, quantity −7% → Ed = −0.7 → |Ed| = 0.7 → **inelastic**.
6. **`BEYOND THE COURSE` — the base problem and the midpoint formula.** Price $10 → $12, quantity 100 → 80.

   | Base | %ΔP | %ΔQ | Ed | Verdict |
   |---|---|---|---|---|
   | Start at $10 (rising) | +20% | −20% | **−1.00** | unit elastic |
   | Start at $12 (falling) | −16.7% | +25% | **−1.50** | elastic |
   | **Midpoint** (avg P $11, avg Q 90) | +18.2% | −22.2% | **−1.22** | elastic either way |

   Same two points, two different answers, and the classification flips. The midpoint formula divides by the **average** of the two values so the result no longer depends on which end you started from:
   `Ed = [(Q₂−Q₁)/((Q₁+Q₂)/2)] ÷ [(P₂−P₁)/((P₁+P₂)/2)]`
   **Caveat to print on the page:** the assigned videos used simple percentage change. Know both; don't "correct" a course-style answer into a mismatch.

---

### Lesson 2-03 · `elasticity-on-the-graph`

**Title:** Flat, steep, and the two extremes
**Objective:** Read elasticity from curve shape, name the two limiting cases, and explain why elasticity changes along a single straight line.
**Skills:** `elas.extremes`, `elas.along-linear-curve`
**Prerequisites:** `calculating-elasticity`

**Items:** Article `B3` → interactive **elasticity ruler** (drag a point along the hats demand curve; live readout of P, Q, |Ed|, and TR) → exercise `elas.extremes` (click-on-graph + MCQ, 5-in-a-row) → exercise `elas.along-linear-curve` (MCQ + numeric entry, 4-in-a-row, badged).

**Article B3 outline**
1. **Flatter = more elastic, steeper = less** — *when comparing two curves at the same point.* Say the qualifier out loud, because §3 is about to break the unqualified version.
2. **The five-point scale, one diagram.**

   | Ed | Curve | What buyers do |
   |---|---|---|
   | **0** — perfectly inelastic | **vertical** | same quantity at *any* price (insulin this week) |
   | 0 to 1 | steep | quantity barely reacts |
   | 1 | — | proportional |
   | > 1 | flat | quantity reacts more than proportionally |
   | **∞** — perfectly elastic | **horizontal** | everything at the going price, **nothing** a penny above |

3. **⭐ The payoff sentence, planted here and collected in Unit 5.** The perfectly elastic case is not a curiosity — **it is the demand curve facing every firm in perfect competition.** One wheat farmer raising price by a cent sells zero, because buyers have thousands of identical alternatives. "Price taker," drawn. *(Note in the margin: "perfectly inelastic" appears in the legacy question bank only as a wrong-answer distractor and is never explained — this section is the fix.)*
4. **`BEYOND THE COURSE` — elasticity is not slope.** Slope is ΔP/ΔQ and is constant on a straight line. Elasticity is a ratio of **percentages**, and percentages depend on the base you start from, which changes as you slide along the line.
   - **Upper-left** (high P, low Q): a dollar is a small % of a high price; one unit is a large % of a small quantity → big %ΔQ over small %ΔP → **elastic**.
   - **Lower-right** (low P, high Q): the reverse → **inelastic**.
   - **Midpoint: unit elastic**, and total revenue is at its maximum.
   On the hats curve: |Ed| = **3.50** at Q = 2,000 · **1.25** at Q = 4,000 · **1.00** at Q = 4,500 · **0.50** at Q = 6,000. Same straight line; nothing about the slope changed.
5. **A cross-module observation, free.** The free-market equilibrium ($10, 4,000) sits in the **elastic** region; the $6 ceiling you'll meet in Unit 3 drives the market into the **inelastic** region.

---

### Lesson 2-04 · `determinants-of-elasticity`

**Title:** What makes demand elastic
**Objective:** Apply the four determinants and reject the two standard distractors.
**Skills:** `elas.determinants`
**Prerequisites:** `what-elasticity-means`

**Items:** Article `B4` → exercise `elas.determinants` (drag-to-category + MCQ, 5-in-a-row) → **Correction drill** (`spot-the-error`, 3 items, from CC-3).

**Article B4 outline**
1. **The four, as the notes number them.**
   1. **Availability of close substitutes** — more substitutes → **more elastic**. ⭐ Sub-distinction the site adds: a **broad category** (shoes in general) is inelastic; a **specific product within it** (black high-top basketball shoes) is elastic.
   2. **Necessity vs. luxury** — necessities inelastic (natural gas for heating, prescription medication, electricity, basic food); luxuries elastic (cowboy boots, luxury cars).
   3. **Proportion / share of income spent** — bigger budget share → **more elastic**. Elastic: steak, rent. Inelastic: after-dinner mints, toothpicks — *even if both feel essential to the experience.*
   4. **Time horizon** — more time to adjust → **more elastic**. Gasoline: in the short run barely budges (you're stuck with your commute and your car); in the long run far more responsive (carpool, fuel-efficient vehicle).
2. **⚠️ A fifth the course reading adds: competitive dynamics.** Sole supplier → inelastic demand; competitive market → elastic demand. The notes say there are exactly four; the reading implies five. Know both counts and which source each came from.
3. **⚠️ Determinant ordering differs between sources.** The notes lead with substitutes; the site leads with necessity/luxury. Order is not meaning — but if a question asks for "the first determinant," it is asking about a specific source.
4. **The two distractors.**
   - **Complements are NOT a determinant. Substitutes are.** The notes record that this swap is a live quiz distractor *and that it was caught mid-quiz once already.*
   - **Government regulations are NOT a determinant.** Regulation can affect price or supply, but it is not itself a determinant of elasticity.
5. **📌 Correction Card — Module 5 (two answer-key errors).** **Diet Frizzy Cola** was labeled **inelastic**, justified by "many substitutes" — by the video's own rule, many substitutes means **more elastic**, so it should be **elastic**. **An expensive restaurant meal** was labeled inelastic, justified by "a large portion of your food budget" — a larger budget share also means **more elastic**, so it should be **elastic**. Both were later confirmed as errors by the quiz content itself. The control case: **auto repairs on your only car**, labeled inelastic because it's a necessity, is internally consistent and fine. *(Note the notes name the cola "Diet Frizzy Cola"; the legacy site says only "a diet cola." Keep the notes' name.)*

---

### Lesson 2-05 · `elasticity-and-total-revenue`

**Title:** Should the firm raise the price or cut it?
**Objective:** Use elasticity to predict the direction of a total-revenue change, and infer elasticity backwards from an observed revenue change.
**Skills:** `elas.total-revenue-test`
**Prerequisites:** `calculating-elasticity`, `determinants-of-elasticity`

**Items:** Article `B5` → interactive **TR explorer** (the hats curve; drag price, watch the TR rectangle's area rise to a maximum at $9 and fall away on both sides) → exercise `elas.total-revenue-test` (dropdown + numeric entry, 5-in-a-row) → worked example **the cigarette tax**.

**Article B5 outline**
1. **⭐ THE REVENUE RULE.** Inelastic → **raise** price to raise total revenue. Elastic → **lower** price to raise total revenue. Note that this rule appears nowhere in the notes; it comes from the video series.
2. **Both real firms are behaving correctly.** "This is the electric company" (inelastic — raise the rate, people still heat their homes) versus "this is the airlines" (elastic — cut the fare, fill the plane). The honest answer to *"should I raise or lower price to boost revenue?"* is **"it depends — on elasticity."**
3. **`BEYOND THE COURSE` — the unit-elastic case is the maximum.** At |Ed| = 1 a price change leaves TR **unchanged**, and that is where TR peaks. On the hats curve:

   | | P | Q | TR |
   |---|---|---|---|
   | elastic range | $10 | 4,000 | $40,000 |
   | **unit elastic** | **$9** | **4,500** | **$40,500 ← max** |
   | inelastic range | $6 | 6,000 | $36,000 |

   Point elasticity confirms it: 1.25 at $10, **1.00** at $9, 0.50 at $6.
4. **The reverse inference — this is the version that gets tested.** *"A firm raised its price and total revenue fell. Demand must be ___."* **Elastic** — quantity fell proportionally more than price rose. The forward direction is a recommendation; the reverse direction is a deduction, and exams prefer deductions.
5. **Worked: the cigarette tax tension.** A cigarette tax serves two goals at once — raise revenue **and** discourage smoking. Elastic response → big health win, weak revenue. Inelastic response → strong revenue, weak health impact. **You cannot fully get both.** The same logic governs any firm setting a price or running a sale.
6. **Forward pointer.** *(BEYOND THE COURSE)* TR peaks exactly where MR = 0 — which is why, in Lesson 5-09, a monopolist never operates on the inelastic half of its demand curve.

---

### Lesson 2-06 · `income-and-cross-elasticity`

**Title:** The other two elasticities
**Objective:** Interpret income and cross elasticity, where the **sign** carries the answer.
**Skills:** `elas.income-and-cross`
**Prerequisites:** `calculating-elasticity`, `demand-shifts-and-determinants`

**Items:** Article `B6` → exercise `elas.income-and-cross` (dropdown-in-sentence + MCQ, 5-in-a-row) → **Unit 2 synthesis card**.

**Article B6 outline**
1. **Income elasticity.** How sensitive purchases are to a change in **income**. Classifies goods **superior / normal / inferior**. Illustrated in the course with **pizza and wine**.
2. **Cross elasticity.** How purchases of one good respond to a **price change in another**. **Substitutes: pizza and spaghetti.** **Complements: hot dogs and ketchup** — used together, so a price change in one moves demand for the other in the *opposite* direction.
3. **⭐ Here the sign IS the answer.** Print this as the section's key block, because Lesson 2-02 taught "take the absolute value" and that habit destroys these questions.
   - Cross elasticity **positive** → **substitutes**
   - Cross elasticity **negative** → **complements**
   - Income elasticity **positive** → **normal** · **negative** → **inferior**
   - Income elasticity **greater than 1** → **superior / luxury** — this is the "superior" the notes list but never define
4. **⭐ These three elasticities are Unit 1's determinant list, quantified.** *(BEYOND THE COURSE — a reframe, no new facts.)*

   | Elasticity | Responds to | In Unit 1 terms |
   |---|---|---|
   | **Price elasticity of demand** | the good's **own** price | **movement along** the curve |
   | **Cross elasticity** | another good's price | a **shift** of the curve |
   | **Income elasticity** | consumer income | a **shift** of the curve |

   Elasticity is not a detour from Unit 1; it is Unit 1 with numbers attached.
5. **Who uses this.** Economists use elasticities to **describe** consumer behavior; businesses use them to **predict** how consumers will react. That is the closing point of the course's elasticity material.

---

### Unit 2 test blueprint

**Format:** 16 items · pass bar **80%**.

| Source lesson | Items | Required answer types |
|---|---|---|
| 2-01 meaning & classes | 2 | — |
| 2-02 calculating | 3 | ≥2 numeric entry |
| 2-03 on the graph | 3 | ≥1 click-on-graph |
| 2-04 determinants | 4 | ≥1 drag-to-category |
| 2-05 total revenue | 3 | ≥1 reverse-inference dropdown |
| 2-06 income & cross | 1 | dropdown |

**Mandatory trap items:**
- One item offering **complements** as a determinant of elasticity.
- One item offering **government regulation** as a determinant.
- One **cross-elasticity sign** item where taking the absolute value produces a plausible wrong answer.
- One `spot-the-error` item on the Diet Frizzy Cola / restaurant-meal answer keys (CC-3).
- One reverse-inference item ("TR fell after a price rise → demand is ___").

---

## 4. Unit 3 · Surplus, efficiency, and intervention

> **Promise:** You can measure who gains from a market, prove that free-market equilibrium maximizes the total, and compute exactly how much value a price control destroys.

**Modules:** 6 · **Lessons:** 4 · **Skills:** 7 · **Legacy questions available:** 44

**Unit numeric spine:** the hats market throughout (§0 R5). Every figure below is either stated in the notes or derived from stated figures.

### Lesson 3-01 · `consumer-and-producer-surplus`

**Title:** Reading the curves backwards
**Objective:** Explain what consumer and producer surplus measure, and read willingness to pay off a demand curve.
**Skills:** `surplus.reverse-read-demand`, `surplus.compute-cs-ps`
**Prerequisites:** `finding-equilibrium`, `graphing-standards`

**Items:** Article `C1` → worked example **the hats market at equilibrium** → interactive **surplus shader** (drag P; both triangles resize with live areas) → exercise `surplus.reverse-read-demand` (click-on-graph, 4-in-a-row) → exercise `surplus.compute-cs-ps` (numeric entry, 5-in-a-row).

**Article C1 outline**
1. **Consumer surplus = what you were willing to pay minus what you actually paid.** One buyer, one number, then scaled up to the market.
2. **⭐ Read the demand curve in reverse.** Instead of *"quantity demanded at a given price,"* it tells you the **maximum a buyer is willing to pay for a given quantity.** That reversed reading is what makes consumer surplus measurable in the first place. Explicitly connect back: this is the **vertical read** from Lesson 1-03.
3. **CS on the graph.** The triangle bounded **above by the demand curve**, **below by the equilibrium price**, out to **Q\***. (The reading's example graph labels it **Triangle F**.)
4. **Two properties.** CS is **larger the lower the market price** — a lower price widens the gap. CS is **subjective and preference-based** — zero if you have no use for the good, large if you value it highly, regardless of price.
5. **Producer surplus, the mirror image.** The triangle **below the equilibrium price and above the supply curve**, out to Q\*. What producers actually received minus the minimum they would have accepted. Same reverse read, applied to supply.
6. **Worked: the hats market.** Demand P-intercept **$18** · supply P-intercept **$2** · equilibrium **P\* = $10, Q\* = 4,000**.
   `CS = ½ × base × height = ½ × 4,000 × ($18 − $10) = $16,000`
   `PS = ½ × 4,000 × ($10 − $2) = $16,000`
7. **Formula-sheet note.** `CS = ½ × base × height` with base = Q\* and height = (demand intercept − P\*). **This formula is a special case.** Lesson 3-02 shows exactly when it stops working.

---

### Lesson 3-02 · `measuring-surplus-areas`

**Title:** Triangle, rectangle, trapezoid
**Objective:** Choose the right area formula for a surplus region instead of defaulting to the triangle.
**Skills:** `surplus.area-shapes`, `surplus.total-and-allocative-efficiency`
**Prerequisites:** `consumer-and-producer-surplus`

**Items:** Article `C2` → worked example **the $8,000 mistake** → exercise `surplus.area-shapes` (numeric entry + click-on-graph to select the region's true shape, 5-in-a-row) → exercise `surplus.total-and-allocative-efficiency` (MCQ + dropdown, 4-in-a-row).

**Article C2 outline**
1. **⚠️ The most concrete unflagged trap in the course.** The formula sheet says `CS = ½ × base × height`, full stop. A student holding only that will compute CS under the $6 hats ceiling as `½ × 2,000 × ($18 − $6) = $12,000` — **wrong by $8,000**, and the error then propagates into total surplus and into deadweight loss. The correct figure is **$20,000**.
2. **Why the triangle formula is a special case.** The surplus region closes to a point at the price line **only when the traded quantity is the equilibrium quantity.** When trading stops early — a ceiling, a quota, a monopolist restricting output — the region is cut off vertically and becomes a **trapezoid**.
3. **Two correct routes to $20,000.** (Demand at Q = 2,000 is P = 18 − 0.002(2,000) = **$14**.)
   ```
   Trapezoid:  width × (tall side + short side) / 2
             = 2,000 × [($18−$6) + ($14−$6)] / 2 = 2,000 × 10 = $20,000

   Decompose:  rectangle  2,000 × ($14 − $6) = $16,000
             + triangle   ½ × 2,000 × ($18 − $14) = $4,000
                                                  = $20,000
   ```
4. **The habit to teach instead of the formula.** **Decide what shape the region actually is, then use that shape's area formula.** Rectangle, triangle, trapezoid — three shapes carry the entire back half of the course: surplus, deadweight loss, profit rectangles, the fixed-cost box, tax revenue.
5. **Total surplus.** **Total surplus = CS + PS**, also called *social surplus* or *economic surplus* — three names, one thing. In the hats market at equilibrium: $16,000 + $16,000 = **$32,000**.
6. **Total surplus is maximized at the free-market equilibrium** — and *that statement is the formal definition of **allocative efficiency***. Note for the student: the term "allocative efficiency" appears on the legacy site but **never in the notes' module files or glossary**, so it may or may not be exam vocabulary; the *idea* certainly is.
7. **The corollary.** At equilibrium you cannot increase one party's surplus without decreasing the other's. Any move away from Q\* makes the pie smaller, not just differently sliced.

---

### Lesson 3-03 · `price-ceilings-and-floors`

**Title:** Legal maximums and legal minimums
**Objective:** Determine whether a control binds, and predict the shortage or surplus it creates.
**Skills:** `controls.ceilings-and-floors`
**Prerequisites:** `shortage-surplus-and-adjustment`, `consumer-and-producer-surplus`

**Items:** Article `C3` → interactive **control slider** (drag a horizontal control line above/below P\*; the widget flips between "binding" and "does nothing" and shades the gap) → exercise `controls.ceilings-and-floors` (dropdown-in-sentence + numeric entry, 5-in-a-row).

**Article C3 outline**
1. **The two controls, one table.**

   | | **Price ceiling** | **Price floor** |
   |---|---|---|
   | What it is | Legal **maximum** price | Legal **minimum** price |
   | Binding only if set | **Below** equilibrium | **Above** equilibrium |
   | Result | **Shortage** (QD > QS) | **Surplus** (QS > QD) |
   | Standard example | Rent control | Minimum wage |

2. **A non-binding control does nothing.** A ceiling set *above* the market price is never reached. This is a favourite exam item because the intuitive answer ("prices fall to the ceiling") is wrong.
3. **The memory hook.** A ceiling is something you hit from below, so it has to be *below* the price to matter. A floor is something you stand on, so it has to be *above*.
4. **⭐ In labor markets the surplus has a name.** A binding minimum wage creates a surplus of labor — more people want to work at that wage than employers want to hire — and that surplus is **unemployment**. Same diagram, different words.
5. **Worked: the $6 ceiling on hats.** QD = 6,000 · QS = 2,000 · **shortage = 4,000 units.** Set up the numbers here; Lesson 3-04 does the welfare accounting.
6. **📌 Correction Card — Module 6.** The deadweight-loss screencast states the shortage as **"$5,000."** Two errors in one phrase: the correct figure is **4,000**, and a shortage is a **quantity**, not a dollar amount.

---

### Lesson 3-04 · `deadweight-loss`

**Title:** Value destroyed, not transferred
**Objective:** Compute deadweight loss two independent ways and explain why rising consumer surplus does not mean rising efficiency.
**Skills:** `dwl.destroyed-not-transferred`, `dwl.compute`
**Prerequisites:** `price-ceilings-and-floors`, `measuring-surplus-areas`

**Items:** Article `C4` → worked example **the $6 ceiling, full ledger** → worked example **walking the missing hats** → interactive **transfer-vs-destruction ledger** (animated: producers' $12,000 loss splits into $4,000 that moves and $8,000 that vanishes) → exercise `dwl.compute` (numeric entry + click-on-graph, 5-in-a-row) → exercise `dwl.destroyed-not-transferred` (MCQ, 5-in-a-row).

**Article C4 outline**
1. **The definition.** **Deadweight loss is value that is destroyed, not transferred.** Transfers move surplus between parties; deadweight loss eliminates it entirely.
2. **⭐ The short side of the market determines what trades.** At the $6 ceiling, QD = 6,000 and QS = 2,000, so **2,000 hats change hands**. Buyers wanting the other 4,000 don't get them at any legal price.
3. **Route 1 — subtraction.** `DWL = total surplus at equilibrium − total surplus after intervention`. Under the ceiling: CS = **$20,000**, PS = **$4,000**, total = **$24,000**. At equilibrium total was **$32,000**. **DWL = $8,000.**
4. **Route 2 — walk the missing units** *(BEYOND THE COURSE, and it's the route that tells you what the $8,000* is*).* Look at hat number 2,001 through hat number 4,000. At Q = 2,000 the demand curve is at **$14** — a buyer values that hat at $14. At Q = 2,000 the supply curve is at **$6** — a seller would part with it for $6. Every one of those hats is a trade worth **$8 of value** that the ceiling prevents, and the gap shrinks linearly to zero at Q = 4,000.
   `DWL = ½ × (4,000 − 2,000) × ($14 − $6) = ½ × 2,000 × 8 = $8,000` ✓
   Same answer, completely different route — and now the student knows *what* the $8,000 is: 2,000 hats that somebody wanted more than they cost to make, never made.
5. **The transfer-vs-destruction ledger.**

   | | At equilibrium | Under the $6 ceiling | Change |
   |---|---|---|---|
   | Consumer surplus | $16,000 | $20,000 | **+$4,000** |
   | Producer surplus | $16,000 | $4,000 | **−$12,000** |
   | Total | $32,000 | $24,000 | **−$8,000** |

   Producers lost $12,000. Consumers gained $4,000. **$4,000 was transferred; $8,000 evaporated.**
6. **⭐⭐ The point the screencast makes twice.** Consumer surplus **rose** from $16,000 to $20,000 under the ceiling. That does **not** mean the market got more efficient. Total surplus fell by $8,000. **Higher CS ≠ greater efficiency.**
7. **One hidden assumption, worth a sentence.** CS = $20,000 assumes the 2,000 available hats reach the buyers who value them most. If a shortage is rationed by queue or luck, some hats go to $7 buyers while $17 buyers go home — CS is lower still and the true loss is larger.
8. **`BEYOND THE COURSE` — the general statement.** **Deadweight loss appears whenever trades that both parties would have wanted don't happen.** The cause varies — a ceiling, a tax, a monopolist restricting output, a cost nobody is paying. The triangle is always the same: bounded by the demand curve and the true cost curve, spanning from the quantity actually traded to the efficient quantity. You will meet it again in Lesson 5-11 (monopoly) and Lesson 6-02 (externalities).

---

### Unit 3 test blueprint

**Format:** 16 items · pass bar **85%** (higher than Units 1–2: this unit is almost entirely computational, so partial understanding shows up as arithmetic that is simply wrong).

| Source lesson | Items | Required answer types |
|---|---|---|
| 3-01 CS and PS | 4 | ≥2 numeric entry, ≥1 click-on-graph |
| 3-02 area shapes | 4 | ≥2 numeric entry (at least one trapezoid) |
| 3-03 ceilings and floors | 4 | ≥1 dropdown, ≥1 non-binding case |
| 3-04 deadweight loss | 4 | ≥2 numeric entry (one by each route) |

**Mandatory trap items:**
- One CS-under-a-ceiling item where `½ × base × height` yields a listed wrong answer.
- One item where the control is **non-binding** and the correct answer is "nothing changes."
- One item asking whether the ceiling made consumers better off *and* the market more efficient (yes / no).
- One `spot-the-error` item on the "$5,000 shortage" narration (CC-4).
- One item requiring the student to state **how much was transferred** versus **how much was destroyed** as two separate numbers.

---

## 5. Unit 4 · Inside the firm: production and short-run costs

> **Promise:** Hand the firm a production table and you can fill in every cost column, draw all four per-unit curves, and read any total back off the graph.

**Modules:** 7 · **Lessons:** 5 · **Skills:** 9 · **Legacy questions available:** 43

⚠️ **Unit-level authoring note (R4).** Four distinct parameter sets run through this unit and must never be mixed: **pizza shop FC = $20** · **Clifford FC = $10** · **barbershop (Q=40: TC $320; Q=80: VC $400, FC $160)** · **the graded QR table at $75 per unit of labor**. Every worked example and every exercise stem carries a provenance chip naming its set.

### Lesson 4-01 · `the-short-run-and-fixed-costs`

**Title:** What makes a cost fixed
**Objective:** Classify a cost as fixed or variable and explain why the classification depends on the time horizon.
**Skills:** `cost.short-run-and-fixed-variable`
**Prerequisites:** `law-of-supply`

**Items:** Article `D1` → interactive **cost sorter** (drag 14 cost cards into Fixed / Variable, with the manager's-salary card deliberately included) → exercise `cost.short-run-and-fixed-variable` (drag-to-category + MCQ, 5-in-a-row).

**Article D1 outline**
1. **Theory of the firm.** A firm combines inputs — the **factors of production**: labor, capital, land, raw and component materials — into outputs. Cost *lists* differ wildly by industry (cars vs. software vs. haircuts), but cost *structure* follows common patterns, which is what makes the theory general.
2. **The short run** = the planning horizon in which **at least one input is fixed**. In the **long run** all inputs can be varied. That is what makes fixed costs fixed in the first place.
3. **⚠️ It is about how long it takes to vary an input, not a number of months.** You can hire more workers today; you can't build a new plant overnight. There is no "the short run is six months."
4. **Fixed cost (FC / TFC)** — does not change with the amount produced, and in the short run **cannot be avoided**. The pizza oven: one oven, a fixed resource, paid for whether you make 1 pizza or 1,000. Other examples: rent locked in by a lease, machinery and equipment, R&D, brand-building advertising.
5. **⭐ A manager's salary is a fixed cost.** Good exam distractor, because salary *feels* like labor. It doesn't change with output, so it's fixed. *(This point is in the notes and absent from the legacy site — it survives here.)*
6. **Variable cost (VC / TVC)** — changes with the amount produced. Wages, raw materials, electricity; the pizza shop's cheese, dough, sauce, toppings.
7. **How much FC a firm carries varies enormously.** Chip manufacturing needs an expensive factory. A moving business renting trucks by the day has almost none.
8. **TC = FC + VC.** *"If there are only two types of costs, then total cost must be fixed plus variable."* **At Q = 0, TC = FC** — you still pay the fixed cost when you produce nothing.

---

### Lesson 4-02 · `production-and-diminishing-returns`

**Title:** Where the cost curves come from
**Objective:** Compute marginal product, state the law of diminishing marginal returns with both of its qualifiers, and explain why MC is the mirror image of MP.
**Skills:** `prod.mp-and-diminishing-returns`, `prod.mc-mirrors-mp`
**Prerequisites:** `the-short-run-and-fixed-costs`

**Items:** Article `D2` → worked example **the QR labor table** ($75/unit of labor) → interactive **MP↔MC mirror** (a two-panel widget: hump-shaped MP above, U-shaped MC below, linked so dragging one redraws the other) → exercise `prod.mp-and-diminishing-returns` (numeric entry + MCQ, 5-in-a-row) → exercise `prod.mc-mirrors-mp` (MCQ + dropdown, 4-in-a-row).

> **Authoring flag — this lesson is entirely new.** `glossary.md` defines *"Law of diminishing marginal returns — Why MC falls then rises"*, the legacy site says *"more workers allow specialization, so marginal product rises,"* and the legacy quiz's correct answer is *"Specialization, which raises marginal product"* — yet **marginal product is defined nowhere in either source.** The course tests a discrimination that rests on a concept it never taught. There are **zero legacy questions** for either skill here; all items must be authored fresh.

**Article D2 outline**
1. **`BEYOND THE COURSE` badge on the whole lesson**, with the explanation above: this is the vocabulary the course's own answers assume.
2. **Total product, marginal product, average product.** `MP = ΔQ/ΔL` — the extra output from one more worker. `AP = Q/L` — output per worker.
3. **The law, stated properly.** As you add units of a **variable** input to a **fixed** input, marginal product **eventually** falls. **Both qualifiers matter.** *"Eventually"* — it may rise first, through specialization. *"Fixed input"* — which is why this is a **short-run** law and why it does not apply in the long run.
4. **Why MP rises first: specialization.** More workers let each one specialize instead of doing everything, so each additional worker adds more than the last — for a while.
5. **Why MP eventually falls: the fixed input.** One oven, one kitchen, one plot of land. The tenth worker has less capital to work with than the second.
6. **⭐ The bridge equation.** With labor the only variable input at wage W:
   ```
   MC = W / MP        AVC = W / AP
   ```
   **MC is the mirror image of MP.** When MP rises, MC falls. When MP peaks, MC bottoms out. When MP falls, MC rises. The U-shape of MC is not a separate fact to memorize — it is the hump of MP turned upside down.
7. **Worked: the graded QR table.** Each unit of labor costs **$75 per day**. Pre-filled anchors used to verify accuracy throughout: **VC = $375, TC = $1,300, MC = $45**. Show that MC = $45 is exactly $75 ÷ MP over that range, i.e. MP = 5/3 units per worker — the production function is the literal spine of the assignment.
8. **What to write if asked to explain MC's shape.** The defensible split: **specialization explains the falling portion; diminishing marginal returns explains the rising portion.** See the Correction Card in Lesson 4-04.

---

### Lesson 4-03 · `the-cost-formulas`

**Title:** Six costs and the identity that ties them
**Objective:** Compute TC, MC, AFC, AVC and ATC from a table and verify them against the identity.
**Skills:** `cost.marginal-cost`, `cost.averages`, `cost.table-fill`
**Prerequisites:** `the-short-run-and-fixed-costs`

**Items:** Article `D3` → worked example **Clifford's table, FC = $10** → interactive **table filler** (blank cost table; every cell validates on entry, and the identity row goes green only when AFC + AVC = ATC) → exercise `cost.marginal-cost` (numeric entry, 4-in-a-row) → exercise `cost.averages` (numeric entry, 5-in-a-row) → exercise `cost.table-fill` (multi-cell numeric entry, 3 complete tables).

**Article D3 outline**
1. **The formula table.** `TC = FC + VC` · `MC = ΔTC / ΔQ` · `AFC = FC / Q` · `AVC = VC / Q` · `ATC = TC / Q` · **`AFC + AVC = ATC`** · **`ATC − AVC = AFC`**.
2. **The reading counts six short-run cost concepts** — TC, TFC, TVC, ATC, AFC, AVC — and calls **MC the single most important cost concept.** Clifford agrees: *"not all four curves are equally important. The real important ones are marginal cost and average total cost."*
3. **Marginal cost is the cost of producing one more unit.** ⚠️ **There is no MC at Q = 0** — there is nothing to increase from. The MC column of any table starts at Q = 1.
4. **The identity holds at every quantity, and it is your check.** If AFC + AVC doesn't equal ATC on a row, you made an arithmetic error on that row.
5. **Worked: Clifford's table (provenance chip: FC = $10).**

   | Q | VC | FC | TC | MC |
   |---|----|----|----|-----|
   | 0 | 0 | 10 | 10 | — |
   | 1 | 10 | 10 | 20 | 10 |
   | 2 | 17 | 10 | 27 | 7 |
   | 3 | 25 | 10 | 35 | 8 |
   | 4 | 40 | 10 | 50 | 15 |
   | 5 | 60 | 10 | 70 | 20 |
   | 6 | 110 | 10 | 120 | 50 |

   His worked averages: ATC(6) = $120/6 = **$20** · AFC(2) = $10/2 = **$5** · AVC(4) = $40/4 = **$10** · ATC(1) = **$20** · at Q = 5: AVC = **$12**, AFC = **$2**, ATC = **$14** (and 12 + 2 = 14 ✓).
   🔗 **The practice problem "ABC LLC has a Fixed Cost of $10 and Variable Costs as seen in the table" is this exact table.** Work the video and you've already done the practice problem.
6. **⚠️ Do not import the pizza shop's FC = $20 into this table**, or vice versa. Cross-contaminating the two is the easiest way to lose a question in this module.
7. **The column order the course uses throughout:** labor → Q → FC → VC → TC → ATC → AVC → MC. Any table exercise should present the columns in this order.
8. **📌 Correction Cards — Module 7.** (a) The reading states **ATC = $8 per haircut at Q = 80**; its own parameters give **$7** — AVC = $400 ÷ 80 = $5, AFC = $160 ÷ 80 = $2, so ATC = $7. (Its other figure, ATC = $320 ÷ 40 = $8 at Q = 40, **is correct**.) (b) A practice prompt lists **AFC twice** where **ATC** was intended. (c) The **MC formula alert** appears twice in the reading and is **truncated both times**.

---

### Lesson 4-04 · `the-shape-of-the-cost-curves`

**Title:** Why the curves look the way they do
**Objective:** Draw AFC, MC, AVC and ATC correctly and justify every feature of the picture.
**Skills:** `cost.curve-shapes`, `cost.pull-effect`
**Prerequisites:** `the-cost-formulas`, `production-and-diminishing-returns`

**Items:** Article `D4` → interactive **curve builder** (add curves one at a time; the widget refuses a placement that violates the pull effect and explains why) → exercise `cost.curve-shapes` (click-on-graph + MCQ, 5-in-a-row) → exercise `cost.pull-effect` (MCQ + numeric-direction, 5-in-a-row) → **Correction drill** (`spot-the-error`, 2 items, CC-6 and CC-7).

**Article D4 outline**
1. **The total-cost graph first.** Horizontal line = **FC**; **VC** curve above it; **TC = FC + VC** stacked on top. Clifford's aside: this graph may show up on a test but is **less important than the per-unit curves**.
2. **AFC** — falls continuously toward zero. It is an **asymptote**, because you're dividing a fixed amount by larger and larger quantities. **It never turns back up.**
3. **MC** — U-shaped, down then up.
   - **Why it falls: specialization**, which raises marginal product (Lesson 4-02).
   - **Why it rises: the law of diminishing marginal returns**, because at least one resource is fixed.
4. **📌 Correction Card — Module 7 (Clifford's over-compression).** Clifford says *"MC is U-shaped because of the law of diminishing marginal returns."* Diminishing returns explains only the **upward** portion; the downward portion is **specialization**. **Splitting the two causes is the more defensible version, and it is the answer if you are asked to explain the meaning behind the upward-sloping portion of MC.**
5. **AVC and ATC** are both U-shaped, and **MC intersects each at its minimum.**
6. **ATC starts high** because at low output TC is dominated by FC — a tiny denominator against a large numerator.
7. **AVC always lies below ATC** and creeps closer as output grows, because `ATC = AVC + AFC` and AFC is shrinking.
8. **⭐ The vertical distance between ATC and AVC is AFC**, and the gap narrows as output rises. This is the identity, drawn.
9. **⭐ THE PULL EFFECT — stated as a usable test, not just as a description.**

   | If | then the average is | so on the graph |
   |---|---|---|
   | MC < average | **falling** | MC lies below a downward-sloping average |
   | MC > average | **rising** | MC lies above an upward-sloping average |
   | MC = average | **flat — at its minimum** | this is the crossing point |

   The instructor's analogy: one quiz score below your average pulls the average down. **The intersection is not a drawing convention — it is at the minimum because that is the only place an average can stop falling and start rising.**
   Use it forwards: *at Q = 4, ATC = $12 and MC = $9. Is ATC at Q = 5 higher or lower?* MC < ATC ⇒ ATC still falling ⇒ **below $12**.
10. **⭐ MC crosses AVC first, at a lower quantity than it crosses ATC.** Reason: after AVC bottoms out, AFC is *still* falling, and for a while the falling AFC outweighs the rising AVC, so ATC keeps declining a little longer. Verify with the course's own barbershop numbers: from 2 barbers (Q = 40, AVC = $4) to 5 barbers (Q = 80, AVC = $5), MC = ΔVC/ΔQ = $240/40 = **$6**. MC ($6) is above AVC ($5), and AVC is rising. ✓
11. **📌 Correction Cards — Module 7 (transcript glitches).** The Clifford transcript renders **"ABC"** where he says **AVC** (auto-caption error). "Asymptote" is rendered **"asmtote."** And a screencast describes MC going **"from $20 to $14"** between the first and second units, which doesn't match the underlying math.

---

### Lesson 4-05 · `reading-cost-graphs`

**Title:** The box method
**Objective:** Recover any total from per-unit values read off a graph, and go back the other way.
**Skills:** `cost.box-method`
**Prerequisites:** `the-shape-of-the-cost-curves`

**Items:** Article `D5` → worked example **graph → table** → worked example **table → graph** → interactive **box drawer** (click a quantity; the widget draws the ATC×Q, AVC×Q and AFC×Q rectangles and asks for each area) → exercise `cost.box-method` (click-on-graph + numeric entry, 5-in-a-row).

**Article D5 outline**
1. **The idea.** Per-unit curves hide the totals, but every total is a rectangle: a height read off a curve times a width read off the quantity axis.
2. **The three boxes.** `TC = ATC × Q` · `VC = AVC × Q` · `FC = AFC × Q`. And the shortcut: `FC = TC − VC`, which on the graph is the ATC box minus the AVC box.
3. **Practice it in both directions.** Table → graph *and* graph → table. Most students can only do one, and exams ask both.
4. **Worked from the course problem set.** With labeled rectangles on the firm diagram, **edbg = Total Fixed Cost = $4,000** and **edcf = Loss = $1,000**. Walk how each rectangle's corners map to a height and a width.
5. **Forward pointer.** The profit rectangle in Unit 5 is the same manoeuvre with `(P − ATC)` as the height. Learn the box here and Unit 5 gets shorter.

---

### Unit 4 test blueprint

**Format:** 18 items · pass bar **85%** (computational unit).

| Source lesson | Items | Required answer types |
|---|---|---|
| 4-01 short run & fixed costs | 3 | ≥1 drag-to-category |
| 4-02 production & MP | 3 | ≥1 numeric entry (compute MP) |
| 4-03 the formulas | 5 | ≥3 numeric entry, ≥1 multi-cell table fill |
| 4-04 curve shapes | 4 | ≥2 click-on-graph |
| 4-05 box method | 3 | ≥2 numeric entry from a graph |

**Mandatory trap items:**
- One item where **the manager's salary** must be classified as fixed.
- One item asking for **MC at Q = 0** (correct answer: undefined / does not exist).
- One item asking **which curve MC crosses first** and why.
- One item asking to explain the **upward-sloping portion of MC** where "the law of diminishing marginal returns" is correct and "specialization" is the distractor — and one asking about the **downward** portion where the answers swap (CC-7).
- One `spot-the-error` item on the **barbershop ATC = $8 at Q = 80** figure (CC-5).
- One item whose stem uses **FC = $10** with **FC = $20** answers among the distractors (R4 enforcement).

---

## 6. Unit 5 · Market structures: from price takers to price makers

> **Promise:** One method — MR = MC for quantity, demand for price, ATC for cost — applied to three market structures, and you can tell which structure you're in from the shape of one curve.

**Modules:** 8, 9, 10 · **Lessons:** 13 · **Skills:** 27 · **Legacy questions available:** 141

**Unit spine.** Lessons 5-01 to 5-07 build the firm toolkit inside perfect competition. Lessons 5-08 to 5-11 change exactly one thing — the firm now faces a downward-sloping demand curve — and derive every difference from that. Lesson 5-12 puts the firm halfway between. Lesson 5-13 is the comparison table, which by then should read as a summary rather than as new content.

⚠️ **R4 enforcement for this unit.** Distinct parameter sets: **PC worked cases** (q\* = 50, P\* = $5, TR = $250; ATC $3/$5/$7 → profit $100 / breakeven / loss $100) · **PC shutdown case** (q\* = 50, P = $8, ATC = $10, AVC = $6) · **PC problem set** (edbg = TFC $4,000; edcf = Loss $1,000; MC table Q = 14 at MC = MR = $13) · **orange juice** ($100) · **MC Diagram A** (MR = MC at Q = 300; ATC between $18 and $20; ATC minimum ≈ Q = 350) · **MC Diagram B** (MR = MC at Q = 400; P = $30). Never mix.

### Lesson 5-01 · `perfect-competition-characteristics`

**Title:** What makes a market perfectly competitive
**Objective:** List the defining characteristics and explain why they force the firm to be a price taker.
**Skills:** `pc.characteristics`
**Prerequisites:** `finding-equilibrium`, `elasticity-on-the-graph`

**Items:** Article `E1` → exercise `pc.characteristics` (multi-select + MCQ, 5-in-a-row).

**Article E1 outline**
1. **The four market structures.** Perfect competition · monopoly · monopolistic competition · **oligopoly**. Note honestly that oligopoly is **named but never developed** in this course; its only working definition appears in Lesson 5-08's barriers material ("a handful of dominant firms").
2. **The four requirements.** **Many buyers and many sellers**, each too small to affect market price · **identical / homogeneous products** (wheat in the textbook, **milk** in the video) · **perfect information** · **free / easy entry and exit**.
3. **⚠️ "Easy entry" is not the same as zero barriers.** It means modest financial, legal and educational barriers — low enough that many producers can enter if they choose.
4. **→ Therefore the firm is a price taker.** It cannot charge above the market price (it loses all its customers to identical rivals) and it won't charge below (it can already sell everything it wants at the market price). *Listed as not technically a defining characteristic, but always emphasized.*
5. **⭐ Why firm-vs-firm advertising is wasted money here** — the products are identical, so persuading a buyer to prefer your wheat is impossible. But **industry-wide advertising works**: "Got milk?" and "Beef, it's what's for dinner" raise demand for the whole industry. *(This point is on the legacy site and absent from the notes.)*
6. **Forward pointer.** Every difference in Lessons 5-08 onward traces back to violating one of these four.

---

### Lesson 5-02 · `the-price-takers-revenue`

**Title:** P = MR = AR
**Objective:** Explain why the individual firm's demand curve is horizontal and derive the price-taker revenue identity.
**Skills:** `pc.firm-vs-market-demand`, `pc.revenue-identity`
**Prerequisites:** `perfect-competition-characteristics`

**Items:** Article `E2` → interactive **market ↔ firm** (two linked panels; shifting market demand moves P\*, and the firm's horizontal line jumps to the new price in real time) → exercise `pc.firm-vs-market-demand` (click-on-graph + MCQ, 5-in-a-row) → exercise `pc.revenue-identity` (numeric entry + dropdown, 5-in-a-row).

**Article E2 outline**
1. **⭐ Two graphs, two different demand curves.** The **market** demand curve slopes downward as normal. The **individual firm's** demand curve is **horizontal — perfectly elastic — at the market price.** The firm can sell as much as it wants at that price and nothing at all above it. Draw them side by side, with the market panel's P\* extending across into the firm panel as a dotted line.
2. **This is the Ed = ∞ case from Lesson 2-03**, arrived at from the other direction. Say so explicitly.
3. **Worked: orange juice.** The market clears at **$100**. The individual firm's demand curve is a **horizontal line at $100**, and because price is fixed for the firm **that same line is also its marginal revenue curve.**
4. **Why the firm won't undercut either.** It couldn't handle the full industry demand if everyone came to it, and its costs would spike if it tried.
5. **The three revenue concepts.** `TR = P × Q` · `AR = TR / Q`, which **always equals P** — so **the AR curve IS the demand curve** · `MR = ΔTR / ΔQ`, which in PC is **constant and equal to P**, because every extra unit sells at the same market price.
6. **⭐ THE PRICE-TAKER IDENTITY: P = MR = AR.** Box it. This one line is what makes perfect competition tractable, and Lesson 5-09 is entirely about what happens when it breaks.
7. **Quick check.** A firm sells 20 units at $10 → **TR = $200**.

---

### Lesson 5-03 · `profit-maximization`

**Title:** The Golden Rule
**Objective:** Apply MR = MC to find the profit-maximizing output and explain why any other quantity is worse.
**Skills:** `firm.golden-rule`
**Prerequisites:** `the-price-takers-revenue`, `the-cost-formulas`

**Items:** Article `E3` → worked example **the tied-profit table** → interactive **quantity dial** (drag q; a live profit readout falls away on both sides of MR = MC) → exercise `firm.golden-rule` (click-on-graph + numeric entry, 5-in-a-row).

**Article E3 outline**
1. **⭐ THE GOLDEN RULE: produce where MR = MC.** This holds in **every** market structure, not just perfect competition. It is the single most reusable sentence in the second half of the course.
2. **The equivalent form in PC: P = MC**, because MR = P for a price taker. Note that this equivalence is *specific to perfect competition* — it does not survive into Lesson 5-10.
3. **A second equivalent statement the course gives:** produce where **TR exceeds TC by the greatest amount.** Different route, same answer.
4. **Why not less.** **Below** the profit-maximizing quantity, MC sits below the demand line, so **P > MC** — each extra unit brings in more than it costs, so it pays to keep producing.
5. **Why not more.** **Beyond** it, MC exceeds MR, so expanding destroys profit.
6. **Graphically:** q\* is where **MC intersects the horizontal d = MR = AR = P line.**
7. **⭐ Worked table trap.** Profit is tied at **$4 for both Q = 3 and Q = 4**. The target output is **Q = 4**, because MR = MC is the signal to stop expanding *there* — not the earlier quantity with the equal figure. (**MR = MC = $5 at Q = 4.**) ⚠️ The course calls the tied figure "profit per unit"; on the numbers given it is almost certainly *total* profit. Flag the ambiguity rather than resolving it silently.
8. **Worked from the problem set.** Marginal cost table question: profit-maximizing output at **Q = 14 units**, where **MC = MR = $13**.
9. **⚠️ The instructor's own disclaimer.** She states explicitly that the numbers in these teaching examples are **arbitrary**, chosen for illustration rather than realism. Don't try to make them mean anything about real markets.

---

### Lesson 5-04 · `profit-loss-and-breakeven`

**Title:** Did the firm actually make money?
**Objective:** Compare P to ATC at q\*, compute the profit rectangle, and distinguish economic from accounting profit.
**Skills:** `firm.profit-test-and-rectangle`, `firm.economic-vs-accounting-profit`
**Prerequisites:** `profit-maximization`, `reading-cost-graphs`

**Items:** Article `E4` → worked example **the three ATC cases** → interactive **rectangle shader** → exercise `firm.profit-test-and-rectangle` (click-on-graph + numeric entry, 5-in-a-row) → worked example **the coffee shop's real profit** → exercise `firm.economic-vs-accounting-profit` (numeric entry + MCQ, 4-in-a-row).

**Article E4 outline**
1. **The test, at the profit-maximizing output only.** `P > ATC` → **economic profit** · `P = ATC` → **breakeven**, zero economic profit · `P < ATC` → **economic loss**.
2. **Why you can compare per-unit values instead of totals.** Q appears in both TR and TC, so it cancels — comparing P to ATC gives the same verdict as comparing TR to TC, with less arithmetic.
3. **The rectangle.** `Profit = (P − ATC) × Q` — the rectangle between price and average total cost, out to q\*. Same box method as Lesson 4-05, with `(P − ATC)` as the height.
4. **Worked: the three cases** (provenance chip: q\* = 50, P\* = $5, TR = $250).

   | ATC | TC | Result |
   |---|---|---|
   | $3 | $150 | **Profit of $100** |
   | $5 | $250 | **Breakeven**, zero economic profit |
   | $7 | $350 | **Loss of $100** |

5. **⚠️ The loss rectangle is the same *size* as the profit rectangle but means the opposite.** Read which curve is on top before you read the number.
6. **Accounting vs. economic profit.** **Accounting profit** subtracts only **explicit** costs. **Economic profit** subtracts explicit **and implicit (opportunity)** costs.
7. **⭐ Zero economic profit is not failure** — the firm is earning exactly what its resources could earn in their next best use.
8. **`BEYOND THE COURSE` — make it arithmetic, because the slogan alone can't be used.** An accountant reports the shop earned **$80,000** last year. The owner turned down a **$95,000** salary to run it and has **$200,000** of her own money tied up in it, which could earn **5%** elsewhere.

   | | |
   |---|---|
   | Accounting profit | **+$80,000** |
   | − forgone salary | −$95,000 |
   | − forgone return on $200,000 at 5% | −$10,000 |
   | **Economic profit** | **−$25,000** |

   The shop is **accounting-profitable and economically failing**. Now "zero economic profit is not failure" stops being a paradox: it means the owner's $95,000 salary and her 5% return are being **fully paid, with nothing left over.** That is exactly why entry stops there (Lesson 5-07).

---

### Lesson 5-05 · `the-shutdown-decision`

**Title:** Operate at a loss, or shut down?
**Objective:** Apply the AVC test and explain why the fixed cost drops out of the comparison.
**Skills:** `pc.shutdown-rule`, `pc.shutdown-why-avc`
**Prerequisites:** `profit-loss-and-breakeven`

**Items:** Article `E5` → worked example **the $8 / $10 / $6 case, both branches costed** → interactive **three shutdown cases** (a switcher across the three diagrams) → exercise `pc.shutdown-rule` (click-on-graph + dropdown, 5-in-a-row) → exercise `pc.shutdown-why-avc` (MCQ + numeric entry, 4-in-a-row).

**Article E5 outline**
1. **⭐ The shutdown rule compares P to AVC, not to ATC.** Lead with this, because the whole lesson exists to stop the student comparing to the wrong curve.
2. **The rule.** `P ≥ AVC` → **keep operating in the short run**. Revenue covers all variable costs and contributes something toward fixed costs, which must be paid regardless; shutting down means losing the *entire* fixed cost. `P < AVC` → **shut down**; producing loses more than the fixed cost alone. `P = AVC` → **indifferent** — the loss equals fixed costs either way. *(The indifference case is on the legacy site and absent from the notes.)*
3. **Fixed costs are sunk in the short run** and therefore irrelevant to this decision.
4. **⭐ Why AVC and not ATC — the two rules answer different questions.**
   - *"Am I making money?"* → compare **P to ATC**, because ATC counts everything.
   - *"Should I stop?"* → compare **P to AVC**, because the fixed cost gets paid **in both branches** and therefore cancels out.
5. **The algebra, once.**
   ```
   Operate:    loss = FC − (P − AVC)·Q
   Shut down:  loss = FC
   Operating is better  ⟺  (P − AVC)·Q > 0  ⟺  P > AVC
   ```
   FC appears in both lines and cancels. **That single cancellation is the whole rule.**
6. **Worked, with numbers** (provenance chip: q\* = 50, P = $8, ATC = $10, AVC = $6, so AFC = $4). Operate → loss = ($10 − $8) × 50 = **$100**. Shut down → loss = FC = $4 × 50 = **$200**. Each unit sold contributes $8 − $6 = **$2** toward the fixed cost; 50 units × $2 = **$100** of the $200 fixed cost recovered. **The firm is losing money and should keep going.**
7. **The three cases on one diagram.** ① P between AVC and ATC → keep operating at a loss · ② P = AVC → indifferent · ③ P below AVC → shut down.
8. **⭐ Name the general principle: the sunk cost principle.** **A cost that is the same under every option cannot distinguish between the options.** The course reuses it once more without saying so — in Lesson 5-11, a lump-sum tax leaves output unchanged because it doesn't touch MC. Same principle, second instance.

---

### Lesson 5-06 · `where-supply-comes-from`

**Title:** The supply curve, finally derived
**Objective:** Explain why the firm's MC curve above minimum AVC *is* its supply curve, and how market supply is built from it.
**Skills:** `pc.firm-supply-curve`
**Prerequisites:** `the-shutdown-decision`

**Items:** Article `E6` → interactive **price-to-quantity mapper** (hand the firm a price; the widget reads q off MC, and drops to zero below min AVC) → exercise `pc.firm-supply-curve` (click-on-graph + MCQ, 4-in-a-row).

> **Authoring flag.** The legacy site carries this as a single trailing clause and never uses it again; the notes don't have it at all. **Zero legacy questions** — all items authored fresh. This is the course's biggest unclosed loop: the student drew supply curves for eight weeks on the strength of a motivation, never a derivation.

**Article E6 outline**
1. **`BEYOND THE COURSE` badge, with the reason.** In Unit 1 you were told supply slopes up because higher price → more profit → more incentive → more output. That is a *motivation*. It never explained why the incentive runs out, or how much more the firm makes.
2. **The derivation, two sentences.** A price taker faces P = MR and produces where MR = MC, so **for any price you hand it, the firm reads its quantity straight off its MC curve.** A rule that maps each price to a quantity supplied **is** a supply curve. Therefore **the firm's MC curve is its supply curve.**
3. **The truncation.** Below minimum AVC the answer flips to Q = 0 (Lesson 5-05), so the supply curve is MC **only above minimum AVC**, then jumps discontinuously to the vertical axis.
4. **Now the upward slope has an honest answer.** Supply slopes upward **because MC slopes upward, because of diminishing marginal returns** (Lesson 4-02). ⚠️ **But McGlasson's profit-incentive chain is still what she wants written on an exam.** Both are correct; label which is which and don't substitute one for the other on a graded answer.
5. **Market supply in one more step: horizontal summation.** At each price, ask every firm how much it wants to make and add the quantities. If 100 identical farmers each supply 50 bushels at $6, market supply at $6 is **5,000 bushels.** That is the Unit 1 curve, built from parts.
6. **Transfer question the student can now answer.** *"The market price of wheat rises from $4 to $6. Using the firm's cost curves, explain exactly how much more this farmer produces and why the amount is finite."*

---

### Lesson 5-07 · `perfect-competition-in-the-long-run`

**Title:** Entry, exit, and the real world
**Objective:** Explain why long-run economic profit is zero under free entry, and evaluate whether perfect competition describes real markets.
**Skills:** `pc.long-run-entry-exit`, `pc.graddy`
**Prerequisites:** `profit-loss-and-breakeven`

**Items:** Article `E7` → interactive **entry animation** (profit → firms enter → industry supply shifts right → price falls → profit shrinks to zero) → exercise `pc.long-run-entry-exit` (ordering + MCQ, 5-in-a-row) → exercise `pc.graddy` (MCQ + multi-select, 4-in-a-row).

**Article E7 outline**
1. **The entry loop.** Economic profit **attracts entry** → industry supply rises → price falls → entry stops once **P = ATC** → **zero economic profit in the long run.** The video calls the entrants "sharks."
2. **The exit loop.** Losses cause **exit** → industry supply falls → price rises → exit stops once survivors break even.
3. **Connect it to the arithmetic in Lesson 5-04.** Zero economic profit means the owner's next-best salary and next-best return are being paid in full. There is simply no *bonus* for entering this industry rather than doing the next best thing — which is exactly why the flow of entrants stops.
4. **⭐ This is the key structural contrast with monopoly**, where barriers block the entry that would otherwise compete profit away.
5. **Graddy, "Fishing for Perfect Competition."** Research on the **Fulton Fish Market** in New York — the market **Alfred Marshall** had used as his illustration of a competitive market.
6. **Finding 1 — imperfect information.** Sellers charged **different prices to different buyers for identical fish**, and buyers did not know it. 🔗 **Carry this forward:** that behaviour is textbook **price discrimination**, a monopoly behaviour, and it reappears in Lesson 5-11.
7. **Finding 2 — hidden barriers to entry.** An **organized-crime reputation deterred new entrants** despite **visibly empty stalls.** Barriers can exist without being formal or visible.
8. **Conclusion.** Perfect competition **rarely if ever exists in the real world**, but it remains a useful **theoretical benchmark** against which real markets are measured. *(This is also the argument the student made in a graded discussion post — the site should surface that as a "you already wrote this" callback.)*

---

### Lesson 5-08 · `monopoly-and-barriers-to-entry`

**Title:** One seller, and why nobody else can join
**Objective:** Define monopoly, explain what a price maker can and cannot do, and classify barriers to entry.
**Skills:** `mono.definition`, `mono.price-maker-constraint`, `mono.barriers`
**Prerequisites:** `perfect-competition-in-the-long-run`

**Items:** Article `E8` → exercise `mono.definition` (MCQ + multi-select, 4-in-a-row) → worked example **"why doesn't it just charge $1,000?"** → exercise `mono.price-maker-constraint` (MCQ + click-on-graph, 4-in-a-row) → interactive **barrier classifier** (drag 12 real cases onto legal / natural / input-control) → exercise `mono.barriers` (drag-to-category + MCQ, 5-in-a-row).

**Article E8 outline**
1. **Definition and the notes' five characteristics.** A **pure monopoly** is a market with a **single seller**: **one firm is the entire industry** · **unique product with no close substitutes** · **blocked entry** · the firm is a **price maker**, not a price taker · it faces the **entire market demand curve**, which slopes downward.
2. **⚠️ The instructions page gives a different five.** 1 profit maximizer · 2 price maker · 3 high barriers to entry · 4 single seller · 5 price discrimination. Both lists exist in the course material. Know both; know which source each came from.
3. **📌 Correction Card — Module 9 (revenue confused with profit).** The instructions page explains "profit maximizer" as charging a high price *"thereby maximizing its revenue."* **Revenue is not profit.** The firm maximizes **profit = TR − TC**, at MR = MC. **Repeating the source's phrasing on an exam would be marked wrong.**
4. **📌 Correction Card — Module 9 (price discrimination described incorrectly).** The same page's characteristic 5 says *"in an elastic market the firm will sell a high quantity if the price is less…"*, which describes **movement along a downward-sloping demand curve**, not price discrimination. The correct definition is in Lesson 5-11.
5. **⭐ A monopolist cannot set price and quantity independently.** Pick one point on the demand curve; the curve determines the other coordinate. Raise price → quantity sold falls. Lower price → quantity sold rises.
6. **`BEYOND THE COURSE` — so why doesn't it just charge $1,000?** It may. Nobody stops it. **The demand curve stops it:** at $1,000 quantity demanded may be zero, and TR = $1,000 × 0 = $0. **Monopoly power is power over which point on the curve, not power over buyers.** Two consequences the course never states: **(a) a monopoly can lose money** — if demand sits below ATC everywhere, the best available point is still a loss, and the firm follows the *same* shutdown rule as anyone else; **(b) a monopolist has no supply curve**, because "supply curve" means quantity as a function of a price handed to you from outside, and nobody hands a monopolist a price.
7. **Pure monopoly is rare; monopoly POWER is the common case** — partial rather than absolute control over price and output. Near-monopoly examples: **Microsoft Windows, patented prescription drugs, cable companies.**
8. **Barriers — A. Legal.** **Government franchise** (only one firm licensed to operate the industry — the **postal service** in most countries) · **licensing** to establish competence or quality (hair stylists, bartenders, contractors, electricians, plumbers) · **patents**, justified because developing a new drug or chip costs millions and without protection competitors would **free ride**, so no one would invent; while the patent holds, the potential is monopoly profits for years.
9. **Barriers — B. Natural monopoly.** One large firm can supply the whole market at **lower cost** than several smaller ones. Cause: **economies of scale** — ATC keeps falling as output expands throughout the relevant range, so it is **genuinely more efficient** to have a single producer. Examples: **public utilities — water, gas, electricity.** Cheaper for one firm to lay one set of pipes than for competitors to lay a maze of duplicates.
10. **Barriers — C. Control over an important input.** **Alcoa** monopolized aluminum through control of **bauxite** (the notes say "early twentieth century"; the legacy site dates it late 1800s to the early 1940s — flag the discrepancy, don't pick). **De Beers** of South Africa controlled roughly **80%** of world diamond output at its peak; **today under 40%**, broken by new deposits in **Russia, Canada and Australia.**
11. **⭐ The source's caveat.** Resource control is **rarely a durable source of monopoly power** — goods trade internationally, resources are widely owned, and close substitutes tend to appear.
12. **⭐ Monopoly profits can persist into the long run**, because barriers block the entry that would compete them away. This is the one row of the Lesson 5-13 table that differs from both other structures.
13. **One Minute Economics — the thesis.** Barriers are **complex and context-dependent, not simply good or bad.** *Downside:* heavy barriers everywhere → startups can't gain a foothold → **monopolies (one dominant firm) or oligopolies (a handful)** and a "competition-free ride" for incumbents; usually bad for consumers. *Upside:* where **lives are at stake**, barriers are justified — **air travel**, where safety, capital and regulatory standards genuinely matter. The channel also flags **the economics of lobbying**: firms creating or reinforcing regulatory barriers to protect their position.

---

### Lesson 5-09 · `why-mr-lies-below-demand`

**Title:** The one thing that changes
**Objective:** Explain and draw why marginal revenue falls below price when the demand curve slopes down.
**Skills:** `mono.mr-below-demand`, `mono.draw-mr`
**Prerequisites:** `monopoly-and-barriers-to-entry`, `the-price-takers-revenue`

**Items:** Article `E9` → worked example **the $4 → $3 revenue table** → interactive **MR builder** (drag a demand line; MR is drawn live at double the slope, with the half-way construction shown) → exercise `mono.mr-below-demand` (numeric entry + MCQ, 5-in-a-row) → exercise `mono.draw-mr` (click-on-graph, 4-in-a-row).

**Article E9 outline**
1. **⭐ The mechanism.** Because the monopolist faces a downward-sloping demand curve, it must **lower price on all units** to sell one more. Therefore **P > MR at every output level**, and **the MR curve lies below the demand curve.** Contrast with PC, where P = MR = AR because firm demand is horizontal.
2. **The decomposition.** **Output effect (positive)** — revenue gained from selling the additional unit. **Price effect (negative)** — revenue lost because all previous units now sell at the lower price. The price effect is what drags MR below price.
3. **Worked: the textbook's $4 → $3 case.** Dropping price to sell an additional unit costs revenue on the units that would have sold at the higher price, so marginal revenue falls faster than price.
4. **A consequence worth stating.** When the monopolist cuts price to reach new customers, **existing customers benefit too** — which is precisely the source of the price effect.
5. **`BEYOND THE COURSE` — where exactly do you draw MR?** The course requires you to *draw* MR in Lessons 5-10 and 5-12 and never says where to put it, so students draw "some line below D," read MR = MC off it, and get a quantity wrong by an arbitrary amount. For any straight-line demand **P = a − bQ**, `TR = aQ − bQ²`, so **MR = a − 2bQ**: same vertical intercept, **exactly twice the slope**.
   > **THE HALF-WAY RULE.** MR starts at the same point on the price axis as demand and hits the quantity axis at **half** the quantity where demand does. At any height, MR sits **half-way across** from the price axis to the demand curve.

   On the hats curve (P = 18 − 0.002Q): demand meets the quantity axis at **Q = 9,000**, so **MR = 18 − 0.004Q** meets it at **Q = 4,500**. Draw MR from ($18, 0) to (0, 4,500). No guessing.
6. **`BEYOND THE COURSE` — the payoff, and it welds Unit 2 to Unit 5.** MR turns **negative** past Q = 4,500. Since MC is always positive, MR = MC can never occur where MR < 0. Therefore **a monopolist never operates on the inelastic half of its demand curve** — if it found itself there it could raise price, sell less, take in *more* revenue and spend *less* on production, which is strictly better on both sides. Recall from Lesson 2-05 that TR peaks exactly at Q = 4,500, where |Ed| = 1.

---

### Lesson 5-10 · `the-three-step-method`

**Title:** Quantity, price, cost — in that order
**Objective:** Execute the three-step construction on a monopoly diagram without reading price off the wrong curve.
**Skills:** `mono.three-step`, `firm.graph-reading-traps`
**Prerequisites:** `why-mr-lies-below-demand`, `profit-loss-and-breakeven`

**Items:** Article `E10` → worked example **a full monopoly diagram, all three steps** → interactive **step gate** (the widget will not let the student proceed to step 2 until step 1's quantity is correct, and rejects a price taken from MC or ATC with a specific hint) → exercise `mono.three-step` (click-on-graph sequence, 5-in-a-row) → exercise `firm.graph-reading-traps` (click-on-graph + MCQ, 5-in-a-row).

**Article E10 outline**
1. **⭐ THE THREE-STEP METHOD.** The source calls it "the key," and it works for monopoly and monopolistic competition alike.
   1. **MR = MC → drop down to Q\*.**
   2. **From Q\* go UP TO THE DEMAND CURVE, then left → P\*.** Then TR = P\* × Q\*.
   3. **From Q\* go up to ATC, then left → ATC.** Then TC = ATC × Q\*. **Profit = TR − TC.**
2. **⭐⭐ Step 2 is where almost everyone loses the point.** **Price comes off the demand curve — never off MR, never off MC, never off ATC.** Put this in the largest call-out on the page.
3. **The profit/loss test at Q\* is identical to Lesson 5-04.** P > ATC profit · P = ATC breakeven · P < ATC loss.
4. **⭐ A monopolist earning positive economic profit satisfies both `P > ATC` and `P > MR = MC`.** The first gives positive profit; the second is what makes it a monopoly rather than a price taker.
5. **On the diagram.** TR is the rectangle P × Q. TC is the rectangle ATC × Q. **Profit is the area between price and ATC, out to Q\*.**
6. **The recurring graph-reading traps, as a checklist.**
   - Pulling **price from the MC or ATC curve** instead of demand.
   - Using the wrong output level — **stopping one gridline early.**
   - Confusing the **MC–ATC intersection** (minimum ATC / efficient scale) with the **profit-maximizing quantity** (MR = MC). **They are different quantities.**
   - ⚠️ **Never carry numerical values between different graph problems.** Each diagram uses its own parameters.
7. **📌 The three things that never change** (from `market-structure-comparison.md`, and worth stating here rather than saving for Lesson 5-13): **MR = MC gives the quantity** in every structure · **the demand curve gives the price** at that quantity · **ATC at that quantity gives cost per unit**, and comparing it to P gives profit / loss / breakeven.

---

### Lesson 5-11 · `monopoly-efficiency-and-policy`

**Title:** Is monopoly bad, and what do you do about it?
**Objective:** Explain the deadweight loss of monopoly, distinguish per-unit from lump-sum taxes, and argue both sides of the innovation debate.
**Skills:** `mono.price-discrimination`, `mono.dwl-and-efficiency`, `mono.policy-taxes-and-regulation`, `mono.objections-and-innovation`
**Prerequisites:** `the-three-step-method`, `deadweight-loss`

**Items:** Article `E11` → exercise `mono.price-discrimination` (MCQ, 4-in-a-row) → interactive **monopoly DWL shader** (shows the gap between Q\* and the P = MC quantity, shaded as the familiar triangle) → exercise `mono.dwl-and-efficiency` (click-on-graph + MCQ, 4-in-a-row) → worked example **two taxes, one firm** → exercise `mono.policy-taxes-and-regulation` (MCQ + dropdown, 4-in-a-row) → exercise `mono.objections-and-innovation` (multi-select, 4-in-a-row).

**Article E11 outline**
1. **Price discrimination = charging different buyers different prices for the same good.** If a question asks for the definition, use that one. *(Entirely absent from the notes; from the legacy site.)*
2. **🔗 The Fulton Fish Market cross-reference.** Graddy's sellers charging different buyers different prices for identical fish **is** price discrimination — and it was her evidence that the market wasn't perfectly competitive. One finding, two modules.
3. **The efficiency case against monopoly.** Society wants the **allocatively efficient quantity, where price equals the additional cost of production** (P = MC — Lesson 3-02's idea, now applied to a firm). The monopoly produces **less** than that, and **the missing units are deadweight loss.** Stated directly: a monopoly produces **too little output at too high a price**, causing DWL.
4. **The triangle is the same one from Lesson 3-04.** Bounded by demand above and MC below, spanning from the monopolist's Q\* to the efficient quantity. Different cause, identical geometry — say so.
5. **⭐ This is why governments regulate monopolies** — imposing a **price ceiling at the socially optimal price** to force output up to the efficient level. Unit 3's ceiling machinery, used constructively for once.
6. **Two taxes, opposite effects.** **Per-unit tax** hits variable cost per unit → **MC shifts up** → **P ↑, Q ↓.** **Lump-sum tax** is one-time and hits fixed cost → **MC unchanged** → **P and Q stay the same**; it changes ATC and total profit but leaves the marginal condition untouched.
7. **⭐ Why: profit maximization depends on *marginal* conditions.** This is the **sunk cost principle** from Lesson 5-05, second instance. Fixed costs don't affect marginal decisions, in either setting.
8. **Is monopoly "bad"? — the notes' two objections.** **Objection 1 — equity/fairness:** many feel it isn't fair that monopoly owners earn **persistent economic profits** without working harder than other firms. **Objection 2 — inefficiency** *(the source says most economists consider this the more serious objection)*: monopoly produces **lower output at a higher price** than perfect competition would. *(This framing and the "most economists" ranking are in the notes and absent from the legacy site.)*
9. **The innovation debate** *(notes-only — entirely absent from the legacy site)*. **Against:** lack of competition undermines technological advancement; monopolists get comfortable collecting profits and stop improving. Case: **American railroads** held strong monopoly power early last century, spent little on R&D, didn't push to improve rail transport — and advances in **substitute** transport (cars, trucks, airplanes) eventually destroyed their monopoly power. **For:** many near-monopolists were major innovators — **Microsoft, IBM, Polaroid, Xerox.** **Innovation is often how monopoly is obtained** in the first place, since patents grant monopoly over new products or cost-saving technology. Monopolists still want *more* profit, so any cost-lowering or revenue-expanding innovation pays. And **patents expire**, creating an ongoing incentive to keep innovating.

---

### Lesson 5-12 · `monopolistic-competition`

**Title:** The love child
**Objective:** Graph a monopolistically competitive firm in the short and long run and explain excess capacity.
**Skills:** `mc.definition`, `mc.demand-and-short-run`, `mc.long-run-and-excess-capacity`
**Prerequisites:** `the-three-step-method`, `perfect-competition-in-the-long-run`

**Items:** Article `E12` → exercise `mc.definition` (MCQ + multi-select, 4-in-a-row) → interactive **the three demand curves** (one panel, a slider morphing firm demand from horizontal → flat-sloping → steep, with the structure name updating) → exercise `mc.demand-and-short-run` (click-on-graph + MCQ, 5-in-a-row) → interactive **entry animation** (SR profit → demand shifts left → tangency) → exercise `mc.long-run-and-excess-capacity` (click-on-graph + MCQ, 5-in-a-row).

**Article E12 outline**
1. **What it is.** A market structure in which **many producers of somewhat different products compete.** The course's framing: the **"love child" of perfect competition and monopoly** — it borrows many firms and free entry from PC, and the downward-sloping demand curve from monopoly. It has features of both but **sits closer to competition.**
2. **The characteristics, both versions.** The legacy site's three: **product differentiation · many sellers · free entry and exit.** The notes' four: **many firms · differentiated but highly similar and highly substitutable products · easy entry and exit · a little, but not much, market power.** The split the site draws: like monopoly → **price makers**; like PC → **easy entry, no real barriers**; unlike PC → **similar but not identical products.**
3. **Real-world examples.** Restaurants, clothing stores, beauty salons, video stores, hardware stores, coffee houses — *"monopolistically competitive markets are common in the real world."* The **coffee house**: many buyers and sellers with low barriers, but each shop differs by **location, décor, products and service.** The **restaurant**: it holds a "monopoly" over its own **unique name, menu, service quality and location** while facing many competitors selling prepared meals. Sellers can be regarded as **"monopolists of their own particular brands."** The running course illustration is the **toothbrush** — dozens of brands, all recognizably the same product, each slightly differentiated.
4. **The firm's demand curve.** A **small fraction of overall market demand**, and **highly but not perfectly elastic** → **downward-sloping but fairly flat.**
5. **⭐ THE CONTRAST CHAIN WORTH MEMORIZING.** **PC firm = horizontal** (no price control) → **MC firm = downward-sloping, fairly flat** (a little price control) → **monopoly = steeper downward-sloping** (substantial price control).
6. **Graph it exactly like the monopoly graph.** Downward demand → MR below demand → add MC → **MR = MC gives q\*** → **use the demand curve** for price → ATC at q\* for cost per unit. Universal restatement: **MR = MC gives quantity; demand gives price; ATC gives cost per unit at that quantity.**
7. **Short run — behaves like a monopolist.** The firm can **make money, lose money, or break even**; it has enough market power to set a price above or below its cost per unit. TR is the rectangle P\* × q\*; TC is the rectangle from q\* up to ATC and across; profit is the difference between the two rectangles.
8. **Long run — behaves like PC: zero economic profit.** **SR profit → entry:** other firms see the profit → enter → they draw customers away → the existing firm's **demand curve shifts LEFT (and MR with it)** → the firm eventually breaks even. Entry continues **as long as profits still exist. SR loss → exit:** some firms exit → their customers shift to the sellers who remain → remaining firms' **demand curves increase** until they break even → exit stops.
9. **⭐ The precise long-run condition.** **ATC touches (is tangent to) the demand curve exactly at the output where MR = MC.** At that point the TR and TC rectangles are identical, so profit is zero. **Note it is tangency at that output — NOT ATC at its minimum.** This is the single most misread feature of the diagram.
10. **⭐ Excess capacity.** A **perfectly competitive** firm in long-run equilibrium operates at the **most efficient point — the lowest per-unit cost on the LRATC curve.** A **monopolistically competitive** firm always operates **just shy of peak efficiency** — slightly **higher cost per unit, producing fewer units.** *(The source describes this clearly but never names it; the textbook term is **excess capacity** and the glossary keeps it.)*
11. **⚠️ Two diagrams from the problem sets, with different parameters — do not mix their numbers.** **Diagram A:** MR = MC at **Q = 300**; ATC there reads **between $18 and $20**. The $18 gridline is the **ATC minimum**, which occurs at a higher quantity (around Q = 350), so at Q = 300 the ATC value sits slightly above $18. *(The alternative reading of exactly $18 was argued and rejected.)* **Diagram B:** MR = MC at **Q = 400 units per week**, with **P = $30** read up to the demand curve. At 350 units MR still exceeds MC, so the firm would gain by expanding — **350 is the trap answer.** On that particular diagram Q = 400 also happens to be where MC crosses ATC.
12. **📌 Correction Card — Module 10.** The Source C transcript is **truncated mid-sentence at 5:49**: *"charging less than monopoly but more…"* The completion is almost certainly "…more than a perfectly competitive market," but **that phrase is not actually in the submitted text.**

---

### Lesson 5-13 · `comparing-the-three-structures`

**Title:** One table, three structures
**Objective:** Reproduce the comparison table and explain which two kinds of efficiency each structure achieves.
**Skills:** `structures.compare`, `structures.efficiency-types`
**Prerequisites:** `monopolistic-competition`, `monopoly-efficiency-and-policy`

**Items:** Article `E13` → interactive **build the table** (drag cells into a blank 3-column grid; wrong placements get a one-line reason) → exercise `structures.compare` (drag + MCQ, 5-in-a-row) → exercise `structures.efficiency-types` (MCQ + multi-select, 4-in-a-row, badged).

**Article E13 outline**
1. **The table**, reproduced exactly as `market-structure-comparison.md` gives it — number of firms, product, entry & exit, firm's demand curve, price control, revenue identity, profit rule, equivalent form, short-run outcome, long-run profit, long-run efficiency, output & price vs. others.
2. **⭐ The three things that never change.** MR = MC gives the quantity, in every structure, always · the demand curve gives the price at that quantity — **never read price off MC or ATC** · ATC at that quantity gives cost per unit, and comparing it to P gives profit / loss / breakeven.
3. **⭐ The one thing that does change: the relationship between P and MR.** PC — firm demand is horizontal, so **P = MR**. Everyone else — firm demand slopes down, so the firm must cut price on all units to sell one more, so **MR falls faster than price** and **P > MR**. Every other row of the table follows from this one.
4. **⭐ Why long-run profit differs.** **Only a firm with barriers to entry can sustain profits in the long run.** PC and monopolistic competition have free entry, so profit is competed to zero and losses are exited away. Monopoly has barriers, so profits persist.
5. **`BEYOND THE COURSE` — "efficiency" is two different words.** The course uses one term for two concepts: Lesson 5-11 calls monopoly inefficient because it **restricts output**; Lesson 5-12 says the MC firm operates "just shy of peak efficiency," which is about **minimum ATC**. These are not the same claim. "Productive efficiency" appears **zero times** in either source.

   | | **Allocative efficiency** | **Productive efficiency** |
   |---|---|---|
   | Question | Are we making the **right amount**? | Are we making it **as cheaply as possible**? |
   | Test | **P = MC** | **produce at minimum ATC** |
   | Fails when | P > MC — units worth more than they cost aren't made | operating on either slope of the ATC curve |

   | Structure (long run) | Allocative (P = MC)? | Productive (min ATC)? |
   |---|---|---|
   | **Perfect competition** | **Yes** — P = MR = MC | **Yes** — entry drives P to min ATC |
   | **Monopolistic competition** | **No** — P > MR = MC | **No** — tangency is left of min ATC (excess capacity) |
   | **Monopoly** | **No** — P > MR = MC | **No** — nothing pushes it to min ATC |

   Now the notes' two separate claims — "PC operates at minimum LRATC" and "monopoly produces too little at too high a price" — are visibly the same table, two different columns.
6. **The output-and-price ordering.** Monopolistic competition falls **between the two extremes**: more output than a monopoly but less than perfect competition, and a price less than a monopoly but more than perfect competition. ⚠️ Recall CC-9: the transcript stating this is truncated exactly here.

---

### Unit 5 test blueprint

**Format:** 30 items · two sittings permitted (items 1–15 = perfect competition; 16–30 = monopoly and monopolistic competition) · pass bar **85%**.

| Source lessons | Items | Required answer types |
|---|---|---|
| 5-01, 5-02 characteristics & revenue | 4 | ≥1 click-on-graph (market ↔ firm), ≥1 numeric |
| 5-03, 5-04 golden rule, profit test | 6 | ≥2 click-on-graph, ≥2 numeric entry |
| 5-05, 5-06 shutdown, firm supply | 4 | ≥1 numeric (cost both branches), ≥1 click-on-graph |
| 5-07 long run & Graddy | 3 | ≥1 ordering |
| 5-08 monopoly & barriers | 4 | ≥1 drag-to-category |
| 5-09, 5-10 MR and three-step | 5 | ≥3 click-on-graph (one full three-step sequence) |
| 5-11 efficiency & policy | 2 | ≥1 MCQ on per-unit vs. lump-sum |
| 5-12 monopolistic competition | 4 | ≥2 click-on-graph (one long-run tangency) |
| 5-13 comparison | 3 | ≥1 drag-to-table |

**Mandatory trap items:**
- One three-step item where the price read off **ATC** is a listed distractor.
- One item asking for the quantity at the **MC–ATC intersection** vs. the **MR = MC** quantity in the same diagram.
- One shutdown item where the firm is **losing money and should keep operating** (P = $8, ATC = $10, AVC = $6).
- One item where a firm has **positive accounting profit and negative economic profit.**
- One monopolistic-competition long-run item where **"ATC is at its minimum"** is the attractive wrong answer (correct: tangency at the MR = MC output).
- One `spot-the-error` item on **"maximizing its revenue"** (CC-8).
- One item drawn from **Diagram B** where **Q = 350** is offered (the trap answer; correct is Q = 400).

---

## 7. Unit 6 · When markets fail

> **Promise:** You can name why a market produced the wrong amount, draw the gap, and pick the remedy that actually fits the failure.

**Modules:** 11 · **Lessons:** 5 · **Skills:** 9 · **Legacy questions available:** 23

⚠️ **Unit-level authoring note — this is the inverted unit.** Everywhere else the legacy site is level with or ahead of the notes. Here it is far behind: **public goods, the free rider problem, common resources and the tragedy of the commons are fully developed in the notes and marked "not yet developed" on the site.** The legacy bank has only 23 items across four conceptual topics (`m11.def`, `m11.neg`, `m11.rem`, `m11.info`), **no graph topic, and no externality SVG in `GRAPHS`.** Lessons 6-02 and 6-04 are therefore almost entirely fresh authoring. This unit needs the most new exercise items of any unit in the course — see §10.

### Lesson 6-01 · `externalities`

**Title:** Costs that land on someone else
**Objective:** Define the four sources of market failure and distinguish private, external and social cost.
**Skills:** `fail.externality-basics`, `fail.negative-externality`, `fail.positive-externality`
**Prerequisites:** `deadweight-loss`, `supply-shifts-and-determinants`

**Items:** Article `F1` → interactive **cost splitter** (a transaction card; drag each cost onto "the firm pays" or "someone else pays," with the social-cost total updating) → exercise `fail.externality-basics` (multi-select + dropdown, 4-in-a-row) → exercise `fail.negative-externality` (MCQ + dropdown, 5-in-a-row) → exercise `fail.positive-externality` (MCQ + dropdown, 4-in-a-row).

**Article F1 outline**
1. **The four sources of market failure, as the course names them.** **Externalities · public goods · asymmetric information · the free rider problem.** Externalities are the one developed most fully in the submitted material.
2. **⭐ The root cause of both positive and negative externalities:** producers and consumers **receive the wrong signals.** Prices fail to reflect the full costs or benefits of the activity. Everything else in this unit is a special case of that sentence.
3. **The cost vocabulary.** **Externality (also called a spillover)** — a cost or benefit falling on someone outside the transaction. **Private cost** — the costs the transacting firm actually pays. **External cost** — the costs borne by third parties, which the firm avoids paying. **Social cost = private + external.** **Internalize** — to make a firm bear a cost it was previously pushing onto others; that is the entire point of a corrective tax.
4. **⭐ The steel mill — the mechanism, not just the example.** The firm pays for labor, capital, energy and raw materials. But **no one owns the air**, so the firm does not pay for using it. Because those external costs are avoided, the firm's **private costs are lower than the true costs to society** — which is exactly why its supply curve sits **below** the true social cost curve. Neighbours suffer **disease, property damage, and falling property values** (a real loss of wealth) — genuine costs borne by people outside the transaction.
5. **Result: the market overproduces.** Because the cost signal is too low, the market quantity is **above** the efficient quantity.
6. **Driving a car, as a table.** *Private costs:* purchase, maintenance, insurance, fuel. *External costs:* smog, emissions, congestion, highway wear, climate effects.
7. **The everyday versions.** A loud stereo at 2am, a barking dog, a 7am leaf blower. Small-scale versions of the same third-party problem — useful because they make "externality" stop sounding like an industrial word.
8. **Positive externalities: benefits spill over, so the market underproduces.** Examples: **education, inoculations,** and **Silicon Valley clustering** (firms benefit from each other's proximity and knowledge).
9. **The symmetry to hold onto.** Negative externality → cost signal too low → **over**production. Positive externality → benefit signal too low → **under**production. Same failure, opposite sign.

---

### Lesson 6-02 · `the-externality-graph`

**Title:** Drawing the gap
**Objective:** Draw social cost above private supply, identify the efficient quantity, and shade the deadweight loss.
**Skills:** `fail.externality-graph`
**Prerequisites:** `externalities`, `deadweight-loss`

**Items:** Article `F2` → interactive **wedge widget** (drag the size of the external cost; the social-cost curve lifts, the efficient quantity slides left, the DWL triangle resizes) → exercise `fail.externality-graph` (click-on-graph + numeric entry, 5-in-a-row).

> **Authoring flag.** A social-cost-vs-private-cost SVG exists in the legacy site's Module 11 prose but is **not in `GRAPHS` and no bank item references it.** Zero legacy questions. Build the SVG into the reusable graph set and author all items fresh.

**Article F2 outline**
1. **`BEYOND THE COURSE` badge — but only just.** The course states every ingredient (private below social, overproduction, corrective tax); it never assembles them into one diagram. This lesson assembles it.
2. **Why the social cost curve sits ABOVE private supply, and why that's a vertical statement.** At any given quantity, the true cost of that unit to society is the firm's cost **plus** the external cost. That is a statement about height at a fixed quantity — the **vertical read** from Lesson 1-03, third and final appearance.
3. **The construction.** Draw D and S (private) as usual → mark the market outcome Q_market at their intersection → draw the social cost curve **parallel above** S, separated vertically by the per-unit external cost (the same **parallel shift** geometry as a tax in Lesson 1-06) → the **efficient quantity Q\*** is where D meets **social cost**, and it is to the **left** of Q_market.
4. **The deadweight loss.** Every unit between Q\* and Q_market costs society more than buyers value it. The triangle is bounded by the **social cost curve above and the demand curve below**, spanning Q\* to Q_market. **`DWL = ½ × (external cost per unit) × (Q_market − Q\*)`.**
5. **🔗 It is the same triangle as Lesson 3-04 and Lesson 5-11.** Three causes — a ceiling, a monopolist, an unpriced cost — one geometry: **trades that should happen don't, or trades that shouldn't happen do.** Say this plainly; it is the unifying idea of the whole back half of the course.
6. **The positive-externality mirror.** Social *benefit* sits **above** private demand, the efficient quantity is to the **right** of the market quantity, and the triangle points the other way.
7. **What the corrective tax does on this diagram.** A per-unit tax equal to the external cost lifts private supply **onto** the social cost curve, moving the market outcome to Q\*. The DWL triangle closes to nothing. This is what "internalize" looks like drawn.

---

### Lesson 6-03 · `remedies`

**Title:** Tax, subsidy, or patent?
**Objective:** Match a remedy to a failure, and explain why technology spillovers are the exception.
**Skills:** `fail.remedies`
**Prerequisites:** `the-externality-graph`

**Items:** Article `F3` → interactive **remedy matcher** (8 scenario cards → tax / subsidy / patent / regulation / toll) → exercise `fail.remedies` (drag-to-category + MCQ, 5-in-a-row).

**Article F3 outline**
1. **Negative externality → the corrective (pollution) tax.** Estimate the external cost and tax the firm that amount, forcing it to **internalize** the cost. Also used: **regulation** and **tolls**.
2. **Positive externality → subsidy**, which mirrors the corrective tax. 🔗 **Same mechanism as the tax and subsidy determinants back in Lesson 1-06:** a tax raises per-unit cost, a subsidy lowers it. This is the third time the course uses the same parallel shift; point at it.
3. **⭐ Technology spillovers are the exception — note the asymmetry.** Subsidies would require **measuring** the spillover, and technology spillovers are difficult to measure. A **patent** lets the breakthrough firm capture most of the profits → **internalizes the externality** → restores the incentive to invest in R&D. The source calls patent protection *"one of the most effective ways"* to handle spillovers.
4. **The rule, boxed, because the reading explicitly asks you to distinguish these.**
   > Negative externality → **tax**. Standard positive externality → **subsidy**. **Technology spillover → patents (property rights), NOT subsidies.**
5. **🔗 And notice what a patent also is.** In Lesson 5-08 a patent was a **barrier to entry** creating monopoly power. Here it is a **remedy** for a market failure. Same instrument, two roles — which is exactly the One Minute Economics thesis that barriers are **context-dependent, not simply good or bad.**

---

### Lesson 6-04 · `public-goods-and-common-resources`

**Title:** Rival, excludable, and the things that are neither
**Objective:** Classify a good on the rival/excludable grid and explain why the private market undersupplies public goods.
**Skills:** `fail.rival-excludable`, `fail.public-goods-free-rider`, `fail.common-resources`
**Prerequisites:** `externalities`

**Items:** Article `F4` → interactive **2×2 sorter** (drag 12 goods onto the rival × excludable grid, including the empty fourth cell) → exercise `fail.rival-excludable` (drag-to-grid + MCQ, 5-in-a-row) → worked example **national defense, $10 billion** → exercise `fail.public-goods-free-rider` (numeric entry + MCQ, 4-in-a-row) → exercise `fail.common-resources` (MCQ + multi-select, 4-in-a-row).

> **Authoring flag.** All three skills have **zero legacy questions.** This entire lesson is fresh authoring despite being fully written up in the notes.

**Article F4 outline**
1. **Two defining properties.** **Rival** — one person's consumption prevents another's. **Excludable** — easy or cheap to keep non-payers from consuming.
2. **The grid, as the source gives it.**

   | Type | Rival? | Excludable? | Examples from the source |
   |---|---|---|---|
   | **Private good** | Yes | Yes | Cheeseburger, food, clothing, cars, houses |
   | **Public good** | **No** | **No** | National defense |
   | **Common resource** | **Yes** | **No** | Ocean fish, congested freeways, the Internet |

3. **⚠️ The fourth cell.** Excludable but non-rival is sometimes called a **club good** or artificially scarce good. **The source does not cover it. Don't assume it's on the exam** — but know the grid has four cells, not three, so an empty row doesn't read as an error.
4. **The definitions.** **Public good** (source's own wording): consumable simultaneously with everyone else even if you don't pay. **Free rider:** a person who benefits from something without expending effort or paying for it.
5. **⭐ Worked: national defense.** Private protection is worth **$100** to you. **100 million** households are each willing to contribute $100. Total = **$10 billion** ✓. Now the rational free-rider reasoning: *if I don't give $100 and everybody else does, I'm equally well protected **plus** I keep my $100.* **Punchline: if everyone attempts to take a free ride, the ride will not exist.** Therefore the **free-rider problem prevents the private market from supplying efficient amounts of public goods** → government provides them.
6. **Common resources = goods owned by everyone and therefore owned by no one.** No ownership → **little incentive to conserve** or use efficiently.
7. **Tragedy of the commons** = private incentives failing to provide adequate maintenance of public resources.
8. **The three cases the source works.** **Fish:** rival (a fish taken isn't available to others) + non-excludable (anyone with a boat and a rod can catch one). **"Freeway" is a misnomer** — no property rights, so you can't exclude others, so drivers compete for limited space → **congestion as a negative externality** (🔗 back to Lesson 6-01's car table). **Internet:** simultaneous access → overcrowding → the site slows down.
9. **Solutions to the common property rights problem:** **assigning property rights**, and **charging for use (tolls).** Note the shape of the fix — it converts a non-excludable good into an excludable one, which moves it across the grid.

---

### Lesson 6-05 · `asymmetric-information`

**Title:** When one side knows more
**Objective:** Explain adverse selection using the lemons problem, and identify what the course left undefined.
**Skills:** `fail.asymmetric-info`
**Prerequisites:** `externalities`

**Items:** Article `F5` → exercise `fail.asymmetric-info` (MCQ + dropdown, 4-in-a-row) → **Unit 6 synthesis card** ("four failures, four remedies").

**Article F5 outline**
1. **Asymmetric information** — one party to a transaction knows more than the other.
2. **The lemons problem.** **George Akerlof** won the **Nobel Prize** for his analysis of this in the **used car market.**
3. **Adverse selection** — the market problem Akerlof analyzed, arising from asymmetric information: the informed party's private knowledge skews **who participates** in the market and **on what terms.**
4. **📌 Correction Card — Module 11.** **"Moral hazard"** appears **only in a figure caption** in the reading, with **no body-text definition anywhere.** Treat it as **possibly testable but undefined by this source.** Do not invent a definition and attribute it to the course; the honest state of the material is that the term was used and never explained.
5. **🔗 A cross-reference the course sets up and never collects.** Perfect competition requires **perfect information** (Lesson 5-01), and Graddy's Fulton Fish Market finding was that **buyers didn't know sellers were charging different prices** (Lesson 5-07). That is asymmetric information, named three modules early.
6. **Closing synthesis — the four failures and their remedies, one table.** Externality (negative) → tax / regulation / tolls · Externality (positive) → subsidy · Technology spillover → patents · Public good → government provision · Common resource → property rights / tolls · Asymmetric information → *(the course provides no remedy; say so rather than inventing one)*.

---

### Unit 6 test blueprint

**Format:** 16 items · pass bar **80%**.

| Source lesson | Items | Required answer types |
|---|---|---|
| 6-01 externalities | 4 | ≥1 multi-select, ≥1 dropdown |
| 6-02 the graph | 3 | ≥2 click-on-graph, ≥1 numeric (DWL) |
| 6-03 remedies | 3 | ≥1 drag-to-category |
| 6-04 public goods & commons | 4 | ≥1 drag-to-grid, ≥1 numeric ($10 billion) |
| 6-05 asymmetric information | 2 | — |

**Mandatory trap items:**
- One item offering **subsidy** as the remedy for a **technology spillover** (correct: patents).
- One item requiring the student to place a **common resource** correctly (rival, non-excludable) with "public good" as the distractor.
- One item asking for the direction of the market error — **overproduction** for a negative externality, **underproduction** for a positive one — where the two are swapped in the distractors.
- One item about **moral hazard** whose correct answer is *the reading never defines it* (CC-10).

---

## 8. Skill register and legacy migration

**76 skills.** Tier key: **1** = recall · **2** = apply · **3** = transfer.

### 8.1 Full skill register

| # | Skill id | Title | "I can…" (student voice) | Lesson | Prereq skills | Tier |
|---|---|---|---|---|---|---|
| 1 | `demand.law-and-language` | Demand vs. quantity demanded | I can tell whether a sentence is about demand or quantity demanded, and say why the curve slopes down. | 1-01 | — | 1 |
| 2 | `demand.two-effects` | Substitution and income effects | I can explain the two reasons the curve slopes down, and I never confuse the income *effect* with the income *determinant*. | 1-01 | 1 | 2 |
| 3 | `demand.shift-vs-movement` | Shift vs. movement | I can ask "whose price changed?" and get shift-vs-movement right every time. | 1-02 | 1 | 2 |
| 4 | `demand.determinants` | The demand determinants | I can name the determinants in the instructor's list and match any scenario to one. | 1-02 | 3 | 2 |
| 5 | `demand.normal-inferior` | Normal and inferior goods | I can predict which way demand moves when income changes, for either kind of good. | 1-02 | 4 | 2 |
| 6 | `demand.substitutes-complements` | Substitutes and complements | I can tell a substitute from a complement and predict the shift direction from the other good's price. | 1-02 | 4 | 2 |
| 7 | `graph.direction-rule` | Reading shift direction | I judge increase and decrease on the quantity axis, and I can read a shift both horizontally and vertically. | 1-03 | 3 | 2 |
| 8 | `graph.mcglasson-format` | Graded graphing conventions | I can label a graph so it earns full marks: both axes, every curve named, flowchart attached. | 1-03 | — | 1 |
| 9 | `demand.two-market` | Two-market tracing | I can show a price change as a movement in one market and a shift in the connected market. | 1-04 | 3, 6, 7 | 3 |
| 10 | `supply.law-and-chain` | Law of supply and the profit chain | I can state the law causally and write out the chain from price change to supply change. | 1-05 | 1 | 2 |
| 11 | `supply.determinants` | The six supply determinants | I can name McGlasson's six in her order and run any one through the chain. | 1-06 | 10 | 2 |
| 12 | `supply.tax-subsidy-parallel` | Taxes and subsidies | I can show why a tax and a subsidy are mirror images and why both shifts are parallel. | 1-06 | 11 | 2 |
| 13 | `eq.definition` | What equilibrium is | I can define equilibrium as QD = QS and never say "demand equals supply." | 1-07 | 1, 10 | 1 |
| 14 | `eq.shortage-surplus` | Shortage and surplus | I can spot disequilibrium, size the gap, and say which way price will move. | 1-08 | 13 | 2 |
| 15 | `eq.adjustment-is-movement` | Why adjustment isn't a shift | I know that a market correcting itself is a movement along both curves, because no determinant changed. | 1-08 | 14, 3 | 3 |
| 16 | `eq.four-step-analysis` | The four-step process | I can run the four steps on any one-curve shift and state the conclusion in a sentence. | 1-09 | 14, 11, 8 | 2 |
| 17 | `eq.simultaneous-shifts` | When both curves move | I can say which of price and quantity is definite and which is ambiguous, for any pair of shifts. | 1-10 | 16 | 3 |
| 18 | `elas.meaning-and-classes` | Elastic, inelastic, unit elastic | I can classify demand from a comparison of percentage changes. | 2-01 | 1 | 1 |
| 19 | `elas.formula` | Calculating Ed | I can compute Ed, classify on the absolute value, and use the midpoint formula when the base matters. | 2-02 | 18 | 2 |
| 20 | `elas.extremes` | Perfectly elastic and inelastic | I can draw and name the two extreme cases and say where each shows up in the real course. | 2-03 | 18 | 2 |
| 21 | `elas.along-linear-curve` | Elasticity along one line | I know elasticity is not slope, and I can say where on a straight demand curve it is elastic. | 2-03 | 19, 20 | 3 |
| 22 | `elas.determinants` | What makes demand elastic | I can apply the four determinants and reject complements and regulation as distractors. | 2-04 | 18 | 2 |
| 23 | `elas.total-revenue-test` | Elasticity and total revenue | I can say whether to raise or cut price for more revenue, and work the inference backwards. | 2-05 | 19, 22 | 3 |
| 24 | `elas.income-and-cross` | Income and cross elasticity | I can read the sign of an income or cross elasticity and name the kind of good. | 2-06 | 19, 6, 5 | 2 |
| 25 | `surplus.reverse-read-demand` | Reading the curve backwards | I can read a demand curve as "the most a buyer will pay for this quantity." | 3-01 | 7, 13 | 2 |
| 26 | `surplus.compute-cs-ps` | Computing CS and PS | I can compute consumer and producer surplus at equilibrium from the intercepts. | 3-01 | 25 | 2 |
| 27 | `surplus.area-shapes` | Triangle, rectangle, trapezoid | I check what shape the surplus region actually is before I pick an area formula. | 3-02 | 26 | 3 |
| 28 | `surplus.total-and-allocative-efficiency` | Total surplus and efficiency | I can explain why total surplus is maximized at the free-market equilibrium. | 3-02 | 26 | 2 |
| 29 | `controls.ceilings-and-floors` | Ceilings and floors | I can tell whether a control binds and what shortage or surplus it creates. | 3-03 | 14, 26 | 2 |
| 30 | `dwl.destroyed-not-transferred` | Destroyed, not transferred | I can explain why higher consumer surplus does not mean a more efficient market. | 3-04 | 29, 28 | 2 |
| 31 | `dwl.compute` | Computing deadweight loss | I can compute DWL by subtraction and by the missing-units triangle, and get the same number. | 3-04 | 30, 27 | 3 |
| 32 | `cost.short-run-and-fixed-variable` | Fixed, variable, and the short run | I can classify any cost as fixed or variable and say why the short run is what makes it fixed. | 4-01 | 10 | 2 |
| 33 | `prod.mp-and-diminishing-returns` | Marginal product | I can compute marginal product and state the law of diminishing returns with both qualifiers. | 4-02 | 32 | 2 |
| 34 | `prod.mc-mirrors-mp` | Why MC is U-shaped | I can explain that MC = W/MP, so MC is the marginal-product hump turned upside down. | 4-02 | 33 | 3 |
| 35 | `cost.marginal-cost` | Marginal cost | I can compute MC from a table and I know there is no MC at Q = 0. | 4-03 | 32 | 2 |
| 36 | `cost.averages` | AFC, AVC, ATC | I can compute all three averages and check them against AFC + AVC = ATC. | 4-03 | 32 | 2 |
| 37 | `cost.table-fill` | Completing a cost table | I can fill every column of a cost table from partial information. | 4-03 | 35, 36 | 2 |
| 38 | `cost.curve-shapes` | The shapes of the curves | I can draw all four per-unit curves and justify every feature. | 4-04 | 36, 34 | 2 |
| 39 | `cost.pull-effect` | The pull effect | I can use MC vs. an average to say whether that average is rising or falling. | 4-04 | 38 | 3 |
| 40 | `cost.box-method` | Reading totals off a graph | I can recover TC, VC and FC from per-unit curves, and go the other way too. | 4-05 | 38 | 3 |
| 41 | `pc.characteristics` | What perfect competition requires | I can list the characteristics and explain why they force price-taking. | 5-01 | 13, 20 | 1 |
| 42 | `pc.firm-vs-market-demand` | Market demand vs. firm demand | I can draw the downward market curve beside the firm's horizontal one and explain the difference. | 5-02 | 41 | 2 |
| 43 | `pc.revenue-identity` | P = MR = AR | I can derive the price-taker identity and compute TR, AR and MR for a price taker. | 5-02 | 42 | 2 |
| 44 | `firm.golden-rule` | MR = MC | I can find the profit-maximizing quantity in any structure and say why every other quantity is worse. | 5-03 | 43, 35 | 1 |
| 45 | `firm.profit-test-and-rectangle` | Profit, loss, breakeven | I can compare P to ATC at q\* and compute the profit or loss rectangle. | 5-04 | 44, 40 | 2 |
| 46 | `firm.economic-vs-accounting-profit` | Economic profit | I can subtract implicit costs and explain why zero economic profit is not failure. | 5-04 | 45 | 3 |
| 47 | `pc.shutdown-rule` | The shutdown rule | I can apply the P vs. AVC test, including the case where the firm loses money and keeps going. | 5-05 | 45, 36 | 2 |
| 48 | `pc.shutdown-why-avc` | Why AVC and not ATC | I can show that the fixed cost cancels out of the shutdown comparison. | 5-05 | 47 | 3 |
| 49 | `pc.firm-supply-curve` | Where supply comes from | I can explain why the firm's MC curve above minimum AVC is its supply curve. | 5-06 | 48, 44 | 3 |
| 50 | `pc.long-run-entry-exit` | Entry, exit, zero profit | I can trace how profit attracts entry until economic profit reaches zero. | 5-07 | 46 | 2 |
| 51 | `pc.graddy` | Graddy and the real world | I can give two reasons the Fulton Fish Market wasn't perfectly competitive. | 5-07 | 41 | 1 |
| 52 | `mono.definition` | What a monopoly is | I can define pure monopoly, distinguish it from monopoly power, and name both characteristic lists. | 5-08 | 50 | 1 |
| 53 | `mono.price-maker-constraint` | What a price maker can't do | I can explain why a monopolist can't set price and quantity independently, and why it doesn't charge $1,000. | 5-08 | 52 | 3 |
| 54 | `mono.barriers` | Barriers to entry | I can classify a barrier as legal, natural or input control, and say why profit persists. | 5-08 | 52 | 2 |
| 55 | `mono.mr-below-demand` | Why MR sits below price | I can explain MR < P using the output effect and the price effect. | 5-09 | 53, 43 | 2 |
| 56 | `mono.draw-mr` | Drawing the MR curve | I can put MR in the right place: same intercept, half the quantity. | 5-09 | 55 | 3 |
| 57 | `mono.three-step` | The three-step method | I can find Q from MR = MC, P from demand, and cost from ATC, in that order. | 5-10 | 56, 45 | 2 |
| 58 | `firm.graph-reading-traps` | Firm-graph traps | I never read price off ATC, never stop a gridline early, and never carry numbers between diagrams. | 5-10 | 57 | 3 |
| 59 | `mono.price-discrimination` | Price discrimination | I can define it and recognize it in the Fulton Fish Market finding. | 5-11 | 52, 51 | 2 |
| 60 | `mono.dwl-and-efficiency` | The deadweight loss of monopoly | I can show that a monopoly produces too little, and shade the loss. | 5-11 | 57, 31 | 3 |
| 61 | `mono.policy-taxes-and-regulation` | Taxing and regulating a monopoly | I can say why a per-unit tax changes output and a lump-sum tax doesn't. | 5-11 | 60, 48 | 3 |
| 62 | `mono.objections-and-innovation` | Is monopoly bad? | I can give both objections and argue both sides of the innovation debate. | 5-11 | 54 | 2 |
| 63 | `mc.definition` | Monopolistic competition | I can define it and give real examples of markets that fit. | 5-12 | 52, 41 | 1 |
| 64 | `mc.demand-and-short-run` | The MC firm's demand curve | I can place the firm's demand curve on the contrast chain and graph its short run. | 5-12 | 63, 57 | 2 |
| 65 | `mc.long-run-and-excess-capacity` | Long run and excess capacity | I can show why entry drives profit to zero at a tangency, not at minimum ATC. | 5-12 | 64, 50 | 3 |
| 66 | `structures.compare` | The comparison table | I can reproduce the three-structure table and explain which single difference generates the rest. | 5-13 | 65, 54 | 2 |
| 67 | `structures.efficiency-types` | Allocative vs. productive | I can say which kind of efficiency each structure achieves and which it misses. | 5-13 | 66, 28 | 3 |
| 68 | `fail.externality-basics` | Externalities | I can name the four market failures and split a cost into private, external and social. | 6-01 | 31 | 1 |
| 69 | `fail.negative-externality` | Negative externalities | I can explain why unpriced costs make a market overproduce. | 6-01 | 68 | 2 |
| 70 | `fail.positive-externality` | Positive externalities | I can explain why unpriced benefits make a market underproduce. | 6-01 | 68 | 2 |
| 71 | `fail.externality-graph` | The externality diagram | I can draw social cost above private supply and shade the deadweight loss. | 6-02 | 69, 31 | 3 |
| 72 | `fail.remedies` | Taxes, subsidies and patents | I can match the right remedy to the failure, including the technology-spillover exception. | 6-03 | 71, 70, 12 | 2 |
| 73 | `fail.rival-excludable` | Rival and excludable | I can place any good on the rival × excludable grid. | 6-04 | 68 | 2 |
| 74 | `fail.public-goods-free-rider` | Public goods and free riders | I can explain why the private market undersupplies national defense. | 6-04 | 73 | 2 |
| 75 | `fail.common-resources` | Common resources | I can explain the tragedy of the commons and name the two fixes. | 6-04 | 73 | 2 |
| 76 | `fail.asymmetric-info` | Asymmetric information | I can explain adverse selection through the lemons problem. | 6-05 | 68 | 2 |

**Tier distribution:** T1 = 13 · T2 = 41 · T3 = 22. The T3 share (29%) is deliberate — the legacy bank is almost entirely recognition, and transfer skills are where the rebuild adds value.

### 8.2 Legacy topic → skill migration map

All **63** legacy topic ids, all **392** items, accounted for. Where a legacy topic splits across skills, the counts are the recommended split and must be confirmed item-by-item during migration (a per-item retag pass is required regardless — these counts are the target distribution, not an automated rule).

| Legacy topic | Qs | → New skill(s) | Split |
|---|---|---|---|
| `m2.dq` | 3 | `demand.law-and-language` | 3 |
| `m2.eff` | 5 | `demand.two-effects` | 5 |
| `m2.det` | 13 | `demand.determinants` / `demand.normal-inferior` / `demand.substitutes-complements` | 7 / 3 / 3 |
| `m2.sm` | 4 | `demand.shift-vs-movement` | 4 |
| `m2.two` | 5 | `demand.two-market` | 5 |
| `m2.read` | 4 | `graph.direction-rule` | 4 |
| `m3.sq` | 5 | `supply.law-and-chain` | 5 |
| `m3.chain` | 4 | `supply.law-and-chain` | 4 |
| `m3.det` | 14 | `supply.determinants` / `supply.tax-subsidy-parallel` | 11 / 3 |
| `m3.dir` | 3 | `graph.direction-rule` | 3 |
| `m3.conv` | 4 | `graph.mcglasson-format` | 4 |
| `m4.def` | 6 | `eq.definition` | 6 |
| `m4.dis` | 7 | `eq.shortage-surplus` | 7 |
| `m4.adj` | 7 | `eq.adjustment-is-movement` | 7 |
| `m4.four` | 7 | `eq.four-step-analysis` | 7 |
| `m4.both` | 3 | `eq.simultaneous-shifts` | 3 |
| `m4.read` | 6 | `eq.four-step-analysis` | 6 |
| `m5.cls` | 9 | `elas.meaning-and-classes` | 9 |
| `m5.calc` | 7 | `elas.formula` | 7 |
| `m5.det` | 10 | `elas.determinants` | 10 |
| `m5.rev` | 6 | `elas.total-revenue-test` | 6 |
| `m5.other` | 4 | `elas.income-and-cross` | 4 |
| `m5.read` | 5 | `elas.extremes` | 5 |
| `m6.cs` | 7 | `surplus.compute-cs-ps` / `surplus.reverse-read-demand` | 4 / 3 |
| `m6.ps` | 3 | `surplus.compute-cs-ps` | 3 |
| `m6.soc` | 6 | `surplus.total-and-allocative-efficiency` | 6 |
| `m6.cf` | 7 | `controls.ceilings-and-floors` | 7 |
| `m6.dwl` | 8 | `dwl.destroyed-not-transferred` / `dwl.compute` | 4 / 4 |
| `m6.read` | 13 | `surplus.compute-cs-ps` / `dwl.compute` / `surplus.area-shapes` | 6 / 5 / 2 |
| `m7.fv` | 6 | `cost.short-run-and-fixed-variable` | 6 |
| `m7.run` | 5 | `cost.short-run-and-fixed-variable` | 5 |
| `m7.avg` | 11 | `cost.averages` / `cost.table-fill` | 8 / 3 |
| `m7.mc` | 4 | `cost.marginal-cost` | 4 |
| `m7.shape` | 6 | `cost.curve-shapes` / `cost.pull-effect` | 4 / 2 |
| `m7.box` | 3 | `cost.box-method` | 3 |
| `m7.read` | 8 | `cost.box-method` / `cost.curve-shapes` | 4 / 4 |
| `m8.char` | 9 | `pc.characteristics` | 9 |
| `m8.rev` | 5 | `pc.revenue-identity` / `pc.firm-vs-market-demand` | 3 / 2 |
| `m8.max` | 5 | `firm.golden-rule` | 5 |
| `m8.plb` | 6 | `firm.profit-test-and-rectangle` / `firm.economic-vs-accounting-profit` | 4 / 2 |
| `m8.shut` | 6 | `pc.shutdown-rule` / `pc.shutdown-why-avc` | 4 / 2 |
| `m8.lr` | 5 | `pc.long-run-entry-exit` | 5 |
| `m8.grad` | 4 | `pc.graddy` | 4 |
| `m8.read` | 15 | `firm.profit-test-and-rectangle` / `pc.shutdown-rule` / `firm.graph-reading-traps` / `pc.firm-vs-market-demand` | 6 / 4 / 3 / 2 |
| `m9.def` | 9 | `mono.definition` / `mono.price-maker-constraint` | 6 / 3 |
| `m9.mr` | 6 | `mono.mr-below-demand` | 6 |
| `m9.step` | 6 | `mono.three-step` | 6 |
| `m9.bar` | 10 | `mono.barriers` | 10 |
| `m9.pd` | 5 | `mono.price-discrimination` | 5 |
| `m9.eff` | 3 | `mono.dwl-and-efficiency` | 3 |
| `m9.tax` | 3 | `mono.policy-taxes-and-regulation` | 3 |
| `m9.read` | 8 | `mono.three-step` / `firm.graph-reading-traps` | 5 / 3 |
| `m10.def` | 7 | `mc.definition` | 7 |
| `m10.dem` | 4 | `mc.demand-and-short-run` | 4 |
| `m10.sr` | 4 | `mc.demand-and-short-run` | 4 |
| `m10.lr` | 5 | `mc.long-run-and-excess-capacity` | 5 |
| `m10.cap` | 3 | `mc.long-run-and-excess-capacity` | 3 |
| `m10.cmp` | 7 | `structures.compare` | 7 |
| `m10.read` | 6 | `mc.long-run-and-excess-capacity` / `firm.graph-reading-traps` | 3 / 3 |
| `m11.def` | 7 | `fail.externality-basics` | 7 |
| `m11.neg` | 7 | `fail.negative-externality` | 7 |
| `m11.rem` | 5 | `fail.remedies` | 5 |
| `m11.info` | 4 | `fail.asymmetric-info` | 4 |
| | **392** | | **392** ✓ |

### 8.3 Legacy topics with no home

**None.** All 63 map. Four migrate with caveats that the retag pass must handle:

| Topic | Caveat |
|---|---|
| `m3.chain` (4) and `m3.sq` (5) | Both land on one skill, giving `supply.law-and-chain` 9 items — the largest single-skill pool in Unit 1. Fine, but split the exercise's item selection so a round doesn't serve 5 vocabulary items in a row. |
| `m5.read` (5) | Tagged to `elas.extremes`, but these items are about *comparing* a flat and a steep curve, not about the ∞/0 endpoints. They exercise the skill's §1 and not its §2. `elas.extremes` needs ~4 new items covering the actual extremes. |
| `m7.run` (5) + `m7.fv` (6) | 11 items on one skill; same anti-clustering note. |
| `m8.read` (15) | The largest single legacy topic. Splitting it four ways is a judgement call; each item must be inspected for which curve it actually asks about. |

### 8.4 New skills with no legacy questions

**Twelve skills receive zero legacy items** and must be authored from scratch. Suggested minimum counts support a 5-in-a-row streak goal without repetition inside a round: **12 items each**, except where noted.

| Skill | Unit | Why there are none | New items |
|---|---|---|---|
| `prod.mp-and-diminishing-returns` | 4 | Marginal product is never defined in either source, though the course's own answer key depends on it | 14 |
| `prod.mc-mirrors-mp` | 4 | The MC = W/MP bridge appears nowhere | 12 |
| `elas.along-linear-curve` | 2 | Absent from both; the legacy site actively teaches against it | 12 |
| `pc.firm-supply-curve` | 5 | One trailing clause on the legacy site, never used again | 12 |
| `mono.draw-mr` | 5 | The half-way rule appears nowhere | 12 |
| `mono.objections-and-innovation` | 5 | **Notes-only content.** The two objections, the "most economists" ranking, the railroads case and the Microsoft/IBM/Polaroid/Xerox counter-argument are entirely absent from the legacy site, so the bank never touched them | 12 |
| `structures.efficiency-types` | 5 | "Productive efficiency" appears zero times in either source | 12 |
| `fail.externality-graph` | 6 | No externality SVG in `GRAPHS`; no bank item references the one in the prose | 14 |
| `fail.positive-externality` | 6 | `m11.def`'s 7 items are general or negative-side; positive externalities are untested | 12 |
| `fail.rival-excludable` | 6 | Module 11's public-goods half has zero bank coverage | 12 |
| `fail.public-goods-free-rider` | 6 | ditto | 12 |
| `fail.common-resources` | 6 | ditto | 12 |
| | | | **148** |

**Six partially covered skills need top-ups**, because the legacy items they inherit exercise only part of the skill:

| Skill | Inherits | What the inherited items miss | Top-up |
|---|---|---|---|
| `surplus.area-shapes` | 2 (from `m6.read`) | The trapezoid case — the skill's whole reason for existing — is untested anywhere | +10 |
| `firm.economic-vs-accounting-profit` | 2 (from `m8.plb`) | All definitional; none require computing economic profit from implicit costs | +8 |
| `pc.shutdown-why-avc` | 2 (from `m8.shut`) | None require costing both branches to show FC cancelling | +6 |
| `mono.price-maker-constraint` | 3 (from `m9.def`) | None ask why the monopolist doesn't simply charge more | +6 |
| `cost.pull-effect` | 2 (from `m7.shape`) | All run graph → rule; none run rule → answer | +6 |
| `elas.extremes` | 5 (from `m5.read`) | All compare a flat curve to a steep one; the ∞ and 0 endpoints are untouched | +4 |
| | | | **+40** |

**Total new authoring: 188 items**, taking the bank from **392 to 580**.

| Unit | Inherited | New | New ÷ inherited | Final pool |
|---|---|---|---|---|
| 1 · How markets work | 100 | **0** | 0.00 | 100 |
| 2 · Elasticity | 41 | 16 | 0.39 | 57 |
| 3 · Surplus & intervention | 44 | 10 | 0.23 | 54 |
| 4 · Costs | 43 | 32 | 0.74 | 75 |
| 5 · Market structures | 141 | 68 | 0.48 | 209 |
| 6 · Market failure | 23 | **62** | **2.70** | 85 |
| | **392** | **188** | 0.48 | **580** |

Two numbers matter for scheduling. **Unit 1 needs no new items at all** — its 100 inherited questions already cover all 17 of its skills, so it is pure migration. **Unit 6 needs 2.7 new items for every one it inherits**, by far the worst ratio in the course, because the legacy bank never touched the public-goods half of the module that the notes develop most fully. Unit 5 has the largest absolute new-authoring load (68) but the second-lowest ratio, because its 141 inherited items do most of the work.

### 8.5 New graph assets required

`GRAPHS` currently holds 10 reusable SVGs (`gcost`, `gpcprofit`, `gpcloss`, `gmono`, `gmclr`, `gshift`, `gsurplus`, `gceiling`, `gelastic`, `gmove`). The design requires eleven more:

| Key | Content | Serves |
|---|---|---|
| `gsupplyshift` | Parallel supply shift S₁→S₂ with a tax wedge | `supply.tax-subsidy-parallel`, `graph.direction-rule` (closes the "no `m3.read`" hole) |
| `gtwomarket` | Two-panel: movement left, shift right | `demand.two-market` |
| `gextremes` | Vertical and horizontal demand curves | `elas.extremes` |
| `glinearelas` | One linear demand curve annotated 3.5 / 1.25 / 1.0 / 0.5 | `elas.along-linear-curve` |
| `gtrapezoid` | CS region cut off at Q = 2,000 (the trapezoid) | `surplus.area-shapes` |
| `gmpmc` | Two-panel MP hump above MC U | `prod.mc-mirrors-mp` |
| `gshutdown3` | Three shutdown cases side by side | `pc.shutdown-rule` |
| `gfirmsupply` | MC with the portion above min AVC highlighted | `pc.firm-supply-curve` |
| `gmrhalf` | Demand with MR constructed by the half-way rule | `mono.draw-mr` |
| `gmonodwl` | Monopoly diagram with the DWL triangle shaded | `mono.dwl-and-efficiency` |
| `gexternality` | Private S, social cost above it, DWL triangle | `fail.externality-graph` (closes the Module 11 hole) |

---

## 9. Correction cards

Ten cards, each rendered inline at the point of the error and collected on a `/errata` reference page. Every card has the same three fields, and each is drilled by at least one `spot-the-error` exercise item.

| ID | Module / Lesson | What the source said | What is true | What to write on an exam |
|---|---|---|---|---|
| **CC-1** | M2 / 1-02 | "non-**income** determinants" | She means non-**price** determinants; the list and logic are correct | *non-price determinants* |
| **CC-2** | M4 / 1-09 | A quantity-supplied figure that doesn't square with the surrounding logic | The narration's arithmetic is wrong at that point | Re-derive the value from the graph, don't quote the narration |
| **CC-3** | M5 / 2-04 | **Diet Frizzy Cola** = inelastic ("many substitutes"); **expensive restaurant meal** = inelastic ("large portion of your food budget") | Both justifications imply **elastic**. Both later confirmed as errors by the quiz content | *Elastic*, both. (Auto repairs on your only car = inelastic **is** correct) |
| **CC-4** | M6 / 3-03 | The shortage is "**$5,000**" | It is **4,000**, and a shortage is a **quantity**, not a dollar amount | *A shortage of 4,000 units* |
| **CC-5** | M7 / 4-03 | ATC = **$8** per haircut at Q = 80 | Its own parameters give **$7**: AVC = 400/80 = $5, AFC = 160/80 = $2. (The other figure, $320/40 = $8 at Q = 40, is correct) | **$7** |
| **CC-6** | M7 / 4-04 | Transcript reads "**ABC**"; "**asmtote**"; MC "from $20 to $14" between units 1 and 2 | **AVC**; **asymptote**; the MC figures don't match the underlying math | Use AVC and asymptote; re-derive the MC values |
| **CC-7** | M7 / 4-04 | Clifford: "MC is U-shaped **because of the law of diminishing marginal returns**" | Diminishing returns explains only the **rising** portion; **specialization** explains the falling portion | Split the two causes. For the **upward** portion specifically: diminishing marginal returns |
| **CC-8** | M9 / 5-08 | "profit maximizer… charging a high price, thereby maximizing its **revenue**" | The firm maximizes **profit = TR − TC**, at MR = MC. Revenue is not profit | *Maximizes profit at MR = MC.* Repeating the source's phrasing would be marked wrong |
| **CC-9** | M10 / 5-12 | Transcript truncated at 5:49: "charging less than monopoly but more…" | The completion is almost certainly "…more than a perfectly competitive market" — **but that phrase is not in the submitted text** | State the conclusion, and know the source doesn't actually contain it |
| **CC-10** | M11 / 6-05 | "**Moral hazard**" appears only in a figure caption | No body-text definition anywhere in the reading | Possibly testable, **undefined by this source** — don't attribute a definition to the course |

Two further source items get **Ambiguity Cards** rather than Correction Cards, because they are unresolved rather than wrong: the Module 8 problem set's **two answers reported wrong but never identified** (shakiest candidates: the graph-read ATC values at q\*, and the MC table question), and the Module 9 **Alcoa date discrepancy** (notes: "early twentieth century"; site: "late 1800s to the early 1940s").

---

## 10. Course challenge

**What it is.** A single 30-item adaptive assessment spanning all six units, unlocked once **four of six units** reach Proficient. It is the "do you still have it?" instrument, and the only place where items from Unit 1 and Unit 6 can appear back to back.

**Selection algorithm**

1. **Stratify by unit** using skill-count weights, then fill each stratum by sampling skills the learner has *not* recently seen.

   | Unit | Skills | Items |
   |---|---|---|
   | 1 · How markets work | 17 | 7 |
   | 2 · Elasticity | 7 | 3 |
   | 3 · Surplus & intervention | 7 | 3 |
   | 4 · Costs | 9 | 4 |
   | 5 · Market structures | 27 | 10 |
   | 6 · Market failure | 9 | 3 |
   | | **76** | **30** |

2. **Tier floor.** At least **8 items must be tier 3**, and at least one tier-3 item per unit for Units 3, 4, 5.
3. **Answer-type floor.** ≥ 8 click-on-graph · ≥ 6 numeric entry · ≥ 3 drag or ordering · ≥ 3 dropdown-in-sentence · no more than 10 plain 4-option MCQ.
4. **Weakness bias.** 40% of slots are drawn from the learner's five lowest-mastery skills (subject to the stratification above); 60% are drawn uniformly from Proficient-or-better skills, to test retention rather than only weakness.
5. **Never two items from the same skill.**
6. **R4 guard.** Two items in the same challenge may not use conflicting parameter sets for the same worked scenario (no FC = $10 item adjacent to an FC = $20 item; no Diagram A number in a Diagram B stem).

**Mandatory content — the eight items that must appear in some form on every attempt.** These are the course's own load-bearing discriminations:

1. A shift-vs-movement item where the **own price** changed.
2. A **cross-elasticity sign** item.
3. A CS-under-intervention item where the region is a **trapezoid**.
4. A **shutdown** item where the correct answer is "keep operating at a loss."
5. A **three-step** item where price is read off the **demand curve** and ATC is a distractor.
6. A **monopolistic-competition long-run** item where "minimum ATC" is the distractor.
7. A **remedy-matching** item including the technology-spillover exception.
8. One **`spot-the-error`** item drawn at random from the ten Correction Cards.

**Scoring and outcome.** No pass/fail. The result is a per-unit bar chart plus a ranked "work on these next" list of the five weakest skills, each linking straight to its lesson's exercise. A skill answered correctly in the course challenge that was already Proficient is promoted to **Mastered**. A skill answered incorrectly drops one level, regardless of prior state.

**Cadence.** Available once unlocked; the site nudges a retake after 14 days or after any 3 new skills reach Proficient, whichever is sooner.

---

## 11. Mastery model

### 11.1 Per-skill levels

Four states, stored per skill id. All state persists to `localStorage` under a single versioned key (the legacy engine's fatal flaw was in-memory-only state).

| Level | How it is reached | How it is lost |
|---|---|---|
| **Not started** | — | — |
| **Familiar** | 2 correct answers in the skill's exercise | — |
| **Proficient** | Complete the skill's exercise at its **streak goal** (see below) in one sitting | 2 consecutive misses in any context → back to Familiar |
| **Mastered** | Proficient, **plus** a correct answer on that skill in a *later* unit test or course challenge (i.e. a spaced, out-of-context success) | 1 miss in a mastery context → back to Proficient |

**Streak goals by tier.** Tier 1 → **4 in a row**. Tier 2 → **5 in a row**. Tier 3 → **5 in a row, of which at least 2 must be non-MCQ** (numeric, graph, drag or dropdown). A miss resets the streak but not the level.

**Decay.** A skill at Proficient or Mastered that has not been exercised in **21 days** is displayed with a faded ring and is preferentially selected by the course challenge and by any "warm up" round. Level is *not* automatically reduced by time — only by wrong answers. Time-based demotion punishes people for living their lives; it should surface the skill, not downgrade it.

### 11.2 Per-lesson completion

A lesson is **complete** when every article section has been scrolled past (or explicitly marked read) and every skill in it is at **Proficient** or higher. Worked examples and interactives are not gated and do not count toward completion — they are there to be used, not to be farmed.

### 11.3 Per-unit mastery

Three tiers, shown on the unit card as a filled ring.

| Unit state | Requirement |
|---|---|
| **In progress** | ≥ 1 skill at Familiar |
| **Proficient** | **Every** skill in the unit at Proficient or higher |
| **Mastered** | Unit Proficient **and** unit test passed at its stated bar (80% for Units 1, 2, 6; **85%** for Units 3, 4, 5) **and** ≥ 60% of the unit's skills at Mastered |

The unit test is deliberately gated behind unit-Proficient. A student who can take the test before doing the exercises will take the test first, discover they can guess 60% of a 4-option MCQ set, and learn nothing.

**Unit-mastery targets, for reference:**

| Unit | Skills | ≥60% mastered means | Test bar |
|---|---|---|---|
| 1 · How markets work | 17 | 11 skills at Mastered | 80% of 22 |
| 2 · Elasticity | 7 | 5 | 80% of 16 |
| 3 · Surplus & intervention | 7 | 5 | 85% of 16 |
| 4 · Costs | 9 | 6 | 85% of 18 |
| 5 · Market structures | 27 | 17 | 85% of 30 |
| 6 · Market failure | 9 | 6 | 80% of 16 |

### 11.4 Course completion

**Course mastered** = all six units at Mastered **and** a course challenge attempt scoring ≥ 80% with no unit stratum below 60%. This is the only achievement in the system that requires evidence from every unit at once, and it should be the only one that gets a full-screen moment.

### 11.5 What replaces the legacy adaptive engine

The legacy engine ran rounds of 10, flagged topics under 60% accuracy with ≥ 2 attempts, and offered focused rounds — all in memory, all lost on reload. That behaviour is preserved and upgraded rather than discarded:

- **Rounds of 10** survive as the **Mixed review** mode, drawing across all Proficient-or-better skills in units the learner has started.
- **The <60% flag** survives as the **weakness bias** in §10 step 4 and as the "work on these next" list.
- **Focused rounds** survive as the per-skill exercises, which are what the flag now links to.
- **Everything persists.** Per-skill level, streak state, per-item last-seen timestamps, unit test scores and course challenge history.

---

## 12. Build order

A suggested sequence, so the site is useful at every stage rather than only at the end.

| Phase | Ships | Why first |
|---|---|---|
| **P1** | Skill/lesson/unit data model + `localStorage` persistence + the migration retag of all 392 items | Nothing else can be evaluated until state persists and items carry the new skill ids |
| **P2** | Units 1 and 5 complete (articles, exercises, unit tests) | 241 of 392 legacy questions (61%) live in these two units; they prove the model with the least new authoring |
| **P3** | Units 2, 3, 4 | Mostly migration plus the new numeric skills; the hats spine makes 2 and 3 cheap once 3 is built |
| **P4** | Unit 6 | Needs the most new authoring (**62 new items**, vs. 23 inherited) and the new `gexternality` SVG |
| **P5** | Course challenge, errata page, progress dashboard | All require the full skill graph to exist |
| **P6** | The 11 new graph assets and the interactive widgets | Highest cost per unit of learning; the site is already complete and useful without them |
