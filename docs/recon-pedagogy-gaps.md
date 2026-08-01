# Pedagogy Gap Analysis
### What a learner needs that neither the notes nor the legacy site provides

**Scope of review.** All 10 module files, `open-items.md`, all 6 files in `reference/`, and
`assignments/completed-assignments-log.md` at `/Users/Suro/Downloads/econ-notes/`; plus the full prose of
`/Users/Suro/Economics/site/legacy-reference.html` (2542 lines), its 63-entry `TOPICS` map and its
392-question `BANK`.

**Verdict in one line.** Both sources are excellent *review* instruments and neither is a *teaching*
instrument. They record conclusions with high fidelity — including the course's own errors, which is rare
and valuable — but they systematically omit the derivations that make those conclusions transferable. A
student who studies only these will recognize every question phrased the way the course phrased it and fail
most questions phrased any other way.

**A note on the two sources' relative depth.** The legacy site is materially *ahead* of the notes in several
places (it has the `Ed = %ΔQD ÷ %ΔP` formula, the total-revenue test, the cigarettes worked example, the
output-effect/price-effect decomposition of MR, the pull-effect analogy, price discrimination, taxing a
monopoly, allocative efficiency, the firm's supply curve, the barbershop numbers, the four market
structures). It is materially *behind* the notes in exactly one place: **Module 11's public goods, free
rider, common resources and tragedy-of-the-commons material is fully developed in the notes and is marked
"not yet developed" on the site.** Any rebuild must union the two, not replace one with the other. Where
this document says "neither source," it means neither.

---

## Contents

