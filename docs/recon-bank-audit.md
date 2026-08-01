# Recon: Question Bank Audit

Audit of the 392-question `BANK` embedded in `/Users/Suro/Economics/site/legacy-reference.html`,
checked against the semester notes at `/Users/Suro/Downloads/econ-notes/`.

**Bottom line up front:** the *economics* in this bank is far better than expected — I found exactly
one outright wrong key, and all 65 graph-linked questions verify correctly against the SVG geometry.
The *test design* is broken to the point of being unusable: **answering "B" to every question scores
84.9%**, and "pick the longest option, else B" scores **92.1%**. The bank's content is worth
salvaging; its option arrays are not.

---

## 0. Extraction method and artifacts

Script: `/private/tmp/claude-502/-Users-Suro-Economics/797d60f1-d16c-408c-9788-7999a15c2826/scratchpad/extract.py`

Located `var BANK=[`, `var TOPICS={`, `var GRAPHS={` in the HTML, bracket-matched with a
string-aware scanner (the SVG payloads in `GRAPHS` contain unbalanced `{}` inside style attributes,
so naive matching fails), then parsed with a tolerant JS-literal parser (the source uses
single-quoted strings, which `json.loads` rejects).

Verified shape:

| Structure | Count | Notes |
|---|---|---|
| `BANK` | **392** | 327 six-element rows, 65 seven-element rows (the 7th is a graph key) |
| `TOPICS` | **63** | all 63 are referenced by at least one question — no orphan topic ids |
| `GRAPHS` | **10** | `gceiling gcost gelastic gmclr gmono gmove gpcloss gpcprofit gshift gsurplus` |

Row schema confirmed as `[moduleId, topicId, prompt, [4 options], correctIndex, explanation, graphKey?]`.
No malformed rows, no out-of-range `correctIndex`, no missing topic ids, no exact duplicate prompts.

Derived artifacts in the scratchpad: `bank.json`, `topics.json`, `graphs.json`,
`bank-readable.txt` (3,528 lines), `graph-questions.txt`, `numeric-questions.txt`,
`topic-counts.txt`, plus `graphs.py` which reprojects each SVG's pixel coordinates back into
economic (P, Q) space so graph answers can be checked numerically rather than by eye.

**Review coverage:** all 65 graph questions, all 91 questions containing digits, and every question
in modules 2, 3, 4, 5, 6, 7, 10, 11 plus the whole of 8 and 9 — effectively a full read, with deep
numeric verification on the 156 graph/arithmetic items.

---

## 1. Wrong or defensible-both-ways keys

### 1.1 The one clear error

**Q113 — `m5.det` — key is wrong AND the premise is fabricated.**

> The course reading adds a fifth factor beyond the standard four:
> A. Advertising
> **B. Competitive dynamics, where a sole supplier faces inelastic demand** ← keyed
> C. Weather
> D. Population
>
> *EXP: A competitive market faces elastic demand; a sole supplier faces inelastic demand.*

Two independent failures:

1. **The premise contradicts the notes.** `04-module-05-elasticity.md` states "⭐ **The four
   determinants of price elasticity**" and enumerates exactly four, then goes out of its way to
   name what is *not* on the list ("Not on the list: government regulations. Also **not** on the
   list: availability of close *complements*"). There is no fifth factor anywhere in the notes.
   Grepping the entire notes tree for `fifth`, `competitive dynamic`, and `sole supplier` returns
   zero hits. The question asserts a course fact that the course did not teach.
2. **The stated economics is false.** "A sole supplier faces inelastic demand" is not true. A
   monopolist faces the *market* demand curve, whose elasticity varies along its length, and a
   profit-maximizing monopolist always operates on the **elastic** portion — because
   MR = P(1 − 1/|E|) and MR must be ≥ 0 at the optimum, which requires |E| > 1. The generous
   reading ("*less* elastic than the perfectly-elastic demand facing a competitive firm") is a
   different claim from the one the option makes, and the student is being asked to key the false
   version.

**Verdict: cut this question.** Do not rewrite it — there is nothing in the source material for it
to test.

### 1.2 Defensible-both-ways / contestable keys

**Q072 — `m4.adj` — keyed answer contradicts the notes and contradicts Q077 in the same bank.**

> Adjustment out of a shortage is initiated on which side?
> A. The demand side
> **B. The supply side, as sellers raise price** ← keyed
> C. Neither; government intervenes
> D. Both simultaneously and equally
>
> *EXP: Sellers see the excess demand and raise price, nominally to ration supply, really because
> buyers will pay more.*

`03-module-04-equilibrium.md` gives the mechanism explicitly in its disequilibrium table:
"**Shortage** | QD > QS | **Upward** | **Buyers compete for scarce units, bid the price up**."
The Phoenix 2005 case in the same file is "bidding wars" — buyer-initiated. And **Q077 in this very
bank** explains itself with "Buyer competition bidding price up is the signature of a shortage."

So the bank teaches buyer-initiated in Q077 and seller-initiated in Q072. On the course's own
statement, option **A** is at least as good as B. This is the clearest internal contradiction in the
bank. Either rewrite the stem so both sides are described (the honest answer is "both — buyers bid
up and sellers post higher prices"), or key it to A and align the explanation with the notes.

---

**Q189 — `m8.char` — applies monopolistic-competition language to perfect competition.**

> "Easy entry and exit" means:
> A. Zero barriers of any kind
> **B. Modest barriers, low enough that many producers can enter if they choose** ← keyed
> C. Government-guaranteed entry
> D. Entry is free but exit is costly
>
> *EXP: The course is explicit that easy does not mean zero.*

`07-module-08-perfect-competition.md` lists the PC characteristics as "**Free** entry and exit."
`reference/market-structure-comparison.md` is explicit about the distinction:
PC entry = "**Free**", monopolistic competition entry = "**Easy**", monopoly = "Blocked".
The word "easy" belongs to Module 10, not Module 8. Grepping the notes for "easy does not mean"
returns nothing — the claimed course statement does not exist.

Standard theory also sides against the key: perfect competition is *defined* by free entry, i.e.
zero barriers. Keyed answer B is at best contestable, and the stem imports a term the course
reserved for a different market structure. **Rewrite or cut.**

---

**Q256 — `m9.pd` — cross-wires two concepts the notes keep separate.**

> Which real-world case from Module 8 is an example of price discrimination?
> A. Milk producers advertising as an industry
> **B. Fulton Fish Market sellers charging different buyers different prices for identical fish** ← keyed
> C. Orange juice selling at $100
> D. Wheat farmers taking the market price
>
> *EXP: Graddy's finding, which was evidence the market was not perfectly competitive.*

The notes describe this exact finding under a different heading: "**Finding 1 — imperfect
information.** Sellers charged **different prices to different buyers for identical fish**, and
buyers did not know it. Perfect information fails in practice." The words "price discrimination"
never appear in the Graddy material.

Worse, **Q221 keys the identical fact to a different concept**:

> Graddy found that sellers charged different buyers different prices for identical fish. This violates:
> **B. Perfect information** ← keyed
> *EXP: And it is also a textbook example of price discrimination, which is monopoly behavior.*

So the same stimulus is keyed to "perfect information" in Q221 and "price discrimination" in Q256.
The key in Q256 is *technically* defensible (differential pricing for an identical good is the
textbook definition), but a student who learned the course's framing will answer Q256 by looking for
an information story and find none. Keep Q221; cut Q256 or rewrite it to a monopoly example the
course actually gave.

---

**Q264 — `m10.def` — the notes support the distractor as well as the key.**

> Monopolistic competition sits:
> A. Exactly halfway between the two extremes
> **B. Closer to competition than to monopoly** ← keyed
> *EXP: It is a hybrid, but the course states it leans toward competition.*

`09-module-10-monopolistic-competition.md` says "**Many firms** (closer to perfect competition **on
this dimension**)" — deliberately qualified to one dimension. Its own wrap-up says price and output
"falls **between the two extremes**", and `market-structure-comparison.md` says "Between the two
extremes." The course never makes the unqualified "leans toward competition" claim the explanation
attributes to it, and its summary phrasing is closer to option A. Rewrite the stem to be dimension-
specific ("On the number of firms and ease of entry, monopolistic competition resembles…").

---

**Q212 vs Q215 — `m8.shut` — the bank gives two different rules for P = AVC.**

- **Q212** keys "Produce if P is **at or above** AVC; shut down if P is below AVC" — this matches
  `formula-sheet.md` ("**P ≥ AVC** | Keep operating in the short run despite a loss").
- **Q215** keys "If P exactly equals AVC, the firm is **indifferent**, since the loss equals fixed
  cost either way."

Both are standard, and they are reconcilable (indifference is why the convention "≥" is safe), but
as written a student sees "produce" in one item and "indifferent" in another for the same input.
Keep both only if Q215's explanation explicitly ties back to the course convention: *"Economically
you're indifferent; the course's stated rule resolves the tie toward producing."*

---

**Q347 — `m8.read` / `gpcloss` — key is correct but unreadable from the graph.**

> If the market price fell to $7, what should the firm do?
> **B. Shut down, because price would be below minimum AVC** ← keyed

I reprojected `gpcloss` and computed the drawn AVC curve: **minimum AVC = $7.40 at q ≈ 2.85**. So
$7 < min AVC and the key is right. But the y-axis on that graph is gridded at $6 / $12 / $18 / $24,
the only AVC value labeled is **$8 at q\* = 5**, and the minimum is neither labeled nor on a
gridline. A student cannot read $7.40 off this picture; they can only get there by assuming "$7 is
below the $8 I can see." The margin is $0.40 — about 3 pixels. **Redraw so minimum AVC sits on a
labeled gridline** (e.g. make min AVC exactly $8 and ask about $7), or label it.

### 1.3 Keys I checked hard and found correct — stated explicitly so this isn't mistaken for silence

I verified these rather than assuming them, and they are right:

- **All 65 graph questions.** See §2 for the geometry.
- **Q236** (`m9.mr`): price $4→$3, gain $3 on the new unit, lose $1 each on 2 prior units ⇒
  MR = $9 − $8 = **$1**. Correct, and it correctly demonstrates MR < P.
- **Q213/Q214** (`m8.shut`): P = $8, ATC = $10, AVC = $6, q = 50. Operating loss = (10−8)×50 = **$100**;
  AFC = $4 so FC = 4×50 = **$200** shutdown loss. Both keys correct, and the pair is well constructed.
- **Q206/Q207/Q208**: q\*=50, P\*=$5, TR=$250; ATC $3→profit $100, ATC $5→breakeven, ATC $7→loss $100.
  Exactly the notes' worked table in `07-module-08-perfect-competition.md`. Correct.
- **Q128/Q132/Q135/Q146/Q147/Q148/Q149/Q150**: the whole hats-market chain — CS $16,000, PS $16,000,
  total $32,000, $6 ceiling ⇒ traded 2,000, shortage 4,000, CS $20,000 + PS $4,000 = $24,000,
  DWL $8,000. Every figure matches `05-module-06-surplus-deadweight-loss.md` exactly. Correct.
- **Q166/167/168**: $4,000/800 = $5 ATC, $2,400/800 = $3 AVC, $1,600/800 = $2 AFC; identity holds. Correct.
- **Q186**: haircut ATC — AVC $400/80 = $5, AFC $160/80 = $2, ATC = **$7**. Correct, and it correctly
  preserves the `source-corrections.md` finding that the reading's "$8" is an arithmetic error.
- **Q039**: $100/100 units = $1.00 → $100/200 units = $0.50, supply right. Correct.
- **Q067/Q068**: chocolate market surplus 400−200 = 200, shortage 400−200 = 200. Correct and symmetric.
- **Q101**: −7%/+10% = −0.7, |0.7| < 1, inelastic. Correct.
- **Q043**: expecting *future* output prices to fall ⇒ sell now ⇒ **today's supply shifts right**.
  I second-guessed this one; the key is right and matches standard treatment.
- **Q260/Q261**: per-unit tax shifts MC up (P↑, Q↓); lump-sum tax leaves MC unchanged (P, Q unchanged).
  Correct standard theory — though see §3.2, the whole `m9.tax` topic is off-syllabus.
- **Q162**: $160 + 2×$80 = **$320**. Arithmetically correct (the *example* is invented — see §3.3).

---

## 2. Graph-linked questions: full geometric verification

I reprojected every SVG back into economic coordinates by reading the axis tick labels, deriving the
px-per-dollar and px-per-unit scales, and mapping the polyline path data and marker circles through
that transform. Colour-to-curve assignment was resolved by matching each path's endpoint to the
nearest text label. Results:

| Graph | Reconstructed values | Verdict |
|---|---|---|
| `gcost` | Q=6: MC **$16**, ATC **$12**, AVC **$9**, AFC **$2.98**. ATC min at q≈5.1 ($11.71), AVC min at q≈3.89 ($7.83); MC crosses both at their minima. | **Clean.** All 8 questions correct. Q332's "ATC's minimum is back … to the left of 6" is literally true on the drawing. |
| `gpcprofit` | P=MR=AR line at **$16**; MC crosses it at **q = 6.03**; ATC $12, AVC $9. Profit rect = 4×6 = $24. | **Clean.** All 8 correct. |
| `gpcloss` | P line **$11**, q\* = **5** (MC crosses at 4.95–5.10), ATC **$14**, AVC **$8**; min AVC **$7.40** @ q 2.85. | 6 of 7 clean; **Q347 has the precision problem in §1.2**. |
| `gmono` | Demand P = 34 − 2Q; MR = 34 − 4Q (zero at Q=8.5). At Q=6: D = **$21.91 ≈ $22**, MR = **$10.05 ≈ $10**, MC = **$9.80 ≈ $10**, ATC = **$14.05 ≈ $14**. ATC min at q≈7.8 — correctly *different* from q\*=6. | **Clean, and well drawn.** All 8 correct. The distractor "$34" in Q351 is the demand intercept — a genuinely good trap. |
| `gmclr` | Demand P = 24 − 2Q, MR zero at Q=6; q\* = **5** (MR $4.00 vs MC $3.89); P = **$13.93 ≈ $14**; ATC at q=5 = **$14.20**; ATC min **$10.01 at q = 8.85 ≈ 9**. | All 6 correct. **Caveat:** tangency is approximate — ATC sits ~$0.27 above demand at q=5, so as literally drawn the firm makes a hair of a loss, not exactly zero. ~2px; invisible, but redraw for exactness. |
| `gsurplus` | D intercept **$16**, S intercept **$4**, P\* = **$10**, Q\* = **600**. CS = ½·600·6 = **$1,800**; PS = **$1,800**; total **$3,600**. | **Clean.** All 6 correct. |
| `gceiling` | Same market; ceiling **$7**; QS = **300**, QD = **900**, shortage **600**. CS trapezoid = ½(9+6)·300 = **$2,250**; PS = ½·300·3 = **$450**; total **$2,700**; DWL triangle = ½·300·6 = **$900** ✓ matches $3,600 − $2,700. | **Clean.** All 7 correct, and the DWL triangle checks two independent ways. |
| `gshift` | D₁: P = 20 − 0.02Q; D₂: P = 28 − 0.02Q; S₁: P = 4 + 0.02Q. E₁ = (**400, $12**), E₂ = (**600, $16**). | **Clean.** All 6 correct. |
| `gmove` | D: P = 18 − 0.028Q. A = (150, **$13.80**), B = (350, **$8.20**). | All 4 correct. Minor: the points land on non-round values, so the graph can't support any future numeric-entry item without a redraw. |
| `gelastic` | Market A: 100→180 on 83.3px. Market B: 100→115 on **15.6px**. Drawn slope magnitudes: A = 0.285, B = 1.239. | Keys all correct, **but see §3.1 — the two panels use different quantity scales.** |

**Headline:** 65/65 graph keys are correct. This is the strongest part of the bank and the thing I
expected to find broken. Two drawing defects (`gelastic` scales, `gpcloss` min-AVC precision) and one
cosmetic approximation (`gmclr` tangency) are the only issues.

---

## 3. Contradictions with the notes

### 3.1 `gelastic` teaches steepness-comparison across incompatible axes

**Q387:** "Comparing the two curves, the more elastic demand curve is drawn: **B. Flatter**."

The key is right *for what is drawn* (A's slope is 0.285, B's is 1.239). But Market A's quantity axis
spans 100→180 in 83 px while Market B's spans 100→115 in **15.6 px** — a ~5× scale difference. The
two curves are therefore not comparable by eye at all; "flatter" is an artifact of the artist's
choice, not a readable property. This is precisely the "slope ≠ elasticity" trap. The notes never
teach flatness-comparison as a technique. Either put both panels on one shared quantity axis, or
retire Q387 and keep the numeric items (Q383–Q386) which are sound.

### 3.2 Whole topics with no basis in the notes

| Topic | n | Status |
|---|---|---|
| `m9.tax` "Taxing a monopoly" (Q260–Q262) | 3 | **Nothing on taxing a monopoly appears anywhere in `08-module-09-monopoly.md`.** Content is correct standard theory; it is simply not this course. |
| `m11.info` "Disclosure theory" (Q311, Q312, Q313) | 3 of 4 | The notes' asymmetric-information section covers *only*: the definition, Akerlof/Nobel/used cars/the lemons problem, adverse selection, and the flagged-undefined "moral hazard". "Disclosure" appears **zero** times in the notes. Only Q314 (Akerlof) is on-syllabus. |
| `m11.rem` weaknesses/comparison (Q307, Q308, Q309) | 3 of 5 | "Requires knowing the exact external cost", "regulator must know best available technology", "most economists prefer the tax" — all standard OpenStax Ch. 12, none in the submitted reading. |
| `m8` short-run supply curve (Q217) | 1 | "The portion of the MC curve above minimum AVC." Correct, but the notes' Module 8 never introduces a firm supply curve. |
| `m7` increasing returns (Q178) | 1 | Keys the falling MC leg to **specialization**. The notes say only "MC — always goes **down then up**, because of the **law of diminishing marginal returns**." Q179's own explanation admits the bank is correcting the course ("Clifford's video compresses this … which is loose"). Defensible teaching, but a student answering from the notes alone would pick "diminishing marginal returns" and be marked wrong. |

Individually these are fine economics. Collectively they mean **~11 questions test material the
student was never taught**, and three of them sit in Module 11 which is already the thinnest module.

### 3.3 Invented worked examples that risk the exact cross-contamination the notes warn about

`source-corrections.md` closes with a standing principle: "**Never cross-contaminate numerical
examples** between sources — each worked example uses its own parameters (the Module 7 pizza shop
**FC = $20** vs. Clifford's **FC = $10** is the clearest case)."

The bank ignores this and invents a third and fourth cost example:

- **Q166–Q168** "**Pizza Shack** has TFC $1,600 and TVC $2,400 producing 800 pizzas."
  Nowhere in the notes. Grep for `Pizza Shack` → zero hits. And it is named one letter away from the
  course's actual "pizza shop" example, which uses **FC = $20**.
- **Q162** "In the **barbershop** example, fixed cost is $160 per day and **each barber costs $80 per
  day**." The $160 FC is real (it's the haircut reading's fixed cost, per `source-corrections.md`),
  but the $80/barber figure is invented, and the notes' actual labor figure for the graded QR
  assignment is **$75 per day**.
- **Q183–Q185** "At Q = 5, ATC is $14 … AVC is $12" — internally consistent, but a fifth unrelated
  parameter set.

Meanwhile **Clifford's actual FC = $10 table is never used** (see §4). The bank has manufactured
name-collisions with the course's own examples while leaving the real ones untested.

### 3.4 Twenty-one questions assert unverifiable claims about what a source said

Q019, Q028, Q029, Q044, Q045, Q050, Q052, Q063, Q089, Q124, Q175, Q189, Q190, Q193, Q203, Q218,
Q252, Q253, Q264, Q267, Q284 all take the form "McGlasson says X" / "the reading calls Y" /
"the video's thesis is Z". Some are solidly grounded (Q029 non-price vs non-income, Q028 the
transit/number-of-consumers call, Q052 the "gray area" rule, Q252/Q253 the One Minute Economics
thesis and air-travel example, Q284 excess capacity — all verbatim in the notes).

Others are pure invention. Confirmed absent from the entire notes tree:

- **Q089** "In one numerical example both P and Q come out to 3. McGlasson cautions that this is a
  coincidence with no meaning." (`coincidence` → 0 hits)
- **Q044** "McGlasson notes her oil taxation example is hypothetical because in reality oil is
  subsidized rather than taxed." (the notes mention only that oil taxation is one of her examples)
- **Q071** "Cut incrementally … *two percent, then five, then ten*."
- **Q175** "The reading calls marginal cost the single most important cost concept."
- **Q218** "*The video calls the new entrants 'sharks.'*" (`shark` → 0 hits)
- **Q194/Q195** the "Got milk?" / "Beef, it's what's for dinner" industry-advertising pair
  (`Got milk` → 0 hits; the notes record only "Milk market example … a standard illustration of
  homogeneous product and price-taking behavior")
- **Q187** "The four market structures named in the course are … **oligopoly**." Oligopoly appears
  nowhere in the notes; the comparison reference covers three structures. Yet `oligopoly` shows up
  6× in the bank, including as a distractor in Q361 — a term the student was never taught.
- **Q190** "Being a price taker is described in the course as *not technically* a defining
  characteristic." A meta-claim about the course's taxonomy, unsupported.

Separately, **three questions cite "source errors" that `source-corrections.md` does not record** —
Q232 (the instructions page's "maximizing its revenue"), Q255 and Q323 (the instructions page's
mis-definition of price discrimination). These may be real, but they are corrections the notes
never captured, so they can't be verified and shouldn't be presented to the student as established.

**Positive counterweight:** the bank *does* faithfully surface the corrections that are in the notes
— Q029 (non-income/non-price), Q069 + Q147 (the "$5,000" shortage, with `$5,000` used as a
distractor — a genuinely elegant touch), Q123 + Q124 (the diet-cola and restaurant-meal elasticity
key errors), Q186 (the $8-vs-$7 haircut ATC), Q179 (Clifford's loose attribution). That is five of
the eight items in `source-corrections.md`, handled well. **Preserve all of these on port.**

---

## 4. Pedagogical weaknesses

### 4.1 The correct answer is option B — 84.9% of the time

This is the single most serious defect in the bank, and it is *live in the shipped app*: the engine
shuffles question order (`shuffle(pool...)` at line ~2297) but renders options with a plain
`Q[3].forEach(...)` at line 2354. **Options are never shuffled.**

| Module | n | A | **B** | C | D | % B |
|---|---|---|---|---|---|---|
| m2 | 34 | 3 | **27** | 4 | 0 | 79% |
| m3 | 30 | 1 | **27** | 2 | 0 | 90% |
| m4 | 36 | 5 | **27** | 4 | 0 | 75% |
| m5 | 41 | 3 | **37** | 1 | 0 | 90% |
| m6 | 44 | 3 | **38** | 3 | 0 | 86% |
| m7 | 43 | 3 | **33** | 6 | 1 | 77% |
| m8 | 55 | 3 | **46** | 6 | 0 | 84% |
| m9 | 50 | 1 | **43** | 6 | 0 | 86% |
| m10 | 36 | 2 | **33** | 1 | 0 | 92% |
| m11 | 23 | 0 | **22** | 1 | 0 | 96% |
| **all** | **392** | **24** | **333** | **34** | **1** | **84.9%** |

- Answering **B every time scores 84.9%**.
- **Exactly one question in 392 has D as the answer** (Q333, "Which curve falls continuously and
  approaches zero?" → AFC). Option D is decorative across the entire bank.
- The adaptive engine flags topics below 60% accuracy. A student who has learned nothing but the
  pattern will never be flagged on any topic, so the whole mastery layer silently no-ops.

### 4.2 The correct answer is the longest option 61% of the time

Mean length of the correct option: **36.8 characters**. Mean length of a distractor: **19.1**.
The correct answer is **1.93× longer** than the average wrong answer.

- "Pick the longest option" alone scores **61.0%**.
- **"Pick the longest option, else B" scores 92.1%.**

The cause is structural: correct options carry the reasoning ("Shifts right, because it lowers
per-unit cost", "No; it picks one point on the demand curve and the curve determines the other")
while distractors are bare noun phrases ("Shifts left", "Yes, it can choose both freely"). **75
questions have three or more options under 12 characters.**

Worked example — **Q303**, where the grammar alone gives it away:

> Which of these is an external cost of driving?
> A. **Your** insurance premium
> B. **Your** fuel bill
> **C. Congestion and highway wear** ← keyed
> D. **Your** car payment

Three options begin with "Your"; the answer is the one that doesn't, and it is also the only
compound phrase. No economics required.

### 4.3 Near-duplicates

20 pairs at Jaccard ≥ 0.55 on prompt + correct-answer tokens. The worst:

| Sim | Pair | Issue |
|---|---|---|
| 0.82 | **Q336** "At the profit-maximizing output, what is profit per unit?" (`gpcprofit`) / **Q353** "What is profit per unit at the profit-maximizing output?" (`gmono`) | Same sentence, different graph. Fine as *distinct skills*, but they will read as a bug to the student. |
| 0.80 | **Q114** / **Q115** (inelastic→raise price / elastic→lower price) | Answering one gives you the other. |
| 0.74 | **Q128** / **Q132** (hats CS / hats PS) | Identical structure; PS is $16,000 "coincidentally" equal to CS, so the second is guessable. |
| 0.73 | **Q327 / Q328 / Q329 / Q330** (all "At an output of 6, what is …") | Four consecutive items off one graph read. Collapse into one multi-part exercise. |
| 0.71 | **Q171** (`m7.avg`) / **Q331** (`m7.read`) | *Verbatim the same question*: "The vertical distance/gap between the ATC and AVC curves equals/represents" → AFC. Only difference: one has a graph attached. |
| 0.67 | **Q371** / **Q372** (CS then PS on `gsurplus`, both $1,800) | The second answer is literally the first. |
| 0.57 | **Q201** (`m8.max`) / **Q288** (`m10.cmp`) | "The profit-maximizing rule is MR = MC", asked twice in two modules. |

### 4.4 Trivia over understanding

A handful of items test recall of a number or a name with no conceptual payload:

- **Q250** "De Beers controlled roughly what share of world diamond output at its peak?" (80%) —
  memorizing one percentage.
- **Q020** "Chicken … rose while beef fell between **1980 and 2014**" — the date range is noise.
- **Q059** "Curve labeling in this course uses: subscript notation, like S1 and S2" and
  **Q051/Q052/Q056** — four questions on McGlasson's formatting rules. These are legitimately graded
  in the course, so keep them, but they belong in a "Course conventions" checklist, not the adaptive
  mastery engine where they'll dilute a student's measured understanding of economics.
- **Q089**, **Q044**, **Q175**, **Q218** — trivia about what a source said, and (per §3.4) trivia
  that isn't verifiable.

### 4.5 One structural gap in the format itself

Every one of the 392 items is a 4-option MCQ. There is not a single numeric entry, multi-select,
dropdown-in-sentence, ordering, or click-on-graph item — and the graph questions in particular are
crying out for the latter two. "At an output of 6, what is total cost?" is a numeric-entry question
that has been flattened into MCQ, and flattening it is what created the four near-duplicates in §4.3.

---

## 5. Coverage analysis

### 5.1 Questions per topic

All 63 topic ids are used; none is orphaned. Distribution is uneven:

**Thinnest topics (3 questions each — one bad round and the mastery signal is noise):**

| Topic | Name | n |
|---|---|---|
| `m2.dq` | Demand vs. quantity demanded | 3 |
| `m3.dir` | Reading shift direction | 3 |
| `m4.both` | When both curves shift | 3 |
| `m6.ps` | Producer surplus | 3 |
| `m7.box` | Reading cost off a graph | 3 |
| `m9.eff` | Efficiency and regulation | 3 |
| `m9.tax` | Taxing a monopoly | 3 |
| `m10.cap` | Excess capacity | 3 |

`m2.dq` at 3 is the worst offender by importance: the notes call the demand/quantity-demanded
distinction "**the backbone of the whole module** [that] reappears in every later one." Same for
`m4.both` — simultaneous shifts is a ⭐ item and the Module 4 QR assignment topic (the e-bike
problem) — 3 questions.

**Fattest topics:** `m8.read` (15), `m3.det` (14), `m6.read` (13), `m2.det` (13), `m5.det` (10),
`m9.bar` (10), `m7.avg` (11).

### 5.2 Module weighting vs. what the course covered

| Module | Notes size | Questions | Q per KB |
|---|---|---|---|
| m2 Demand | 5.4 KB | 34 | 6.4 |
| m3 Supply | 4.2 KB | 30 | 7.3 |
| m4 Equilibrium | 4.1 KB | 36 | 8.9 |
| m5 Elasticity | 3.1 KB | 41 | 13.3 |
| m6 Surplus/DWL | 3.5 KB | 44 | 12.8 |
| m7 Short-run costs | 4.8 KB | 43 | 9.3 |
| m8 Perfect competition | 6.1 KB | 55 | 9.3 |
| m9 Monopoly | 6.0 KB | 50 | 8.5 |
| m10 Monopolistic comp. | 5.7 KB | 36 | 6.5 |
| **m11 Market failure** | **6.4 KB** | **23** | **3.7** |

**Module 11 is drastically under-covered** — the longest notes file gets the fewest questions, at
less than a third the density of Module 5. And 6 of its 23 questions (§3.2) test off-syllabus
material, so the effective on-course coverage is ~17 questions for the entire market-failure module.

### 5.3 Concepts in the notes with **zero** questions

Verified by keyword grep across all 392 prompts, options and explanations.

**Module 11 — public goods, free riders, common resources: an entire major section, untested.**
The notes give it a full treatment (a rival/excludable 2×2, a three-row classification table, a
worked numerical example, a named theorem, and a solutions list). The bank has **not one question**
on any of it:

| Concept in notes | Bank hits |
|---|---|
| rival / non-rival | **0** |
| excludable / non-excludable | **0** |
| common resource | **0** |
| tragedy of the commons | **0** |
| national defense ($100 × 100 million households = $10 billion) | **0** |
| "if everyone attempts to take a free ride, the ride will not exist" | **0** |
| "freeway is a misnomer" / congestion as negative externality | **0** |
| the Internet-overcrowding example | **0** |
| solutions: property rights, tolls | **0** |
| private good examples (cheeseburger, clothing, cars, houses) | **0** |
| free rider (as a testable concept) | 1 passing mention |
| public good (as a testable concept) | 2 passing mentions, both inside distractor lists |

Q298 lists "public goods" and "free rider problem" as two of the four sources of market failure and
then never returns to them.

**Module 11 — other zero-coverage items:**
- **Positive-externality remedy = subsidy.** Q295 establishes underproduction; nothing keys the
  remedy. The notes mark this ⭐.
- **The technology-spillover / patent asymmetry.** The notes are emphatic: "negative externality →
  **tax**. Standard positive externality → **subsidy**. Technology spillover → **patents** …
  **The reading explicitly asks you to distinguish these**." Zero questions.
- **Silicon Valley clustering**, **education/inoculations** as positive-externality examples: 0.
- **Moral hazard**: 0 — and the notes' flag (defined only in a figure caption, "possibly testable
  but undefined by this source") is never surfaced.
- **"Lemons problem"** by name: 0.

**Module 8 — economic vs. accounting profit: zero.**
The notes devote a section to it, and the whole "zero economic profit is not failure" idea depends
on it. Bank hits: `accounting profit` **0**, `implicit` **0**, `sunk` **0**, `explicit` 4 (all in
other contexts), `opportunity cost` 1 (Q211). Also zero: **Alfred Marshall** (whose use of Fulton
Fish Market is the framing for the whole Graddy reading).

**Module 9 — the "is monopoly bad?" material: zero.**
The notes give two objections and a full innovation debate. Bank hits: `equity` 0, `fairness` 0,
`innovation` 0, `railroad` 0, `Polaroid` 0, `Xerox` 0, `IBM` 0, "patents expire" 0. The notes even
flag which objection the source considers more serious (inefficiency) — untested.

**Module 7 — the course's own worked tables: zero.**
- **Clifford's FC = $10 table** (Q 0–6, VC 0/10/17/25/40/60/110, MC 10/7/8/15/20/50, and his worked
  averages ATC(6)=$20, AFC(2)=$5, AVC(4)=$10, and the Q=5 row where 12 + 2 = 14): **zero
  questions**, despite the notes explicitly flagging "🔗 **Connection:** the practice problem 'ABC
  LLC has a Fixed Cost of $10…' **is Clifford's exact table**."
- The graded **QR assignment anchors** ($75/day labor, VC = $375, TC = $1,300, MC = $45, and the five
  required calculations at Q = 5, 12, 15, 20, 12): **zero**.
- The ⚠️ **FC = $20 vs FC = $10 cross-contamination warning** itself: **zero** — and §3.3 shows the
  bank actively makes this hazard worse.

**Module 8/10 — problem-set numbers the notes preserved: zero.**
- `edbg` = TFC = **$4,000** and `edcf` = Loss = **$1,000** (Module 8 cost-curve area questions): 0.
- The MC-table item with profit-maximizing **Q = 14 units where MC = MR = $13**: 0.
- Module 10 **Diagram A** (MR=MC at Q=300, ATC reads between $18 and $20, the $18-is-ATC-minimum trap
  at Q≈350) and **Diagram B** (MR=MC at Q=400 units/week, P=$30, with 350 as the trap answer): 0.
  The notes spend a full section on these and on the "do not mix their numbers" rule.
- The `open-items.md` note that **two Module 8 answers were reported wrong but never identified**
  (shakiest candidates: graph-read ATC at q\*, and the MC table) — no question surfaces this.

**Module 10 — the toothbrush example** (the notes' running illustration for the whole module): 0.

**Module 6 — the graph engine uses a market the course never taught.**
`gsurplus` / `gceiling` use D-intercept $16, S-intercept $4, P\*=$10, Q\*=600, ceiling $7 — a clean,
internally consistent market, but **not the hats market** ($18/$2, P\*=$10, Q\*=4,000, $6 ceiling,
CS $16,000 → $20,000, PS → $4,000, DWL $8,000). The hats numbers appear only in text questions
(Q128–Q150). There is no diagram of the course's own canonical worked example.

**Module 5 — thin spots:** `luxury cars = elastic` 0 hits; income elasticity's superior/normal/
inferior classification gets 2 mentions across 4 `m5.other` questions; the pizza-and-wine income-
elasticity percentages 0. (The bank correctly does **not** teach the midpoint formula — 0 hits —
which is right, since the notes never introduce it. Good scope discipline there.)

---

## 6. Verdict: what to port, what to rewrite

### 6.1 Summary judgment

| Bucket | ~n | Action |
|---|---|---|
| **Content correct, key correct, worth keeping as a question** | ~300 | Port the *stem, correct answer and explanation*. **Rewrite all four option arrays.** |
| **Correct but should become a richer item type** | ~65 | The graph questions. Port the underlying fact; re-author as numeric-entry / click-on-graph / multi-part. |
| **Near-duplicates to collapse** | ~20 pairs | Merge into multi-part exercises (see §4.3). |
| **Off-syllabus (correct economics, not this course)** | ~11 | Q217, Q178, Q260–262, Q307–309, Q311–313. Keep as clearly-labeled "beyond the course" enrichment, or cut. |
| **Unverifiable source attributions** | ~10 of the 21 | De-attribute (drop "McGlasson says…") and keep the economics, or cut: Q044, Q071, Q089, Q175, Q187, Q190, Q194, Q195, Q218, Q232/Q255/Q323. |
| **Contestable keys needing rewrite** | 6 | Q072, Q189, Q215/Q212 pair, Q256, Q264, Q347. |
| **Cut outright** | 1 | **Q113.** |

### 6.2 The one thing that must be fixed before anything else

**Randomize option order.** Not at authoring time — at *render* time, seeded per question so a
student who revisits an item sees a stable layout, but with the stored `correctIndex` remapped.
Without this, every mastery number the new platform reports is a lie: 84.9% is achievable by
pressing B, and the legacy engine's 60%-accuracy flag threshold will therefore never fire.

Concretely, the port needs:
1. A render-time Fisher–Yates over `[0,1,2,3]` with the correct index tracked through the permutation.
2. **Distractor rewriting to equalize length.** Shuffling alone leaves the 61%/1.93× length tell
   intact. Every distractor needs to carry a reason clause the way the correct answer does — which
   is also better pedagogy, since a distractor that states *why* it's tempting is what a hint ladder
   and a "why not B?" explanation are built from.
3. Retire the "which is NOT" stems (Q011, Q036, Q105, Q188, Q231, Q266) in favor of multi-select,
   which is what they're actually trying to be.

### 6.3 Rough proportions

- **~76% port-with-option-rewrite** (~300 items): stems and explanations are genuinely good. The
  explanation strings in particular are a real asset — many already contain the seed of a worked
  solution ("Two routes to it. AFC = ATC − AVC = $12 − $9 = $3, so FC = $3 × 6 = $18. Or TC − VC =
  $72 − $54 = $18." — Q329). Those should become the step-by-step solutions in the new engine.
- **~17% re-author into richer item types** (~65 graph items): keys verified, format obsolete.
- **~5% cut or quarantine** (~22 items): off-syllabus, unverifiable attributions, Q113.
- **~2% rewrite for a contested key** (6 items).

### 6.4 New questions required regardless of porting

The port cannot ship without net-new content, because the gaps in §5.3 are not gaps in *quality*
but gaps in *existence*:

| Area | Needed | Priority |
|---|---|---|
| Public goods / free riders / common resources / tragedy of the commons (new topic ids `m11.pub`, `m11.cr`) | **~14** | **Highest** — an entire notes section with zero coverage |
| Positive externalities: subsidy remedy + the patent/tech-spillover exception (`m11.pos`) | ~6 | High — notes mark it ⭐ and "explicitly asks you to distinguish these" |
| Economic vs. accounting profit, explicit/implicit, sunk cost (`m8.econ`) | ~6 | High |
| Monopoly: equity objection, inefficiency objection, innovation debate (`m9.bad`) | ~7 | High |
| Clifford's FC = $10 table as an interactive multi-row exercise | ~8 | High — it is the course's actual practice problem |
| Module 7 QR anchors ($75/day, VC $375, TC $1,300, MC $45) | ~5 | Medium |
| Module 10 Diagram A/B graph reads (Q=300 ATC-just-above-$18; Q=400 P=$30 with 350 as trap) | ~6 | Medium |
| Module 8 area questions (edbg = $4,000, edcf = $1,000; MC table Q=14, MC=MR=$13) | ~4 | Medium |
| A `gsurplus`/`gceiling` variant drawn on the **hats** parameters ($18/$2, Q\*=4,000, $6 ceiling) | ~6 | Medium — the course's canonical example currently has no diagram |
| Thicken `m2.dq`, `m4.both`, `m6.ps`, `m10.cap` from 3 to ≥8 each | ~20 | Medium |
| Moral hazard, surfaced *as a flagged-undefined term* rather than as a fact | ~1 | Low but the notes ask for it |

That is roughly **80–90 new items** on top of the ~365 salvageable ones, landing the rebuilt bank
near 450 with materially better balance.

### 6.5 Things to carry forward deliberately

- **The five source-corrections the bank already handles well** (Q029, Q069/Q147 with `$5,000` as a
  distractor, Q123/Q124, Q186, Q179). Using the erroneous source figure *as a distractor* is exactly
  the right pattern — replicate it for the corrections that aren't yet covered (the Module 4
  quantity-supplied inconsistency, the Module 10 truncation, the Module 7 "$20 to $14" narration).
- **The `gmono` distractor design** (Q351 offers $34, the demand intercept, and $10, the MR=MC price)
  — these are the two errors the notes name as the standard traps. Best-designed item in the bank.
- **The three-step / four-step method questions** (Q079–Q081, Q239–Q241) map cleanly onto a Khan-style
  ordered-steps item type.
- **McGlasson's formatting rules** (Q051, Q052, Q056, Q059) — keep, but move out of the mastery
  engine into a separate "Exam conventions" checklist so they don't contaminate topic accuracy.

---

## Appendix: quick-reference defect list

| ID | Topic | Defect | Action |
|---|---|---|---|
| Q113 | m5.det | Fabricated "fifth determinant"; "sole supplier faces inelastic demand" is false | **Cut** |
| Q072 | m4.adj | Keys supply-side; notes and Q077 say buyers bid price up | **Rewrite / rekey to A** |
| Q189 | m8.char | "Easy entry = modest barriers" applied to PC; notes say "Free" | **Rewrite** |
| Q256 | m9.pd | Fulton fish keyed as price discrimination; Q221 keys same fact as imperfect information | **Cut** |
| Q264 | m10.def | Notes' own summary ("between the two extremes") supports distractor A | **Rewrite stem** |
| Q215 / Q212 | m8.shut | "Indifferent" vs "produce" at P = AVC | **Reconcile explanations** |
| Q347 | m8.read | $7 vs unlabeled min AVC $7.40; unreadable from graph | **Redraw `gpcloss`** |
| Q387 | m5.read | Steepness compared across panels with 5× different x-scales | **Redraw `gelastic`** |
| Q171 / Q331 | m7 | Verbatim duplicate question | **Merge** |
| Q303 | m11.neg | Three distractors start "Your"; answer identifiable by grammar | **Rewrite options** |
| Q327–Q330 | m7.read | Four consecutive single-read items off one graph | **Merge into multi-part** |
| Q166–Q168 | m7.avg | "Pizza Shack" invented, collides with course's "pizza shop" (FC=$20) | **Renumber to Clifford's table** |
| Q162 | m7.fv | "$80/barber" invented; course's labor figure is $75/day | **Rewrite to course figures** |
| Q260–Q262, Q307–Q309, Q311–Q313, Q217, Q178 | various | Off-syllabus | **Label as enrichment or cut** |
| Q044, Q071, Q089, Q175, Q187, Q190, Q194, Q195, Q218 | various | Unverifiable source attribution | **De-attribute or cut** |
| Q232, Q255, Q323 | m9 | Cite source errors not recorded in `source-corrections.md` | **Verify or cut** |
| **All 392** | — | 84.9% keyed to B; correct option 1.93× longer than distractors | **Shuffle at render + rewrite distractors** |