1. [The diagnosis: eleven ways this is review, not learning](#1-the-diagnosis)
2. [Part 1 — Concepts stated but never built (12 intuition gaps)](#2-part-1--concepts-stated-but-never-built)
3. [Part 2 — Standard content missing or gestured at (19 items, judged)](#3-part-2--standard-content-audit)
4. [Part 3 — The 15 highest-value misconception traps](#4-part-3--the-15-highest-value-misconception-traps)
5. [Part 4 — Recommended learning sequence and where prerequisites bind](#5-part-4--recommended-learning-sequence)
6. [Part 5 — Build implications: new skill IDs the rebuild needs](#6-part-5--build-implications)

---

## 1. The diagnosis

The failure mode is consistent enough to name. Across all ten modules, the sources give you:

- **the rule** ("right = increase," "MR = MC," "P ≥ AVC → keep operating," "DWL = $8,000")
- **a worked instance of the rule** (the hats market, the FC = $10 table, the $5 / q\* = 50 cases)

and omit:

- **why the rule is true** (so it cannot be reconstructed under pressure or adapted to a new setup)
- **the boundary of the rule** (so it gets applied where it doesn't hold)
- **the second instance** (so it is memorized as a fact about hats rather than as a fact about markets)

The 392-question bank is honest about this. It is a *recognition* bank: 4-option MCQs whose distractors are
mostly the same rule stated wrongly. Almost none of it requires the student to generate a number that
isn't already on the page, to explain a mechanism in their own words, or to apply a Module-6 idea inside a
Module-9 diagram. `m6.dwl` has 8 questions and none of them require computing a DWL triangle from
intercepts. `m9.eff` has 3 questions for a topic ("Efficiency and regulation") that is the entire payoff of
the second half of the course.

The clearest single symptom: the site's own quiz asks *"Which explains the FALLING portion of the marginal
cost curve?"* with the correct answer *"Specialization, which raises marginal product."* **Marginal product
is never defined anywhere in either source.** The course is testing a discrimination that rests on a concept
it never taught.

---

## 2. Part 1 — Concepts stated but never built

Twelve places where a learner nods along and then fails a transfer question. Each entry gives the exact
missing explanation, written the way it should appear in the rebuild.

---

### 1.1 "Right = increase" — stated as a convention, never as a consequence

**What the sources say.** Notes (M2, M3, `graphing-conventions.md`): *"Right = increase. Left = decrease.
Judge the direction by position on the horizontal (quantity) axis, not by the price level."*

**Why nodding fails.** This reads like an arbitrary grading rule. It is not; it is forced by the definition
of demand. A student who has memorized it as a rule cannot answer: *"A subsidy is granted to solar panel
makers. Does the supply curve move up or down?"* — because the answer is **down and right**, and "increase =
up" (which works for demand) gives the wrong answer for supply. The notes flag the rule precisely *because*
it trips people, but never say what makes it true.

**The missing explanation.** Every shift can be read two ways, and both readings describe the same shift:

- **Horizontally (at a fixed price):** *how much more do they want / offer at this same price?* An increase
  in demand means that at P = $10 buyers now want 6,000 hats instead of 4,000. That is further right.
- **Vertically (at a fixed quantity):** *what is the most they'd pay / least they'd accept for this same
  quantity?* An increase in demand also means that at Q = 4,000 buyers are now willing to pay $14 instead of
  $10. That is further up.

Demand is *defined* as quantity as a function of price, so the horizontal read is the one that matches the
definition — hence "right." The reason the vertical read can't be the rule is that it flips sign between
the two curves: an increase in **demand** is right *and up*, while an increase in **supply** is right *and
down*. Only "right" works for both.

**Why this pays off later.** The vertical read is not a curiosity; the course needs it three more times and
introduces it each time as if it were new:

- Module 6 tells you to "read the demand curve in reverse" to get willingness-to-pay. That *is* the vertical
  read.
- Module 6's producer surplus needs the same reverse read of supply (minimum acceptable price).
- Module 11 puts the social cost curve **above** private supply — a purely vertical statement ("this unit
  really costs society $X more than the firm pays"). A student who only has the horizontal read cannot
  interpret that diagram at all.

Teach the two-way read **once, in Module 2**, and Modules 6 and 11 become recall instead of new learning.

---

### 1.2 MR below demand — the arithmetic is given, the *geometry* is not

**What the sources say.** Notes (M9): *"P > MR at every output level — the MR curve lies below the demand
curve."* The site adds the output-effect/price-effect decomposition and the $4 → $3 worked case (output
effect +$3, price effect −$2, MR = $1).

**Why nodding fails.** The decomposition is good and it is not what the exam needs. Modules 9 and 10 both
require the student to **draw** MR. Neither source gives any rule for *where to put it*. The student draws
"some line below D," reads MR = MC off it, and gets a quantity that is wrong by an arbitrary amount.

**The missing explanation.** For any straight-line demand curve **P = a − bQ**, total revenue is
`TR = P·Q = aQ − bQ²`, so **MR = a − 2bQ**. Same vertical intercept, **exactly twice the slope**. Which
gives the drawing rule:

> **The half-way rule.** MR starts at the same point on the price axis as demand and hits the quantity axis
> at **half** the quantity where demand does. At any height, MR sits **half-way across** from the price axis
> to the demand curve.

Using the course's own hats demand curve (P-intercept $18, through P\* = $10 at Q\* = 4,000, so
P = 18 − 0.002Q): demand meets the quantity axis at **Q = 9,000**, therefore **MR = 18 − 0.004Q** meets it
at **Q = 4,500**. Draw MR from ($18, 0) to (0, 4500). Done, no guessing.

**The consequence neither source draws.** MR turns **negative** past Q = 4,500. Below that quantity, cutting
price raises revenue; above it, cutting price *lowers* revenue. Since MC is always positive, MR = MC can
never occur where MR < 0. Therefore:

> **A monopolist never operates on the inelastic half of its demand curve.** If it found itself there it
> could raise price, sell less, take in *more* revenue and spend *less* on production — strictly better on
> both sides.

That is a genuine insight, it is standard intro-micro, it is one sentence, and it welds Module 5 to Module
9. Neither source contains it. See also §3.4 and §3.2.

---

### 1.3 "Zero economic profit is not failure" — a slogan with no number attached

**What the sources say.** Notes (M8): *"Zero economic profit is not failure — it means the firm is earning
exactly what its resources could earn in their next best use."* Repeated in the glossary and in M10.

**Why nodding fails.** The student can recite it and cannot compute it. Transfer question they will miss:

> *An accountant reports the shop earned $80,000 last year. The owner turned down a $95,000 salary to run
> it and has $200,000 of her own money tied up in the business, which could earn 5% elsewhere. What is
> economic profit, and what should she do?*

**The missing explanation.** Run it as arithmetic, not as a definition.

| | |
|---|---|
| Accounting profit (revenue − explicit costs) | **+$80,000** |
| − implicit cost: forgone salary | −$95,000 |
| − implicit cost: forgone return on $200,000 at 5% | −$10,000 |
| **Economic profit** | **−$25,000** |

The shop is **accounting-profitable and economically failing**. She is paying herself $25,000 a year for the
privilege of running it. The resources should move — and in a competitive industry, they will.

Now the long-run result stops being a slogan: **zero economic profit means the owner's $95,000 salary and
her 5% return are being fully paid, with nothing left over.** That is why entry stops there. Nobody is doing
this for free; there is simply no bonus for entering rather than doing the next best thing. Without the
arithmetic, "zero profit but not failure" is a paradox the student memorizes; with it, it's obvious.

---

### 1.4 The pull effect — given as an analogy, never as a usable test

**What the sources say.** The site has the good version: MC below ATC pulls ATC down, MC above pulls it up,
so MC must cross at the minimum, with the instructor's quiz-average analogy. The notes have only the
conclusion.

**Why nodding fails.** It is stated in the direction *graph → rule* (why the curves are drawn that way) and
never in the direction *rule → answer* (use it to determine something you don't know). Transfer question:

> *At Q = 4, ATC = $12 and MC = $9. Is ATC at Q = 5 higher or lower than $12?*

**The missing explanation.** State it as a three-branch test, and note that the third branch is what
*creates* the intersection rather than being a drawing convention:

| If | then the average is | so on the graph |
|---|---|---|
| MC < average | **falling** | MC lies below a downward-sloping average |
| MC > average | **rising** | MC lies above an upward-sloping average |
| MC = average | **flat — at its minimum** | this is the crossing point |

So: MC = $9 < ATC = $12 ⇒ ATC is still falling ⇒ ATC at Q = 5 is **below $12**. And the intersection isn't
drawn at the minimum by convention; it is at the minimum because that is the only place an average can stop
falling and start rising.

**The second missing piece.** MC crosses **AVC first**, at a lower quantity than it crosses ATC. Both
sources draw it correctly and neither says why. Reason: after AVC bottoms out, AFC is *still* falling, and
for a while the falling AFC outweighs the rising AVC, so ATC keeps declining a bit longer. "Which does MC
cross first" is a standard MCQ item and the student currently has only the picture, not the reason.

**Verify it in the course's own data (§3.7 shows this fully):** the reading's barbershop goes from 2 barbers
(Q = 40, AVC = $4) to 5 barbers (Q = 80, AVC = $5). Over that range MC = ΔVC/ΔQ = $240/40 = **$6**. MC ($6)
sits above AVC ($5), and AVC is rising. The pull rule confirmed with the course's own numbers.

---

### 1.5 Where the supply curve comes from — the biggest unclosed loop in the course

**What the sources say.** One trailing clause on the legacy site: *"the firm's short-run supply curve is the
portion of the MC curve above minimum AVC."* Not in the notes at all. Never used again by either.

**Why nodding fails.** The student drew supply curves for eight weeks (Modules 3, 4, 6) on the strength of
"higher price → more profit → more incentive → more output." That is a *motivation*, not a derivation, and
it leaves the upward slope unexplained: why does the incentive run out? Why doesn't the firm make infinitely
many at a high price? Transfer question they cannot touch:

> *The market price of wheat rises from $4 to $6. Using the firm's cost curves, explain exactly how much
> more this farmer produces and why the amount is finite.*

**The missing explanation.** Two sentences, available the moment Module 7 and Module 8 are both in hand:

> A price taker faces P = MR and produces where MR = MC, so **for any price you hand it, the firm reads the
> quantity straight off its MC curve.** A rule that maps each price to a quantity supplied *is* a supply
> curve — so the firm's MC curve **is** its supply curve.

And the truncation: below minimum AVC the answer flips to Q = 0 (the shutdown rule, §1.6), so the supply
curve is MC **only above min AVC**, then jumps discontinuously to the vertical axis.

**Why this matters more than it looks.** It converts the course's biggest asserted object into a derived
one, and it gives the honest answer to "why does supply slope upward": *because MC slopes upward, because
of diminishing marginal returns* (§3.7). Note that McGlasson's profit-incentive chain is still what she
wants written on the exam — teach both, and label which is which.

**Then market supply, in one more step.** At each price, ask every firm how much it wants to make and add
those quantities: **horizontal summation**. If 100 identical farmers each supply 50 bushels at $6, market
supply at $6 is 5,000 bushels. That is the Module 3 curve, finally built from parts.

---

### 1.6 Why the shutdown rule uses AVC and the profit rule uses ATC

**What the sources say.** Two adjacent tables — `P vs ATC` gives profit/loss/breakeven; `P vs AVC` gives
operate/shut down. The site's three worked cases are correct and are presented as *examples* rather than as
the *reason*.

**Why nodding fails.** The student memorizes two tables and, under time pressure, compares P to the wrong
one. Every year, a large fraction of a class answers "shut down" to the P = $8 / ATC = $10 / AVC = $6 case
because the firm is losing money.

**The missing explanation.** The two rules answer *different questions*, and the fixed cost is the reason:

- *"Am I making money?"* → compare **P to ATC**, because ATC counts everything.
- *"Should I stop?"* → compare **P to AVC**, because the fixed cost gets paid **in both branches** and
  therefore cancels out of the comparison.

Make it algebra, once:

```
Operate:   loss = FC − (P − AVC)·Q
Shut down: loss = FC
Operating is better  ⟺  (P − AVC)·Q > 0  ⟺  P > AVC
```

FC appears in both lines and cancels. That single cancellation is the whole rule.

With the site's own numbers (q\* = 50, P = $8, ATC = $10, AVC = $6, so AFC = $4):

- operate → loss = ($10 − $8) × 50 = **$100**
- shut down → loss = FC = $4 × 50 = **$200**

Each unit sold contributes $8 − $6 = $2 toward the fixed cost; 50 units × $2 = $100 of the $200 fixed cost
recovered.

**The generalization neither source names.** This is the *sunk cost principle*: **a cost that is the same
under every option cannot distinguish between the options.** The course reuses it once more without saying
so — the site's monopoly page notes that a lump-sum tax leaves Q unchanged because it doesn't touch MC. Same
principle, second instance. Name it in Module 7, cash it in twice.

---

### 1.7 "Efficiency" is used for two different things and never disambiguated

**What the sources say.** The site defines allocative efficiency once ("social surplus is maximized at
equilibrium — that statement is the formal definition"). Then Module 9 calls monopoly inefficient because
it restricts output; Module 10 says the monopolistic competitor operates "just shy of peak efficiency" —
which is a *different* efficiency (min ATC). "Productive efficiency" appears **zero times** in either
source. The market-structure table's "Long-run efficiency" row silently mixes both.

**Why nodding fails.** The student has one word for two concepts and will miss:

> *A perfectly competitive firm in long-run equilibrium is: (a) allocatively efficient only (b) productively
> efficient only (c) both (d) neither.*

**The missing explanation.**

| | **Allocative efficiency** | **Productive efficiency** |
|---|---|---|
| Question it answers | Are we making the **right amount**? | Are we making it **as cheaply as possible**? |
| Test | **P = MC** — the value of the last unit to buyers equals what it cost to make | **produce at minimum ATC** |
| Fails when | P > MC ⇒ units worth more than they cost aren't made | operating on either slope of the ATC curve |

Then the table the course needs and does not have:

| Structure (long run) | Allocative (P = MC)? | Productive (min ATC)? |
|---|---|---|
| **Perfect competition** | **Yes** — P = MR = MC | **Yes** — entry drives P to min ATC |
| **Monopolistic competition** | **No** — P > MR = MC | **No** — tangency is left of min ATC (excess capacity) |
| **Monopoly** | **No** — P > MR = MC | **No** — no force pushing it to min ATC |

Now the notes' two separate claims — "PC operates at minimum LRATC" (M10) and "monopoly produces too little
at too high a price" (M9) — are visibly the same table, two different columns. Currently they read as two
unrelated facts.

---

### 1.8 The DWL number is obtained by subtraction, never by *seeing what was lost*

**What the sources say.** Notes and site both: total surplus $32,000 at equilibrium, $24,000 under the $6
ceiling, **DWL = $8,000**. That is bookkeeping. It tells you the size and not the identity of the loss.

**Why nodding fails.** Transfer questions the subtraction can't reach:

> *Which specific hats are the deadweight loss?* · *Compute the DWL directly from the intercepts without
> computing either total surplus.* · *How much of producers' $12,000 loss did consumers actually receive?*

**The missing explanation — walk the missing units.** With D from ($18, 0) through P\* = $10 at Q\* = 4,000
and S from ($2, 0) through the same point (both slopes 0.002, fully consistent with the course's figures):

At the ceiling P = $6: QS = **2,000**, QD = **6,000**. Only 2,000 trade — the short side rules. Now look at
hat number 2,001 through hat number 4,000:

- At Q = 2,000 the demand curve is at **$14** — a buyer values that hat at $14.
- At Q = 2,000 the supply curve is at **$6** — a seller would part with it for $6.
- Every one of those hats is a trade worth **$8 of value** that the ceiling prevents. The gap shrinks
  linearly to $0 at Q = 4,000.

> **DWL = ½ × (4,000 − 2,000) × ($14 − $6) = ½ × 2,000 × 8 = $8,000** ✓

Same answer, completely different route — and now the student knows *what* the $8,000 is: 2,000 hats that
somebody wanted more than they cost to make, never made.

**The transfer-vs-destruction ledger, which neither source assembles:**

| | At equilibrium | Under the $6 ceiling | Change |
|---|---|---|---|
| Consumer surplus | $16,000 | $20,000 | **+$4,000** |
| Producer surplus | $16,000 | $4,000 | **−$12,000** |
| Total | $32,000 | $24,000 | **−$8,000** |

Producers lost $12,000. Consumers gained $4,000. **$4,000 was transferred; $8,000 evaporated.** *That* is
"destroyed, not transferred," in two numbers, and it is the reason the notes' warning about rising consumer
surplus (§4, trap 5) is true.

**The hidden assumption worth one sentence.** CS = $20,000 assumes the 2,000 available hats go to the
buyers who value them most. If a shortage is rationed by queue or luck, some hats go to $7 buyers while $17
buyers go home — CS is lower still and the true DWL is larger. This is a real and standard point about
price ceilings and it costs one line.

---

### 1.9 Consumer surplus is taught as a triangle and then computed as a trapezoid

**What the sources say.** `formula-sheet.md`: *"CS = ½ × base × height."* Full stop. Then M6 reports CS
under the ceiling as **$20,000** with no shown work.

**Why nodding fails.** This is the most concrete unflagged trap in the whole course. A student holding only
"CS = ½ × base × height" will compute the ceiling case as ½ × 2,000 × ($18 − $6) = $12,000 and be wrong by
$8,000 — an error that then propagates into total surplus and into DWL.

**The missing explanation.** The triangle formula is a *special case*, valid only when the traded quantity
is the equilibrium quantity, because only then does the surplus region close to a point at the price line.
When trading stops early (a ceiling, a quota, a monopolist restricting output), the region is cut off
vertically and becomes a **trapezoid**.

Two correct routes to $20,000:

```
Trapezoid:  width × (tall side + short side) / 2
            = 2,000 × [($18 − $6) + ($14 − $6)] / 2 = 2,000 × (12 + 8)/2 = $20,000

Decompose:  rectangle  2,000 × ($14 − $6) = $16,000
          + triangle  ½ × 2,000 × ($18 − $14) = $4,000
                                              = $20,000
```

Teach the general habit instead of the formula: **decide what shape the region actually is, then use that
shape's area formula.** Rectangle, triangle, trapezoid — three shapes carry the entire back half of the
course (surplus, DWL, profit rectangles, tax revenue, the fixed-cost box).

---

### 1.10 Simultaneous shifts: one case of four is given, as a fact rather than a method

**What the sources say.** Notes (M4): *"When D and S both shift in the same direction: quantity change is
definite, price change is ambiguous."* The site adds that the specific screencast on simultaneous shifts was
never received.

**Why nodding fails.** Three of the four cases are missing, including the opposite-direction cases, which
are the ones exam writers prefer because they invert the pattern. A student who has memorized "quantity
definite, price ambiguous" will apply it to *"a drought hits coffee while a study reports health
benefits"* and get it backwards.

**The missing explanation — derive it, don't tabulate it.** Two facts the student already has from Module 4:

- An **increase in demand** raises P **and** raises Q.
- An **increase in supply** lowers P **but** raises Q.

So for any pair of shifts, check each variable separately: **the variable both shifts push the same way is
determined; the variable they push against each other on is ambiguous, and depends on which shift is
bigger.**

| | Price | Quantity |
|---|---|---|
| D↑ S↑ | pushed up / down → **ambiguous** | both up → **rises** |
| D↓ S↓ | ambiguous | both down → **falls** |
| D↑ S↓ | both up → **rises** | pushed up / down → **ambiguous** |
| D↓ S↑ | both down → **falls** | ambiguous |

The pattern worth saying out loud: **same-direction shifts pin down quantity; opposite-direction shifts pin
down price.** Once the student can derive the table they never need to memorize it, and the e-bike
assignment becomes one instance of a method rather than the only case they know.

---

### 1.11 "Price maker" is stated; the constraint on a price maker is not

**What the sources say.** The site does say a monopolist "cannot set price and quantity independently" —
good, and the best line in the module. Neither source cashes it out.

**Why nodding fails.** "Price maker" reads as *unlimited pricing power*. The student cannot answer the most
natural question a human being has about monopoly:

> *If the monopolist sets the price, why doesn't it just charge $1,000?*

Nor the exam version: *"A monopolist's ATC at its profit-maximizing output is $22 and the demand curve there
is at $18. What should it do?"* — where the student's instinct is "raise price until it's profitable," which
is exactly wrong.

**The missing explanation.** It may charge $1,000. Nobody stops it. The demand curve is what stops it: at
$1,000, quantity demanded may be zero, and TR = $1,000 × 0 = $0. The monopolist chooses a **point on the
demand curve**, and the curve supplies the other coordinate. Monopoly power is power over which point, not
power over buyers.

Two consequences neither source states:

1. **A monopoly can lose money.** If demand sits below ATC everywhere, the best available point is still a
   loss, and the firm follows *the same shutdown rule as any other firm* (P vs AVC). The notes assert
   "P < ATC → economic loss" for monopoly but every example given is profitable, so the assertion never
   becomes real.
2. **A monopolist has no supply curve.** "Supply curve" means *quantity as a function of a price handed to
   you from outside* — and nobody hands a monopolist a price. This is a standard exam item, and a student
   who has been drawing S curves for eight weeks will happily draw one on a monopoly diagram. See §3.19.

---

### 1.12 The three elasticities are listed side by side; their structural relationship is never drawn

**What the sources say.** Notes and site both give price, income and cross elasticity as three items in a
list, with examples (gas, pizza and wine, hot dogs and ketchup).

**Why nodding fails — two distinct failures.**

*(a) The student never sees that this list is Module 2's list.* Transfer question: *"Which elasticity
corresponds to a movement along the demand curve, and which correspond to shifts?"* Nobody can answer it,
because nobody connected them.

**Missing explanation.** Each elasticity measures responsiveness to one of the variables from Module 2, and
they sort exactly along the shift/movement line the whole course is built on:

| Elasticity | Responds to | In Module 2 terms |
|---|---|---|
| **Price elasticity of demand** | the good's **own** price | **movement along** the curve |
| **Cross elasticity** | another good's price (substitute/complement) | a **shift** of the curve |
| **Income elasticity** | consumer income (normal/inferior) | a **shift** of the curve |

The elasticity module is *quantifying the determinants you already learned*. That reframing costs one table
and makes Module 5 feel like a continuation instead of a detour.

*(b) The sign convention is taught for the wrong one.* The site correctly says Ed is negative and that "only
the absolute value matters for classifying." Then it presents income and cross elasticity purely verbally.
The student generalizes "take the absolute value" and **destroys every cross-elasticity question**, because:

> For price elasticity the sign is throwaway (it's always negative). For **cross and income elasticity the
> sign IS the answer.**
>
> - Cross elasticity **positive** → **substitutes** (pizza and spaghetti: spaghetti's price up, pizza demand up)
> - Cross elasticity **negative** → **complements** (hot dogs and ketchup: hot dogs' price up, ketchup demand down)
> - Income elasticity **positive** → **normal** good · **negative** → **inferior** good
> - Income elasticity **greater than 1** → **luxury / superior** good (the "superior" the notes mention but never define)

The notes list "superior / normal / inferior" as the income-elasticity classification and never say what
distinguishes superior from normal. It is `> 1` versus `between 0 and 1`.

---

## 3. Part 2 — Standard content audit

Every candidate from the brief, plus additions, judged on merit. **In-scope** means: the notes or site
already depend on it, already test it, or already assert something that cannot be understood without it.

**Legend.** ⬛ Core — the course is broken without it. ◧ Important — likely tested, cheap to add.
◇ Extension — badge it as beyond the submitted material. ✕ Omit.

| # | Topic | Verdict | Centrality |
|---|---|---|---|
| 3.1 | Midpoint / arc elasticity | In-scope | ◧ |
| 3.2 | Total-revenue test | In-scope (site has half) | ⬛ |
| 3.3 | Perfectly elastic / inelastic extremes | In-scope | ⬛ |
| 3.4 | Elasticity along a linear demand curve | In-scope | ⬛ |
| 3.5 | Tax incidence and relative elasticity | Extension, strongly recommended | ◧ |
| 3.6 | Deadweight loss of a tax | In-scope (generalization step) | ◧ |
| 3.7 | Marginal product & diminishing returns → MC | In-scope | ⬛ |
| 3.8 | Product curves ↔ cost curves | In-scope (same item as 3.7) | ⬛ |
| 3.9 | Long-run ATC and economies of scale | In-scope | ⬛ |
| 3.10 | Firm supply = MC above min AVC; market supply | In-scope | ⬛ |
| 3.11 | Allocative vs productive efficiency | In-scope | ⬛ |
| 3.12 | Monopoly deadweight loss | In-scope | ⬛ |
| 3.13 | Price discrimination (beyond the definition) | In-scope | ◧ |
| 3.14 | Natural monopoly regulation | In-scope | ⬛ |
| 3.15 | Coase theorem | Omit by name; keep the property-rights idea | ◇ |
| 3.16 | Pigouvian tax mechanics on a graph | In-scope | ⬛ |
| 3.17 | Club goods | Extension — one table cell | ◇ |
| 3.18 | **Oligopoly** *(my addition)* | Extension, recommended | ◧ |
| 3.19 | **Market diagram vs firm diagram** *(my addition)* | In-scope | ⬛ |

---

### 3.1 Midpoint / arc elasticity formula — **in-scope, ◧**

**In-scope because** the site already teaches `Ed = %ΔQD ÷ %ΔP` and works the cigarettes case
(−7% ÷ +10% = −0.7), and `m5.calc` already carries 7 questions. Any calculation from two price-quantity
*points* forces a choice of base, and the choice changes the answer.

**Caveat to state on the page.** The assigned videos used simple percentage change. Teach both, and label
which one the course used, so the student doesn't "correct" a McGlasson-style answer into a mismatch.

**Why it exists — the demo that makes it stick.** Price $10 → $12, quantity 100 → 80.

| Base | %ΔP | %ΔQ | Ed | Verdict |
|---|---|---|---|---|
| Start at $10 (price rising) | +20% | −20% | **−1.00** | unit elastic |
| Start at $12 (price falling) | −16.7% | +25% | **−1.50** | elastic |
| **Midpoint** (avg P = $11, avg Q = 90) | +18.2% | −22.2% | **−1.22** | elastic, either direction |

Same two points, two different answers, and the classification flips. The midpoint formula divides by the
**average** of the two values so the result doesn't depend on which end you started from. That is the entire
motivation, and stated that way it takes thirty seconds.

```
Ed(midpoint) = [ (Q₂−Q₁) / ((Q₁+Q₂)/2) ] ÷ [ (P₂−P₁) / ((P₁+P₂)/2) ]
```

---

### 3.2 The total-revenue test — **in-scope, ⬛**

**Status.** Absent from the notes entirely. Present on the site (electric company vs airlines, the cigarette
tax tension), `m5.rev` has 6 questions. So this is a **notes gap**, and the site's version is incomplete in
two ways.

**Centrality: highest in Module 5.** It is the only reason a business cares about elasticity, and it is the
bridge to Modules 6 and 9.

**What the site has.** Inelastic → raise price to raise TR. Elastic → lower price to raise TR.

**What is missing — three things.**

1. **The unit-elastic case and the maximum.** At |Ed| = 1, a price change leaves TR **unchanged** — and this
   is where TR is at its **maximum**. Using the hats demand curve (P = 18 − 0.002Q):

   | | P | Q | TR |
   |---|---|---|---|
   | in the elastic range | $10 | 4,000 | $40,000 |
   | **unit elastic (midpoint)** | **$9** | **4,500** | **$40,500** ← max |
   | in the inelastic range | $6 | 6,000 | $36,000 |

   Point elasticity confirms: |Ed| = 1.25 at $10, **1.00** at $9, 0.50 at $6. Every number here comes from
   the course's own hats market. Reuse it — a student who already knows this curve learns the new idea free.

2. **The reverse inference**, which is what gets tested. *"A firm raised its price and total revenue fell.
   Demand must be ___."* (Elastic — quantity fell proportionally more.) The forward direction is a
   recommendation; the reverse direction is a deduction, and exams prefer deductions.

3. **The link to MR.** TR peaks exactly where MR = 0, exactly at the midpoint of linear demand. Combine with
   §1.2 and Module 9's "MR below demand" becomes a consequence of Module 5 rather than a new assertion.

---

### 3.3 Perfectly elastic and perfectly inelastic extremes — **in-scope, ⬛, and a genuine hole**

**In-scope because the course structurally depends on it.** `market-structure-comparison.md` says the PC
firm's demand curve is *"Horizontal (perfectly elastic)"*. That **is** Ed = ∞ — the endpoint of the Module 5
scale. Module 5 never defines the endpoint. So the student meets the concept's most important application in
Module 8 with no idea it is the thing they studied in Module 5.

**Evidence of the hole:** in the entire 332KB legacy file, "perfectly inelastic" appears **only as an MCQ
distractor** and is never explained.

**What to add — one diagram, five curves, two readings.**

| Ed | Curve | What buyers do |
|---|---|---|
| **0** — perfectly inelastic | **vertical** | same quantity at *any* price (insulin this week) |
| between 0 and 1 | steep | quantity barely reacts |
| = 1 | — | proportional |
| > 1 | flat | quantity reacts more than proportionally |
| **∞** — perfectly elastic | **horizontal** | everything at the going price, **nothing** a penny above |

Then the payoff sentence, planted in Module 5 and collected in Module 8:

> **The perfectly elastic case is not a curiosity — it is the demand curve facing every firm in perfect
> competition.** One wheat farmer raising price by a cent sells zero, because buyers have thousands of
> identical alternatives. That is what "price taker" means, drawn.

Also required for tax incidence (§3.5) and for the M5 ⇄ M8 callback in §5.

---

### 3.4 Elasticity varying along a linear demand curve — **in-scope, ⬛**

**Absent from both sources** (`grep "along a linear"` → 0), and the site actively **teaches against it**:
its classification card reads *"flat · quantity is very responsive"* / *"steep · quantity barely reacts."*
That is a correct comparison *between two curves at the same point* and a false description of *one line*.

**In-scope because** it is the precondition for §3.2's TR maximum, for §1.2's "monopolists never operate in
the inelastic range," and for not badly misreading the elasticity graph questions (`m5.read`, 5 items).

**The explanation.** Slope is `ΔP/ΔQ` — constant on a line. Elasticity is a ratio of **percentages** — and
percentages depend on the base you start from, which changes as you slide along the line.

- **Upper-left** (high P, low Q): $1 is a small % of a high price; one unit is a large % of a small
  quantity. Big %ΔQ over small %ΔP ⇒ **elastic**.
- **Lower-right** (low P, high Q): the reverse ⇒ **inelastic**.
- **Midpoint**: **unit elastic**, and TR is at its maximum.

On the hats demand curve (P-intercept $18, Q-intercept 9,000): |Ed| = **3.5** at Q = 2,000, **1.25** at
Q = 4,000, **1.00** at Q = 4,500, **0.50** at Q = 6,000. Same straight line, elasticity falling from 3.5 to
0.5. Nothing about the slope changed.

Worth noting for the ceiling problem: the free-market equilibrium ($10, 4,000) is in the **elastic** region
and the $6 ceiling drives the market into the **inelastic** region. A nice cross-module observation
available for free once this lesson exists.

---

### 3.5 Tax incidence and relative elasticity — **extension, ◧, strongly recommended**

**Case for in-scope.** The machinery is already fully assembled and one step is missing:
- Module 3 makes taxes one of McGlasson's six supply determinants and insists the tax shift is **parallel**
  — that is precisely the per-unit-tax geometry, so the course has already committed to the diagram.
- Module 6 already does government-intervention welfare analysis (ceilings, floors, DWL).
- The site's monopoly page already distinguishes per-unit from lump-sum tax by their effect on MC.
- The site already raises the cigarette-tax revenue-vs-behavior tension **and then drops it unresolved.**
  Incidence is the resolution.

**Case for caution.** No assigned reading in the notes covers incidence; it appears nowhere in
`source-index.md`. Badge it as an extension.

**The explanation, in one principle.** A tax is split between buyers and sellers, and the split has nothing
to do with who legally writes the check. **The side of the market that is less able to walk away bears more
of the tax.** Elasticity *is* the ability to walk away.

| | Inelastic demand (cigarettes) | Elastic demand (a specific restaurant) |
|---|---|---|
| $2/unit tax → price to buyers rises by | ~$1.80 | ~$0.40 |
| Quantity falls by | a little | a lot |
| **Bears most of the tax** | **buyers** | **sellers** |
| Government revenue | large | small |
| Deadweight loss | small | large |

And the cigarette tension resolves: **a tax raises the most revenue exactly where it changes behavior
least.** You cannot maximize both goals with one tax. That is a genuinely satisfying closure to an argument
the course starts and abandons.

---

### 3.6 Deadweight loss of a tax — **in-scope, ◧ (this is a generalization step, not new content)**

The course teaches DWL exactly once, through the price ceiling, so the student learns it as *"the ceiling
triangle"* rather than as a concept. But the course then **needs them to recognize DWL in three other
settings**: under monopoly (the site asserts it), under a negative externality (Module 11), and — if §3.5 is
included — under a tax.

**The unifying statement to put on the DWL lesson:**

> **Deadweight loss appears whenever trades that both parties would have wanted don't happen.** The cause
> varies — a ceiling, a tax, a monopolist restricting output, a cost nobody is paying. The triangle is
> always the same: it is bounded by the demand curve and the true cost curve, and it spans from the quantity
> actually traded to the efficient quantity.

For a tax specifically: the tax drives a **wedge** between the price buyers pay and the price sellers keep.
Quantity falls to where that gap equals the tax. **DWL = ½ × tax × ΔQ.** Note the shape is identical to the
ceiling case; only the mechanism differs.

---

### 3.7 & 3.8 Marginal product, diminishing returns, and the product-cost bridge — **in-scope, ⬛, the largest single hole**

**These are one item.** The relationship between the product curves and the cost curves *is* diminishing
marginal returns.

**Overwhelming in-scope evidence:**
- `glossary.md` defines *"Law of diminishing marginal returns — Why MC falls then rises"* — an entry whose
  entire content is a claim the sources never support.
- The site says *"more workers allow specialization, so marginal product rises"* — **invoking marginal
  product without ever defining it.**
- The site's own quiz makes the correct answer *"Specialization, which raises marginal product."*
- The Module 7 graded QR assignment is a table where **each unit of labor costs $75 per day** and the
  student computes VC, TC, MC. The production function is the literal spine of the assignment.
- The site explicitly instructs: *"Splitting the two causes — specialization for the fall, diminishing
  returns for the rise — is the more defensible version, and it's the answer if you're asked to explain the
  upward-sloping portion."* The course is asking for an explanation whose vocabulary it never supplies.

**What to add.**

1. **Total product / marginal product / average product.** `MP = ΔQ/ΔL`, `AP = Q/L`.
2. **The law, stated properly:** as you add units of a **variable** input to a **fixed** input, marginal
   product **eventually** falls. Both qualifiers matter — *"eventually"* (it may rise first, via
   specialization) and *"fixed input"* (which is why this is a **short-run** law, and why it doesn't apply
   in the long run — connecting straight to §3.9).
3. **The bridge equation.** With labor the only variable input at wage W:

   ```
   MC  = W / MP        AVC = W / AP
   ```

   MC is the **mirror image** of MP. When MP rises, MC falls. When MP falls, MC rises. MC is minimized
   exactly where MP is maximized; AVC is minimized exactly where AP is maximized. The U-shape stops being a
   shape to memorize and becomes a consequence.

**Demonstrate it in the course's own barbershop numbers.** From the M7 reading (FC = $160/day, wage =
$80/barber/day) and the two data points the notes preserve — including the one whose ATC the notes correct:

| Barbers (L) | Haircuts (Q) | AP = Q/L | VC = 80L | AVC = VC/Q | W/AP | ATC |
|---|---|---|---|---|---|---|
| 2 | 40 | **20.0** | $160 | **$4** | **$4** ✓ | $320/40 = **$8** *(the reading's correct figure)* |
| 5 | 80 | **16.0** | $400 | **$5** | **$5** ✓ | $560/80 = **$7** *(the reading says $8 — see `source-corrections.md`)* |

Over that range: **MP = 40 haircuts ÷ 3 barbers = 13.3**, so **MC = $80 ÷ 13.3 = $6**, which equals
ΔVC/ΔQ = $240 ÷ 40 = **$6** ✓.

Read what that table shows: **average product fell from 20 to 16** — diminishing returns, visible in the
course's own data — **and that is exactly why AVC rose from $4 to $5**, since AVC = W/AP. And MC ($6) sits
above AVC ($5), which is exactly why AVC is rising (the pull effect, §1.4). Four separate concepts, one
table, entirely from the course's own numbers.

This is the highest-value single addition in this report: it converts Module 7 from a set of division
exercises into a mechanism, and it is the missing "why" behind every cost-curve shape the student is asked
to draw.

---

### 3.9 Long-run ATC and economies of scale — **in-scope, ⬛, load-bearing and undefined**

**In-scope, unambiguously.** LRATC is used as a load-bearing object in **two** modules and defined in
**zero**:
- M9: natural monopoly *"arises when one large firm can supply the whole market at lower cost… caused by
  **economies of scale** — ATC keeps falling as output expands."*
- M10: *"a perfectly competitive firm operates at the lowest per-unit cost on the **LRATC** curve."*
- `market-structure-comparison.md` has an entire row — *"Long-run efficiency: operates at minimum LRATC."*

**What to add.**

- **Short run vs long run, restated:** short run = at least one input fixed (so diminishing returns applies).
  Long run = **all** inputs variable, including plant size. Not a number of months.
- **LRATC is the envelope** of all the short-run ATC curves — one per possible plant size. For any output,
  the firm in the long run picks the plant that makes that output most cheaply, so LRATC traces the lowest
  point available at each quantity.
- **Three regions:**
  - **Economies of scale** — LRATC falling. Causes: specialization of labor and management, bulk purchasing,
    spreading large indivisible capital (one chip fab, one set of pipes, one drug's R&D) over more units.
  - **Constant returns to scale** — LRATC flat. Its left edge is **minimum efficient scale**: the smallest
    output at which a firm is cost-competitive.
  - **Diseconomies of scale** — LRATC rising. Cause: coordination and management costs grow faster than
    output.
- **Critical distinction:** diminishing marginal *returns* is short-run (a fixed input gets crowded);
  diseconomies of *scale* is long-run (the organization gets unwieldy). Students conflate these constantly
  and the words invite it.

**The payoff.** Natural monopoly gets a **test** instead of a vibe about pipes: a natural monopoly exists
when **market demand crosses LRATC while LRATC is still falling** — i.e. minimum efficient scale is large
relative to the whole market, so one firm at full scale beats two firms each at half scale. That is
also the setup §3.14 needs.

---

### 3.10 Firm supply = MC above min AVC; deriving market supply — **in-scope, ⬛**

Fully treated in §1.5. Present on the site as one trailing clause; absent from the notes; never used by
either. It closes the course's largest structural loop (Module 3's asserted supply curve) and it is a
standard exam item in its own right (*"the firm's short-run supply curve is…"*).

---

### 3.11 Allocative vs productive efficiency — **in-scope, ⬛**

Fully treated in §1.7. "Productive efficiency" appears **zero times** in either source while the concept is
used in Module 10 and the phrase "efficiency" does double duty across Modules 6, 9 and 10.

---

### 3.12 Monopoly deadweight loss — **in-scope, ⬛**

**In-scope because the site already asserts the conclusion** — *"a monopoly produces too little output and
charges too high a price, causing deadweight loss"* — with **no diagram and no derivation**, and the notes
don't mention DWL in Module 9 at all (their efficiency objection is purely verbal: "lower output at a higher
price").

**What to add.** Overlay the competitive benchmark on the monopoly diagram:

1. The competitive outcome is where **D crosses MC** — that's Q_competitive, where P = MC (allocative
   efficiency, §1.7).
2. The monopolist stops at **MR = MC**, which is to the **left**, and charges the higher price read off D.
3. The **triangle between D and MC, from Q_monopoly out to Q_competitive**, is the deadweight loss: units
   buyers value above what they cost to make, never made.

**And then the point that makes Module 6 pay off.** On the same diagram:

> The monopolist's **profit rectangle is a transfer** — consumers lose it, the firm gains it, society is
> even. The **triangle is destroyed** — nobody gets it.
>
> This is why the notes' two objections to monopoly are objections about **two different areas of one
> diagram**: the *equity* objection is about the rectangle (who gets the money), the *efficiency* objection
> is about the triangle (money nobody gets). Most economists consider the second more serious, which is
> exactly what the source says — and now the student knows why they're different claims.

The notes list the two objections as unconnected bullets. One diagram unifies them.

---

### 3.13 Price discrimination beyond the definition — **in-scope, ◧**

**Status.** `m9.pd` exists with 5 questions; the site has a short prose section giving the definition and
the excellent cross-reference to Graddy's fish market. The course source lists it as monopoly characteristic
#5 — and the site correctly flags that the *source's own explanation of characteristic 5 is wrong* (it
describes movement along a demand curve, not price discrimination). So the student's assigned material
actively misdefines it.

**What to add — three things, none long.**

1. **The three conditions.** The firm needs (a) market power — a price taker can't do it; (b) a way to
   separate buyers by willingness to pay; (c) the ability to **prevent resale**, or the cheap buyers just
   resell to the expensive ones.
2. **How firms actually separate buyers.** Student and senior discounts (age proxies for budget). Airline
   advance-purchase fares (flexibility proxies for business travel). **Coupons** — a device that makes
   price-sensitive buyers self-identify by spending time clipping. Naming the mechanism turns a definition
   into a lens.
3. **The result that tests real understanding.** Perfect price discrimination — every buyer charged exactly
   their willingness to pay — **eliminates deadweight loss and produces the allocatively efficient
   quantity**, while converting **all** consumer surplus into profit. Maximum efficiency, zero consumer
   surplus. That is the sharpest possible demonstration that **efficient ≠ fair**, a theme the course
   repeatedly brushes (M6's "CS rose but efficiency fell"; M9's equity-vs-efficiency split) and never
   lands.

---

### 3.14 Natural monopoly regulation — **in-scope, ⬛, and the best capstone in the course**

**In-scope because the site already states the conclusion** and omits the complication that makes it
interesting: *"this is why governments regulate monopolies — imposing a price ceiling at the socially
optimal price to force output up to the efficient level."*

**The complication.** For a natural monopoly, **LRATC is still falling** in the relevant range (that is what
makes it natural, §3.9). And whenever an average is falling, the marginal lies **below** it. So **MC is
below ATC everywhere in the relevant range.** Therefore:

| Regulatory rule | Price set at | Result |
|---|---|---|
| **Marginal-cost pricing** (P = MC) | where D crosses MC | **Allocatively efficient** — but P < ATC, so the firm makes a **loss** and exits without a subsidy |
| **Average-cost pricing** (P = ATC) | where D crosses ATC | **Zero economic profit**, firm survives, output well above monopoly output but slightly below efficient. The usual real-world compromise |
| **No regulation** | MR = MC, price off D | Highest price, lowest output, largest DWL |

**Why this is the ideal capstone.** It requires, simultaneously: reading MR/MC/ATC/D (M9), the profit test
(M8), the shutdown logic (M8), allocative efficiency (M6/§1.7), economies of scale (§3.9), and price
ceilings (M6). Nothing else in the course integrates that much.

**And it delivers the single best transfer question available:**

> A price ceiling on a competitive market causes a **shortage** and destroys surplus. A price ceiling on a
> monopoly **raises output** and *recovers* surplus. Same tool, opposite effect. Why?
>
> *Because the Module 6 result assumes a market already at equilibrium, where the ceiling pushes trade below
> the efficient quantity. A monopolist was already producing below the efficient quantity, so a ceiling
> pushes it back toward efficiency rather than away.*

Any student who can answer that has genuinely learned this course. Nobody who studies only these two sources
can.

---

### 3.15 Coase theorem — **omit by name (◇); keep the underlying idea**

**Not in scope.** Zero occurrences in either source. Module 11's remedy list is tax, regulation, tolls,
subsidies, patents, and assigning property rights. Teaching the theorem by name adds a testable-looking term
the exam will not ask for.

**But keep the property-rights insight, because the source already contains it three times and never
unifies it.** The notes say:

- *"**no one owns the air**, so the firm does not pay for using it"* (steel mill)
- common resources are *"owned by everyone and therefore **owned by no one**"* → no incentive to conserve
- *"**'Freeway' is a misnomer** — no property rights, so you can't exclude others"*
- **patents** internalize technology spillovers — i.e. a property right is the remedy
- solutions to the commons problem: *"**assigning property rights**, and charging for use"*

**The one-sentence unification worth adding (unbadged, since it is the source's own idea):**

> Almost every market failure in this module is a **missing property right**. Nobody owns the air, the fish,
> the road, or the idea — so nobody has a reason to protect it or a bill to pay for using it. Which is why so
> many of the remedies (patents, tolls, fishing quotas) work the same way: **create the missing owner.**

That converts five scattered remedies into one idea, at zero risk of teaching off-syllabus content.

---

### 3.16 Pigouvian tax mechanics on a graph — **in-scope, ⬛**

**In-scope.** The notes give the remedy verbally (*"estimate the external cost and tax the firm that
amount"*); the site draws S_private below social cost and labels overproduction. **Neither shows the tax
doing the work.** The notes even flag the cross-reference (🔗 *"Same mechanism as the tax/subsidy
determinants back in Module 3"*) — but only for the determinant, not for the geometry.

**What to add.**

1. Start with S_private (what the firm pays) and S_social (private + external cost). The vertical gap
   between them **is** the external cost per unit — a purely vertical read of the graph, which is exactly
   what §1.1 prepared.
2. The market lands where D crosses S_private → **Q_market**, too high.
3. Society's best is where D crosses S_social → **Q_efficient**.
4. **Set the tax equal to the external cost per unit.** It shifts S_private **up in a parallel shift by
   exactly that amount** — landing it on S_social. This is the same parallel tax shift from Module 3, doing
   real work for the first time.
5. The firm now maximizes profit facing the true cost and voluntarily chooses Q_efficient. The cost has been
   **internalized**.
6. The DWL of the externality is the triangle between D and S_social from Q_efficient to Q_market — units
   whose true cost exceeded their value. The tax erases it.

**And the counterintuitive result that must be stated explicitly:**

> **The efficient quantity of pollution is not zero.** The tax does not ban steel; it makes the mill pay the
> true price of steel and then lets it choose. Some pollution is worth it, because the steel is worth more
> than the harm. That is what the graph says, and it is the point the verbal treatment cannot deliver.

Terminology note: the course calls it a *corrective* or *pollution* tax. Use the course's term; mention
"Pigouvian" once as an alias in case another source uses it.

**Mirror it for the positive-externality case**, which the notes give only as "remedy — subsidy": a subsidy
shifts S_private **down** by the external *benefit*, raising output to Q_efficient. Same geometry, opposite
direction — exactly the "taxes and subsidies are mirror images" claim from Module 3, finally drawn.

---

### 3.17 Club goods — **extension, ◇, one table cell**

The notes are right and should be respected: *"the 2×2 grid has a fourth cell… The source does **not** cover
it. Don't assume it's on the exam."*

**But fill the cell anyway, badged.** A 2×2 with an empty corner is harder to remember than a full one, and
what a test question actually demands is that the student *classify a novel example* — which requires the
structure (rival? excludable?), not the memorized three rows.

| | **Excludable** | **Non-excludable** |
|---|---|---|
| **Rival** | **Private good** — cheeseburger, clothing, cars | **Common resource** — ocean fish, congested freeways |
| **Non-rival** | **Club good** *(not from the course — completes the grid)* — Netflix, a toll bridge, cable TV | **Public good** — national defense |

Badge the one cell. Keep the source's own examples in the other three verbatim.

---

### 3.18 Oligopoly — **extension, ◧, recommended (my addition)**

**Why it belongs.** The site's Module 8 opens by naming **four** market structures — *"Perfect competition,
monopoly, monopolistic competition, oligopoly"* — and then covers three. The One Minute Economics video in
the notes explicitly contrasts monopolies ("one dominant firm") with **oligopolies** ("a handful"). The
market-structure comparison table has three columns for a four-structure taxonomy. A comparison question
(*"which structure has a few interdependent firms?"*) is entirely plausible on a final.

**Keep it minimal.** No game theory, no kinked demand curve, no cartel analysis. One card:

> **Oligopoly** — a few large firms, high barriers to entry, products either identical (steel, oil) or
> differentiated (airlines, cell carriers, soft drinks). The defining feature is **interdependence**: with
> only a few rivals, each firm's best move depends on what the others do, which is why oligopolies are
> unstable and why they are the one structure without a single clean graph.

Then add it as a fourth column of the comparison table, badged "beyond the submitted material." Cheap
insurance against a nasty surprise.

---

### 3.19 Market diagram vs firm diagram — **in-scope, ⬛ (my addition)**

**Why it belongs.** From Module 8 onward the course switches constantly between two diagrams that look
similar and mean completely different things, and neither source ever teaches the distinction as a skill.
The site draws them side by side once for the orange juice example — the right instinct, done once, never
generalized.

| | **Market diagram** | **Firm diagram** |
|---|---|---|
| Curves | **D** and **S** (capitals) | **d = MR = AR**, MC, ATC, AVC |
| Quantity axis | industry output — millions of gallons | one firm's output — dozens of units |
| Price | determined **here** | **taken from here** (in PC) |
| What's being decided | the market price | this firm's quantity |

Three rules to state explicitly, each of which is a common lost point:

1. **Capital D and S for the market; lowercase d and q\* for the firm.** The course's own conventions
   (`graphing-conventions.md` uses q\* for firm-level graphs) already assume this and never say it.
2. **The two graphs share a price axis and nothing else.** The horizontal scales differ by orders of
   magnitude. Drawing them side-by-side at the same height, with the firm's horizontal price line
   at the market's P\*, is the whole picture of price-taking.
3. **There is no supply curve on a firm diagram for a monopolist or a monopolistic competitor** (§1.11) —
   and there is no S curve on *any* firm diagram; what people mistake for one is MC.

---

## 4. Part 3 — The 15 highest-value misconception traps

Ranked by expected points lost in *this* course. Each is: the wrong belief → why it's seductive → the exact
question that exposes it → the one-sentence correction. Traps 4, 6, 7, 8, 11, 12, 13 come from the notes'
own warnings and confirmed source errors; the rest are added from instructional experience but chosen for
this course's specific setup.

---

**T1 — "The monopolist's price comes off the MC or ATC curve at Q\*."**
*Seductive because:* you have already drawn a vertical line at Q\*, and MC and ATC are sitting right there
on it, closer to hand than the demand curve. The notes call this "the standard distractor" and log it as a
recurring problem-set error.
*Exposes it:* On a monopoly diagram, MR = MC at Q = 300, where MC = $12 and ATC = $19. The demand curve at
Q = 300 is at $30. The monopolist charges — (a) $12 (b) $19 (c) $30 (d) $22.
*Correction:* **Only the demand curve tells you what buyers will pay, so price is always read up to D at
Q\*; MC and ATC are cost curves and cannot price anything.**

---

**T2 — "The MC–ATC intersection is the profit-maximizing quantity."**
*Seductive because:* it is the most visually distinctive point on the diagram, and it *is* the right answer
to a different question the course also asks (minimum ATC / efficient scale). The notes flag this for both
M9 and M10.
*Exposes it:* On Diagram A, MR = MC at Q = 300 and MC crosses ATC at Q = 350. Profit-maximizing quantity is
— (a) 300 (b) 350 (c) whichever gives lower ATC (d) both, they coincide.
*Follow-up that catches the same error one level down:* ATC at Q = 300 reads (a) exactly $18 (b) slightly
above $18 — the notes record this exact argument being made and correctly rejected, since $18 is the ATC
**minimum**, which occurs near Q = 350.
*Correction:* **MR = MC answers "how much should I make"; MC = ATC answers "where is my cost per unit
lowest" — different questions, different quantities, and only the first is profit maximization.**

---

**T3 — "The firm is losing money, so it should shut down."**
*Seductive because:* shutting down feels like it stops the bleeding, and "loss" reads as "stop" in ordinary
English.
*Exposes it:* q\* = 50, P = $8, ATC = $10, AVC = $6. The firm should — (a) shut down, it is losing $100
(b) keep operating, since shutting down loses $200 (c) raise price to $10 to break even (d) produce more
until P = ATC.
*(Option (c) is a second trap: a price taker cannot raise price.)*
*Correction:* **Fixed cost is paid whether you operate or not, so compare P to AVC — at $8 > $6 each unit
contributes $2 toward fixed cost and operating loses $100 instead of the full $200.**

---

**T4 — "More substitutes make demand inelastic."**
*Seductive because:* **an official course answer key said so.** The Diet Frizzy Cola item was marked
inelastic and justified by "many substitutes" — and the student's memory now stores those two phrases
adjacent. Confirmed as an error in `source-corrections.md`.
*Exposes it:* Diet Frizzy Cola has many close substitutes. Its demand is — (a) inelastic (b) elastic
(c) unit elastic (d) perfectly inelastic.
*Correction:* **Substitutes are escape routes — the more of them there are, the more quantity runs away when
price rises, so more substitutes always means more elastic (and the course's key was wrong on this item).**

---

**T5 — "A good that takes a large share of your budget has inelastic demand."**
*Seductive because:* the same confirmed key error (the expensive restaurant meal, marked inelastic and
justified by "a large portion of your food budget"), plus the everyday sense that expensive = important =
you'll pay it.
*Exposes it:* An expensive restaurant meal takes a large share of your monthly food budget. Its demand is —
(a) inelastic, because it is expensive (b) elastic, because a large budget share makes you shop harder.
*Correction:* **The bigger the bite a good takes out of your budget, the harder you shop and the more you
cut when its price rises — larger budget share means more elastic.**

---

**T6 — "Availability of close complements is one of the determinants of elasticity."**
*Seductive because:* substitutes and complements are always taught as a matched pair, so the brain
auto-completes the parallel. The notes record this as a live quiz distractor that was **caught mid-quiz**.
*Exposes it:* Which is NOT one of the four determinants of price elasticity of demand? — (a) availability of
close substitutes (b) necessity vs luxury (c) availability of close complements (d) time horizon.
*(Second variant the notes also flag: government regulations, likewise not on the list.)*
*Correction:* **Only substitutes are determinants of elasticity — complements move the *position* of the
demand curve (a shift), not its responsiveness to the good's own price.**

---

**T7 — "A demand curve has one elasticity; steep means inelastic."**
*Seductive because:* the legacy site's own classification card pairs "flat · quantity is very responsive"
with "steep · quantity barely reacts," which is a correct comparison between curves and a false statement
about points on one curve.
*Exposes it:* On a linear demand curve running from ($18, 0) to ($0, 9,000), demand at the $14 point compared
with the $6 point is — (a) equally elastic; same slope (b) more elastic (c) less elastic (d) unit elastic at
both.
*Correction:* **Slope is constant along a straight line but elasticity is not, because elasticity is a ratio
of percentages and the base changes as you move — elastic up top, unit elastic at the midpoint, inelastic
down below.**

---

**T8 — "Consumer surplus went up, so consumers are better off / the market improved."**
*Seductive because:* consumers are people, "surplus up" sounds like a win, and the number genuinely rose
from $16,000 to $20,000. The notes record that the screencast makes this point **twice**, which is exactly
what an instructor does about a point students keep missing.
*Exposes it:* Under the $6 hats ceiling consumer surplus rises to $20,000. Efficiency has therefore —
(a) improved (b) worsened; total surplus fell from $32,000 to $24,000 (c) stayed the same (d) risen for
consumers and fallen for producers, netting out.
*Correction:* **Efficiency is CS + PS, and total surplus fell $8,000 — producers lost $12,000, of which only
$4,000 reached consumers and the other $8,000 was destroyed.**

---

**T9 — "A shortage is a dollar amount."**
*Seductive because:* every other number in Module 6 is in dollars ($16,000, $32,000, $8,000), and **the
course's own screencast says "$5,000"** — wrong in both the figure and the unit.
*Exposes it:* At the $6 ceiling, QD = 6,000 hats and QS = 2,000 hats. The shortage is — (a) $4,000
(b) 4,000 hats (c) $8,000 (d) 2,000 hats.
*Correction:* **A shortage is a quantity gap, QD − QS = 4,000 hats — the screencast's "$5,000" is wrong in
both the number and the unit.**

---

**T10 — "Demand equals supply at equilibrium."**
*Seductive because:* it is how everyone speaks casually, and the curves visibly cross. The notes make this
their strongest wording in Module 4: *"Never say 'demand equals supply.'"*
*Exposes it:* At P\* = $10 in the hats market, which is correct? — (a) demand equals supply (b) QD = QS =
4,000 hats (c) the demand curve equals the supply curve (d) consumer surplus equals producer surplus.
*(Option (d) is a devious extra: it happens to be **true** here — both are $16,000 — but only as a
coincidence of these particular intercepts, which the site itself flags.)*
*Correction:* **Demand and supply are entire schedules and never "equal" each other; at equilibrium the two
*quantities* are equal, at one point.**

---

**T11 — "A change in price changes demand."**
*Seductive because:* ordinary English says exactly this ("demand for gas fell when prices rose"). The notes
call it the #1 mistake the chapter warns about.
*Exposes it:* Gas rises from $3 to $4 and people buy less. This is — (a) a decrease in demand (b) a decrease
in quantity demanded (c) a leftward shift of the demand curve (d) both (a) and (c).
*Correction:* **A change in the good's own price moves you along the curve — that is quantity demanded; only
a determinant shifts demand itself.**

---

**T12 — "An increase always shifts a curve up."**
*Seductive because:* it works perfectly for demand, so it survives four modules undetected and then fails on
supply. The notes' insistence on judging by the horizontal axis exists precisely because of this.
*Exposes it:* A subsidy is granted to solar panel manufacturers. The supply curve moves — (a) up and left
(b) down and right (c) up and right (d) it moves along, since a subsidy is a price change.
*Correction:* **An increase means more quantity at every price, which is always rightward — and for supply
rightward is also downward, so judge direction by the horizontal axis only.**

---

**T13 — "A manager's salary is a variable cost, because it's paid to a person."**
*Seductive because:* labor is the textbook example of a variable cost and a manager is labor. The notes flag
it explicitly as a *"good exam distractor, since salary feels like labor."*
*Exposes it:* Which is a **fixed** cost for a pizza shop in the short run? — (a) cheese (b) hourly wages of
delivery drivers (c) the manager's annual salary (d) electricity to run the oven.
*Correction:* **Fixed versus variable is about whether the cost changes with *output*, not about what it is
spent on — a salaried manager costs the same whether you sell 10 pizzas or 1,000.**

---

**T14 — "Zero economic profit means the firm is failing."**
*Seductive because:* "zero profit" is catastrophic language in ordinary business English, and the course
uses the word "breakeven," which sounds like survival-at-best.
*Exposes it:* In long-run equilibrium a perfectly competitive firm earns zero economic profit. This means —
(a) it is about to close (b) its revenue covers only explicit costs (c) the owner is earning exactly what
her resources could earn in their next best use (d) its accounting profit is also zero.
*Correction:* **Economic profit already subtracts the owner's forgone salary and forgone return, so zero
economic profit means those are being fully paid — accounting profit is positive.**

---

**T15 — "Technology spillovers should be fixed with a subsidy, like any positive externality."**
*Seductive because:* the general rule *positive externality → subsidy* was taught two paragraphs earlier and
is correct for education and vaccination. The notes say the reading **explicitly asks you to distinguish
these**, which means it's tested.
*Exposes it:* The reading's preferred remedy for technology spillovers is — (a) a per-unit subsidy (b) a
corrective tax (c) patent protection (d) direct government provision.
*Correction:* **A subsidy requires measuring the spillover, and technology spillovers are notoriously hard
to measure — so instead we grant a patent, which lets the inventor capture the benefit directly.**

---

### Runners-up (worth building, below the top 15)

| | Wrong belief | One-sentence correction |
|---|---|---|
| T16 | "The monopolist's profit rectangle is the harm to society." | The rectangle is a **transfer** from consumers to the firm; only the triangle between D and MC is **destroyed**. |
| T17 | "Price ceilings always cause shortages and deadweight loss." | On a **monopoly** a well-set ceiling *raises* output toward efficiency — the M6 result assumes a market already at equilibrium. |
| T18 | "The efficient level of pollution is zero." | The corrective tax makes the firm face the true cost and choose; the efficient quantity is lower than the market's, but positive. |
| T19 | "CS = ½ × base × height, always." | That is only true when trade reaches Q\*; under a ceiling the region is a **trapezoid** ($20,000, not $12,000). |
| T20 | "A monopolist is guaranteed a profit." | It picks a point on the demand curve; if demand sits below ATC it loses money and follows the same shutdown rule. |
| T21 | "You can compare numbers across two graph problems." | The notes' own rule: **never carry values between diagrams** — each uses its own parameters. |
| T22 | "Pizza-shop FC = $10." | Two different worked examples run through Module 7: the screencast pizza shop uses **FC = $20**, Clifford uses **FC = $10** — mixing them produces answers that look almost right. |

---

## 5. Part 4 — Recommended learning sequence

### 5.1 The dependency graph, with hard edges marked

`⇒` = **binding**: attempting the target without the source produces guessing, not learning.
`→` = soft: helps, doesn't gate.

```
M2 shift vs. movement  ⇒  M3  ⇒  M4  ⇒  M6  ⇒  M11 externality graph
        │                              │
        │                              └⇒ area geometry (△ ▭ ⏢) ⇒ M8/M9/M10 profit rectangles
        │
        └→ M5 (elasticity determinants — verbal, ungated)

NEW 7.0 production & marginal product  ⇒  M7 MC shape
M7 ATC  ⇒  M8 profit rectangle       (the brief names this one; it is real)
M7 AVC  ⇒  M8 shutdown rule
M7 MC   ⇒  M8 MR = MC
M8 (P=MR=AR · MR=MC · P vs ATC · entry→zero profit)  ⇒  M9  ⇒  M10
M6 DWL  ⇒  M9 efficiency case  ⇒  NEW natural monopoly regulation (capstone)
M5 extremes (§3.3)  ⇒  M8 perfectly elastic firm demand
M5 linear-curve elasticity + TR test  ⇒  M9 why MR < P and the elastic range
M3 tax shifts supply + M6 DWL  ⇒  M11 corrective tax graph
```

**Fully ungated tracks** (no prerequisites; usable as warm-ups or as filler while a gated unit is being
unlocked):

- M8 Graddy / Fulton Fish Market — needs only the four PC characteristics
- M9 barriers to entry (legal, natural, input control; the "good or bad?" debate) — entirely verbal
- M9 the innovation debate (railroads vs Microsoft/IBM/Polaroid/Xerox)
- **M11 public goods, free rider, common resources, tragedy of the commons** — genuinely standalone
  classification content, dependent on nothing. *(Reminder: this is fully in the notes and marked
  "not yet developed" on the site.)*
- M11 asymmetric information / Akerlof / adverse selection

### 5.2 The recommended sequence

Keep the course's module order — fighting the syllabus creates a mismatch with the student's actual exam —
but insert four new units and a set of explicit callbacks.

| # | Unit | Status | Gated by | Why here |
|---|---|---|---|---|
| **0** | **Reading a graph: the two-way read** (§1.1) | **NEW, ~10 min** | — | Teaches horizontal *and* vertical reading of a curve once, so M6's "reverse read" and M11's social-cost curve are recall, not new learning |
| 1 | **M2 Demand** | existing | 0 | Shift vs. movement is the spine of everything |
| 2 | **M3 Supply** | existing | 1 | Mirror structure; McGlasson's profit chain; the parallel tax/subsidy shift is banked for §3.16 |
| 3 | **M4 Equilibrium** | existing + §1.10 | 1, 2 | Add all four simultaneous-shift cases as a derivation |
| 4 | **M5 Elasticity** | existing + §3.1–3.4, §1.12 | 1 | Add midpoint, extremes, elasticity-along-the-curve, the TR test's missing pieces, and the sign convention |
| **4.5** | **Area geometry: triangle, rectangle, trapezoid** | **NEW, ~10 min** | — | The single most reused skill in the back half; prevents the $12,000-vs-$20,000 error (§1.9) before it happens |
| 5 | **M6 Surplus & DWL** | existing + §1.8, §1.9, §3.6 | 3, 4.5 | Derive DWL from the missing units, not by subtraction; teach the transfer/destruction ledger; generalize DWL beyond the ceiling |
| **6.0** | **From workers to output: MP and diminishing returns** | **NEW, ~20 min** | — | §3.7. Must come **before** the cost tables, not after — it is the cause of every shape M7 asks the student to draw |
| 6 | **M7 Short-run costs** | existing + §1.4, §3.9 | 6.0 | Add the bidirectional pull test, the AVC-before-ATC reason, and LRATC/economies of scale |
| 7 | **M8 Perfect competition** | existing + §1.3, §1.5, §1.6, §3.19 | 4, 5, 6 | **Hard gate.** Add the economic-profit arithmetic, the supply-curve derivation, the FC-cancels algebra, the market-vs-firm diagram lesson |
| 8 | **M9 Monopoly** | existing + §1.2, §1.11, §3.12, §3.13 | 7 | **Hard gate.** Add the half-way MR rule, the demand constraint on a price maker, the DWL diagram, and price discrimination's conditions |
| 9 | **M10 Monopolistic competition** | existing + §1.7 | 7, 8 | Framed as **synthesis, not new material**: M9's graph plus M8's entry logic. Add allocative vs productive efficiency here, where excess capacity makes it concrete |
| **9.5** | **Capstone: regulating a natural monopoly** | **NEW, ~25 min** | 5, 6, 7, 8 | §3.14. The only exercise that exercises the whole course at once |
| 10 | **M11 Market failure** | existing + §3.16, §3.15, §3.17 | 2, 5 (graph track only) | Draw the Pigouvian tax; unify the property-rights remedies; fill the club-good cell |
| ◇ | **Oligopoly** | **NEW, ~5 min, badged** | 7, 8, 9 | §3.18. Completes the four-structure taxonomy the site itself names |

### 5.3 Where the prerequisites genuinely bind — and what "bind" costs

Four gates are real. Everything else is soft.

**Gate A — M7 ATC ⇒ M8 profit rectangles.** Named in the brief and correct. `Profit = (P − ATC) × Q` is
unreadable without knowing what ATC *is*, and the student cannot verify their answer because the two
quantities they'd cross-check against (TR = P×Q, TC = ATC×Q) both require it. Symptom of skipping: the
student can identify Q\* correctly and then cannot say whether the firm is profitable. **This gate is
actually three gates** — M7 ATC ⇒ profit test, M7 AVC ⇒ shutdown, M7 MC ⇒ MR = MC — and each one is
separately load-bearing.

**Gate B — M8 ⇒ M9 ⇒ M10.** These three are not parallel topics; they are one topic with one variable
changed. Module 9 is *defined* by contrast with Module 8 (the market-structure table's own framing: "the one
thing that changes is the relationship between P and MR"), and Module 10 is Module 9's graph plus Module 8's
entry mechanism. Studying them out of order — or, worse, studying M10 as fresh material — is the most
common way students turn three related ideas into three separate memorizations. Symptom of skipping:
the student re-derives the three-step method from scratch in each module and never notices it is the same
method.

**Gate C — M6 area geometry ⇒ every rectangle and triangle in M8–M11.** CS, PS, DWL, profit rectangles, loss
rectangles, the fixed-cost box, tax revenue, monopoly DWL, externality DWL — all are the same three shapes.
This is why unit 4.5 exists as a standalone: it is cheaper to teach the geometry once than to re-teach it
inside five modules.

**Gate D (new) — production ⇒ cost shapes.** Without unit 6.0, the U-shape of MC and AVC is a picture to
memorize; with it, the shapes are derived and the student can reconstruct them from scratch. The site's own
quiz already tests the specialization-vs-diminishing-returns distinction, so this gate is being tested
whether or not it is taught.

### 5.4 Two ordering problems inside the course, and how to handle them

**Problem 1: elasticity peaks five modules after it is taught.** Module 5's two most important payoffs are
the perfectly elastic firm demand curve (M8) and MR-below-price with the elastic-range result (M9). By the
time they arrive, the student has forgotten Module 5. Do **not** move elasticity — it would desync from the
syllabus. Instead:

- Plant a **forward reference** in M5: *"Ed = ∞ looks like a useless extreme. It is the demand curve facing
  every firm in perfect competition. You will see it again in Module 8."*
- Plant a **backward callback** at the top of M8's firm-demand lesson: *"This horizontal line is the
  perfectly elastic case from Module 5."*
- Plant a second callback in M9: *"MR hits zero at the midpoint of demand — which is exactly where TR peaks
  and where elasticity equals 1, from Module 5."*

**Problem 2: Module 7's assignment secretly depends on a production function.** The graded QR assignment is
a table where each unit of labor costs $75/day. Every cost the student computes is generated by a
production function they were never shown. Unit 6.0 fixes this and should use the same $75 wage so the
numbers carry directly into the assignment — and should use the reading's own barbershop (FC = $160/day,
$80/barber/day) as the worked case, since those numbers demonstrate diminishing average returns and
`AVC = W/AP` exactly (§3.7).

### 5.5 What to do with the two joint modules and the unconfirmed material

- **M9 and M10 are joint modules (confirmed in the notes).** Present them as one unit with two lessons
  rather than two units, and make M10 explicitly a synthesis card: *"Nothing on this page is new. It is the
  Module 9 graph with the Module 8 entry story attached."*
- **Everything in `open-items.md` and `source-corrections.md` must stay visible.** These are the course's
  actual failure modes, and two of them (the elasticity key errors) will appear on an exam **as the wrong
  answer the student is expected to give**. The rebuild should surface them at the point of use — the diet
  cola correction belongs *on the elasticity determinants lesson*, not only in a corrections appendix — with
  a clear indication of what the course said versus what is true, so the student can make an informed choice
  about what to write on the exam.
- **Module 1 has no notes.** Do not silently skip it: label it explicitly as out of coverage on the course
  map, so the student knows the gap is a gap rather than assuming nothing was there.

---

## 6. Part 5 — Build implications

Concrete new skill IDs the rebuild should add, following the existing `mN.xxx` convention. Existing 63
topics are unchanged; these are additions.

### New standalone units

| ID | Skill | Source in this doc |
|---|---|---|
| `m0.read` | Reading a curve two ways: horizontal and vertical | §1.1 |
| `m0.area` | Triangle, rectangle, trapezoid — reading areas off a graph | §1.9, gate C |
| `m7.prod` | Total, marginal and average product | §3.7 |
| `m7.dmr` | Diminishing marginal returns as a short-run law | §3.7 |
| `m7.bridge` | MC = W/MP, AVC = W/AP — the product-cost mirror | §3.7 |
| `m7.lrac` | LRATC, economies and diseconomies of scale, minimum efficient scale | §3.9 |
| `m9.reg` | Regulating a natural monopoly (capstone) | §3.14 |
| `m12.oli` | Oligopoly — badged extension | §3.18 |

### New skills inside existing modules

| ID | Skill | Source |
|---|---|---|
| `m2.read2` | Vertical read: willingness to pay at a given quantity | §1.1 |
| `m4.both2` | All four simultaneous-shift cases, derived | §1.10 |
| `m5.mid` | Midpoint formula and why direction-independence matters | §3.1 |
| `m5.ext` | Perfectly elastic and perfectly inelastic | §3.3 |
| `m5.along` | Elasticity varies along a linear demand curve | §3.4 |
| `m5.tr2` | Reverse TR inference; unit-elastic maximum | §3.2 |
| `m5.sign` | Sign conventions: |Ed| vs signed cross/income elasticity | §1.12 |
| `m5.map` | The three elasticities map onto M2's determinants | §1.12 |
| `m6.trap` | CS as a trapezoid when trade stops early | §1.9 |
| `m6.dwl2` | DWL derived from the missing units; transfer vs destruction | §1.8 |
| `m6.dwltax` | DWL generalized: tax wedge, monopoly, externality | §3.6 |
| `m6.eff2` | Allocative vs productive efficiency | §1.7, §3.11 |
| `m6.inc` | Tax incidence and relative elasticity — badged extension | §3.5 |
| `m7.pull2` | Pull effect as a bidirectional test; why MC hits AVC first | §1.4 |
| `m8.diag` | Market diagram vs firm diagram | §3.19 |
| `m8.econ` | Economic vs accounting profit, computed | §1.3 |
| `m8.supply` | The firm's supply curve is MC above min AVC | §1.5, §3.10 |
| `m8.mktsupply` | Market supply by horizontal summation | §3.10 |
| `m8.sunk` | Why fixed cost cancels out of the shutdown decision | §1.6 |
| `m9.mrdraw` | The half-way rule for drawing MR; MR < 0 past the midpoint | §1.2 |
| `m9.constraint` | What a price maker cannot do; monopolies can lose money; no supply curve | §1.11 |
| `m9.dwl` | Monopoly deadweight loss; rectangle transfer vs triangle destruction | §3.12 |
| `m9.pd2` | Price discrimination: three conditions, mechanisms, the efficiency paradox | §3.13 |
| `m11.pigou` | Drawing the corrective tax; the efficient level of pollution isn't zero | §3.16 |
| `m11.prop` | Missing property rights as the common cause | §3.15 |
| `m11.club` | The fourth cell — club goods, badged | §3.17 |
| `m11.pub` | **Public goods, free rider, commons** — present in notes, absent from site | notes M11 |

### Question-type implications

The existing bank is 100% 4-option MCQ, which cannot test most of the above. The gaps map onto the answer
types the brief already plans:

- **Numeric entry** — DWL from intercepts (§1.8), CS as a trapezoid (§1.9), economic profit (§1.3), midpoint
  elasticity (§3.1), MC = W/MP (§3.7), the shutdown loss comparison (§1.6).
- **Click-on-graph** — "click the deadweight loss triangle," "click where MR = 0," "click the point of
  minimum ATC *and then* the profit-maximizing quantity" (T2's discrimination, made physical).
- **Dropdown-in-sentence** — the four simultaneous-shift cases (§1.10): *"If demand [rises/falls] and supply
  [rises/falls], quantity [rises/falls/is ambiguous] and price [rises/falls/is ambiguous]."*
- **Multi-select** — "select every statement true of a PC firm in long-run equilibrium" (allocatively
  efficient, productively efficient, zero economic profit, P = MC = min ATC, accounting profit positive).
- **Interactive diagram** — the highest-value one in the whole course: a natural-monopoly graph with a
  draggable regulated price, showing profit, DWL and the firm's survival flipping as the student moves it
  between the MR=MC price, the P=ATC price, and the P=MC price (§3.14). A second: a tax-incidence slider
  that rotates demand from near-vertical to near-horizontal and shows the burden split move (§3.5).
