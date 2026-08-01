/**
 * Unit 2 · How markets work — lesson articles.
 *
 * Modules 2 (Demand), 3 (Supply), 4 (Equilibrium & Disequilibrium).
 *
 * Sources, in priority order: the student's own notes (01-module-02, 02-module-03,
 * 03-module-04, reference/graphing-conventions.md, reference/source-corrections.md), then the
 * course reading (OpenStax Principles of Microeconomics, ch. 3 "Demand and Supply", 3.1-3.3),
 * then the legacy site's prose for the same modules, then docs/recon-pedagogy-gaps.md.
 *
 * Modules 3 and 4 are reconciled against the reading and the screencasts — the two supply
 * screencasts, and the four Module 4 ones (equilibrium, changes in demand, changes in supply,
 * changes in both). Where the two sources disagree, the lesson says so rather than picking:
 *   - the reading calls a supply decrease an "upward" shift and a demand increase an
 *     "upward" shift, which is exactly why her rule is right/left only (graphing-rules)
 *   - the reading's summary figure has four supply shifters, not her six: it adds natural
 *     conditions, folds regulation in with taxes, and drops number of producers and
 *     expectations (supply-shifts)
 *   - the equilibrium screencast has buyers bidding the price up out of a shortage, the
 *     reading has sellers posting a higher price; the item bank keys the screencast
 *     (disequilibrium)
 * And where a gap closes, the gap note goes. The simultaneous-changes screencast was once
 * recorded as never received; it turned up, so both-shift now carries her three worked cases
 * and her drawing rules (equal-magnitude shifts, four intersections, thicken the dot) instead
 * of a note about missing material.
 *
 * Pedagogy gaps built here rather than asserted:
 *   §1.1  the two-way read of a curve — why "right = increase" is forced, not a convention
 *         (graphing-rules), with the vertical read planted for Units 3 and 6
 *   §1.10 all four simultaneous-shift cases, derived from two facts (both-shift)
 *   §1.5  the profit chain named as a motivation, not a derivation, with a forward pointer
 *         to the firm's supply curve (supply-basics)
 *   T10, T11, T12 and the disequilibrium movement-vs-shift trap, each in place
 *
 * The lessons teach the corrected economics directly and no longer call out mistakes in the
 * source material as such.
 *
 * Every literal dollar sign is escaped (\$) because a bare $ opens a math span in emk.
 */

export const LESSONS = {

  /* ------------------------------------------------------------------------ *
   * 1 · Demand, and quantity demanded
   * ------------------------------------------------------------------------ */

  'demand-language': [
    { t: 'p', x: 'After this page you can take any sentence about a market and say whether it is about the whole demand curve or one point on it. You can also explain why the curve slopes down using the two effects the course names, and keep the income **effect** apart from income the **determinant** — which is a separate exam item.' },

    { t: 'h', x: 'Two words that are not the same' },
    { t: 'p', x: '**Demand** is the entire curve: the whole schedule of price-and-quantity pairs across a range of prices. **Quantity demanded** ($QD$) is one point on that curve, at one price.' },
    { t: 'p', x: 'The reading\'s definition has two halves, and both are load-bearing: demand is what consumers are **willing and able** to purchase at each price. Willingness comes from tastes and preferences — no want, no purchase, and to an economist a need and a want are the same thing. Ability comes from income: someone who cannot pay has no _effective_ demand, which is why the reading says a homeless person has no effective demand for shelter. Those two halves become the first and fourth determinants in the next lesson.' },
    { t: 'p', x: 'So "demand fell" and "quantity demanded fell" are two different claims, and only one of them involves the curve moving. This distinction is the backbone of the whole course. It comes back in Module 3 for supply, in Module 4 for equilibrium, and again every time a determinant appears.' },
    { t: 'key', x: 'Demand is the whole curve. Quantity demanded is one point on it. Everything else in this unit is bookkeeping on that difference.' },

    { t: 'h', x: 'The law of demand' },
    { t: 'p', x: 'Price up, quantity demanded down. Price down, quantity demanded up. The relationship is **inverse**, which is why the demand curve slopes **downward from left to right**. Put three prices $P_1$, $P_2$, $P_3$ on one curve $D_1$ and you get three points A, B, C — three quantities demanded, one demand.' },

    { t: 'h', x: 'Why the curve slopes down' },
    { t: 'p', x: 'The textbook names the law; the screencasts explain the mechanism, and it has two parts. Both operate **along a single curve**. **Substitution effect.** A good\'s own price rises, so buyers switch toward relatively cheaper alternatives and quantity demanded of the now-pricier good falls. The course example: the price of fish rises -> people buy chicken or beef instead -> $QD$ of fish falls.' },
    { t: 'p', x: '**Income effect.** A good\'s own price falls, so your _real_ purchasing power rises and the same money buys more. The price of fish falls -> your dollar stretches further -> $QD$ of fish rises.' },
    { t: 'key', x: 'Both effects are movements along one curve. Neither one ever shifts demand.' },

    { t: 'trap', x: 'The income **effect** is not the income **determinant**. The determinant means you literally have more dollars — a raise — and that shifts the whole curve. The effect means your existing dollars go further because a price fell, and that slides you along the curve. Same word, opposite verdict. McGlasson makes this distinction explicitly, which is the usual signal that she tests it.' },

    { t: 'h', x: 'Diagnose the sentence' },
    { t: 'p', x: 'The exam skill is reading a sentence and deciding which claim it makes. One question settles it: **whose price changed?**' },
    { t: 'table', head: ['Sentence', 'Whose price changed', 'Verdict'],
      rows: [
        ['"Demand for coffee fell after the price of coffee rose."', 'Coffee\'s own price', 'Wrong as written. **Quantity demanded** fell. The curve did not move.'],
        ['"The price of fish fell and people bought more fish."', 'Fish\'s own price', 'Movement along $D_1$. $QD$ rises.'],
        ['"A salmonella scare hit chicken."', 'Nobody\'s', 'Tastes and preferences. **Demand** falls — the curve shifts left.'],
        ['"Tablets got cheaper, so fewer laptops sold."', 'A related good\'s price', '**Demand** for laptops falls — the curve shifts left.'],
      ] },
    { t: 'exam', x: 'The repair is graded, not only the verdict. Write "quantity demanded fell", then say why: the good\'s own price changed, so this is a movement along $D_1$ and not a shift of it. Naming the mechanism is what earns the mark.' },

    { t: 'p', x: 'Row four is the one that catches people. A _related_ good\'s price is still a price — but it is not **this** good\'s own price, so it shifts **this** good\'s curve. Two-market tracing, two lessons from here, is built entirely on that.' },

    { t: 'widget', id: 'shift-move' },
  ],

  /* ------------------------------------------------------------------------ *
   * 2 · What moves demand
   * ------------------------------------------------------------------------ */

  'demand-shifts': [
    { t: 'p', x: 'After this page you can hear any scenario, name the determinant it changes, and say whether the curve moves or you move along it — without hesitating over the cases where a price changed but not the good\'s own price.' },

    { t: 'h', x: 'The test that settles every question' },
    { t: 'p', x: 'The chapter names this confusion — a shift of a curve mistaken for a movement along it — as a common mistake in applying the whole demand-and-supply framework, and gives it a page of its own. The fix is one question asked before anything else: **whose price changed?**' },
    { t: 'key', x: 'Own price -> movement along the curve -> say "quantity demanded". Anything else, including a related good\'s price -> shift of the whole curve -> say "demand".' },
    { t: 'p', x: 'Notice what the determinant list below leaves out: the good\'s own price. That omission is deliberate and it is the entire point of the list.' },

    { t: 'h', x: 'The determinants, in the order the course gives them' },
    { t: 'list', ordered: true, x: [
      '**Tastes and preferences.** Favourable change shifts demand right, unfavourable shifts it left. Chicken consumption rose while beef fell, 1980–2014. A health report on vitamin C raises demand for orange juice. A salmonella scare cuts demand for chicken.',
      '**Number of consumers.** More buyers in the market -> right. Fewer -> left. COVID guidelines pushed people out of the market for public transport -> left.',
      '**Size and composition of the population.** An aging population raises demand for hearing aids and nursing homes.',
      '**Income.** Direction depends on the kind of good — normal or inferior. See below.',
      '**Prices of related goods.** Substitutes and complements. See below.',
      '**Expectations** about future prices or conditions. A hurricane forecast raises demand for batteries and bottled water **today**. Expecting a sale makes you wait, so demand falls today.',
    ] },
    { t: 'exam', x: 'The count is contested. The notes list six with "number of consumers" and "size/composition of population" as separate items; the legacy site lists five and merges those two, explaining the merge as McGlasson folding substitutes and complements into one heading. The two explanations are not compatible. Learn the union of the two lists, and if you are asked for exactly six by name, use the instructor\'s spoken list over the book\'s numbering.' },

    { t: 'h', x: 'Income: normal or inferior' },
    { t: 'table', head: ['Kind of good', 'Income rises', 'Course examples'],
      rows: [
        ['**Normal**', 'Demand rises — shifts **right**', 'Most goods. Cars, chicken.'],
        ['**Inferior**', 'Demand falls — shifts **left**', 'Generic groceries, used cars, apartment rentals.'],
      ] },

    { t: 'h', x: 'Related goods: substitutes and complements' },
    { t: 'table', head: ['Relationship', 'Their price rises', 'Course examples'],
      rows: [
        ['**Substitutes** — used in place of each other', 'Demand for your good **rises** (right)', 'Coffee and tea. New and used cars. Tablets got cheaper, so demand for laptops fell.'],
        ['**Complements** — used together', 'Demand for your good **falls** (left)', 'Gas and SUVs. Golf balls and clubs. Coffee and cream.'],
      ] },
    { t: 'trap', x: 'A related good\'s price feels like "a price changed, so it must be a movement". It is not. The only price that moves you along a demand curve is the price on that graph\'s own vertical axis. Every other price in the world is a determinant of that curve\'s position.' },

    { t: 'p', x: '**On expectations, do not drop the word "expect."** An expected future price is a different variable from the current price on the vertical axis, so an expected rise shifts demand **right today**. Whether the expectation turns out to be correct is irrelevant — you already acted on it. McGlasson ties this to financial markets, where expectations drive most of what happens.' },


    { t: 'p', x: 'On a graph, a shift is a whole new curve — $D_1$ becomes $D_2$ — while a movement is a new point on the same $D_1$. Right is an increase and left is a decrease, judged by where the curve sits on the **quantity** axis. The lesson on graphing rules shows why that has to be the rule rather than a grading preference.' },

    { t: 'widget', id: 'det-sorter' },
  ],

  /* ------------------------------------------------------------------------ *
   * 3 · Tracing a change into a second market
   * ------------------------------------------------------------------------ */

  'two-market': [
    { t: 'p', x: 'After this page you can take a price change in one market and produce the two-panel answer the assignments require: a movement where the price actually changed, and a shift in the market it feeds into.' },

    { t: 'h', x: 'Why the answer is two graphs' },
    { t: 'p', x: 'When a price change in one market affects another, one diagram cannot hold the answer, because the same event is a movement in one place and a shift in the other. Drawing both in one set of axes is the standard way this question gets lost.' },
    { t: 'key', x: 'Start in the market where the own price actually changed and show a **movement along** the curve there. Then trace the consequence into the target market, where it lands as a **shift**.' },
    { t: 'p', x: 'The full version McGlasson teaches has three moves: name the determinant, check whose price changed, then run the two markets. Naming the determinant out loud is not optional — it is the step that tells you which curve in the second panel moves.' },

    { t: 'h', x: 'Worked: new car prices rise' },
    { t: 'chain', x: ['price of new cars rises', '$QD$ of new cars falls — movement along $D_1$', 'buyers look at the substitute', 'demand for used cars rises', '$D_1$ -> $D_2$, right'] },
    { t: 'example', title: 'New cars, then used cars', x: 'Panel one is the new-car market: the price rose, so you slide up $D_1$ from A to B and quantity demanded falls. Nothing shifts. Panel two is the used-car market: used cars are a **substitute**, the substitute\'s price went up, so demand shifts **right** from $D_1$ to $D_2$, raising both $P*$ and $Q*$. The used-car price never changed on its own — that is precisely why its curve is the one that moved.' },

    { t: 'example', title: 'Free community-college tuition, then textbooks', x: 'Tuition is the **price of courses**, and textbooks are a **complement** to courses. Tuition falls -> $QD$ of courses rises, a movement from A to B in the course market -> more courses are taken -> demand for textbooks shifts **right**. The textbook market shifts because the price that fell was tuition, not the price of textbooks.' },

    { t: 'example', title: 'The graded assignment: PG&E rates and home solar', x: 'PG&E raises electricity rates. Determinant: **price of a related good — a substitute**. Grid electricity price rises -> $QD$ of grid electricity falls, a movement along $D_1$ in the electricity panel -> consumers move toward the substitute -> demand for home solar panels and battery storage shifts **right**, $D_1$ to $D_2$, in the solar panel. Two markets side by side, four-step written explanation, submitted longhand on paper.' },

    { t: 'exam', x: 'Both panels are graded as graphs in their own right. Label both axes on **each** panel, name every curve ($D_1$, $D_2$) on **each** panel, and attach the cause-and-effect chain in writing. A correct pair of diagrams with no written chain is what she calls a "gray area" and it does not earn full marks.' },

    { t: 'trap', x: 'The tempting shortcut is to draw one graph and put both the movement and the shift on it. It cannot be right: the movement belongs to the good whose price changed, and the shift belongs to a different good. If your answer has one set of axes, you have merged two markets that have different goods on the horizontal axis.' },

    { t: 'h', x: 'The rest of the course\'s demand cases' },
    { t: 'table', head: ['Scenario', 'Determinant', 'Result'],
      rows: [
        ['Pandemic closes gyms -> home exercise equipment', 'Tastes and preferences', 'Shift **right**. The equipment\'s price never changed, yet at that same price people buy more — which is what a rightward shift means.'],
        ['COVID guidelines -> public transport', 'Number of consumers', 'Shift **left**. McGlasson allows tastes and preferences as defensible here too.'],
        ['Consumer income rises -> cars', 'Income, normal good', 'Shift **right**.'],
        ['Consumers **expect** car prices to rise -> cars today', 'Expectations', 'Shift **right today**.'],
        ['Price of fish falls -> fish', '_None — own price_', 'Movement along $D_1$. $QD$ rises. No second market.'],
      ] },
    { t: 'p', x: 'The last row is the control case. If the only price that changed is the price on the axis you are drawing, there is no second market and no shift — one graph, one movement, done.' },

    { t: 'widget', id: 'two-market' },
  ],

  /* ------------------------------------------------------------------------ *
   * 4 · Supply and the profit chain
   * ------------------------------------------------------------------------ */

  'supply-basics': [
    { t: 'p', x: 'After this page you can state the law of supply the way McGlasson wants it stated — causally, not as a correlation — and write out the chain that explains it. The chain is the single most reused thing in the module: it drives every determinant, every equilibrium shift, and the producer side of every shortage and surplus.' },

    { t: 'h', x: 'The law of supply' },
    { t: 'p', x: 'As price rises, quantity supplied rises. The relationship is **positive**, so the supply curve slopes **upward from left to right** — the mirror of demand.' },
    { t: 'key', x: 'Positive **and causal**. A price rise actively leads to a rise in quantity supplied; it does not merely move alongside it. She wants that causal phrasing in your written answers.' },

    { t: 'p', x: 'Both sources attach the same clause to the law, and it is the easiest thing on the page to skim past: the law holds **only with every other variable that affects supply held constant**. The reading names the assumption — **ceteris paribus**, "other things being equal" — and states it strictly. A supply curve is a relationship between two variables and only two: quantity on the horizontal axis, price on the vertical, everything else pinned. The law of demand carries the identical clause.' },
    { t: 'p', x: 'That assumption is what makes the next lesson possible rather than what limits it. When several things change at once — the price rises _and_ wages rise — you take them one at a time, holding the rest still, and combine the results at the end. Two effects, analysed separately, then added.' },

    { t: 'h', x: 'Supply and quantity supplied' },
    { t: 'p', x: 'Same structure as demand. **Supply** is the entire curve — the whole price-quantity relationship. **Quantity supplied** ($QS$) is one point on it at one price.' },
    { t: 'p', x: 'The reading\'s two definitions are worth putting side by side, because they are **not** symmetric. Demand is what a consumer is willing **and able** to purchase at each price — ability to pay is written into it, which is what makes demand _effective_ demand. Supply is only what a producer is **willing to supply** at each price; there is no matching ability clause. And from this side of the market, **price** is what the producer _receives_ for selling one unit.' },
    { t: 'p', x: 'Terminology: she uses **producers**, **suppliers**, **firms** and **businesses** interchangeably. A quiz may swap between them mid-question; they all mean the same thing.' },

    { t: 'h', x: 'The chain that explains the slope' },
    { t: 'chain', x: ['price or cost changes', '$TR$ (= $P times Q$) or $TC$ changes', 'profit (= $TR$ − $TC$) changes', 'incentive to produce changes', '$QS$ or supply changes'] },
    { t: 'key', x: 'Memorise this chain verbatim. Every supply question in the course is an instance of it, and she expects it written out rather than summarised.' },
    { t: 'exam', x: 'If you are asked to **explain** the upward slope rather than describe it, "because of the law of supply" restates the question and earns nothing. Write the chain: price rises -> $TR$ rises -> profit rises -> the incentive to produce rises -> quantity supplied rises. Then run it backwards for a price fall.' },

    { t: 'example', title: 'Gasoline: one curve, two points', x: 'At \\$1.00 a gallon suppliers offer **500 million gallons**. At \\$2.20 a gallon they offer **720 million**. The higher price makes expanding output more profitable, so quantity supplied rises. Only the own price changed, which means these are two points on **one** curve — a movement, not a shift.' },
    { t: 'p', x: 'Read that example twice. Nothing about the firms changed between the two rows: not their costs, not their number, not their technology. The only thing that moved is the price on the vertical axis, so the only thing that can have happened is a slide along $S_1$.' },

    { t: 'h', x: 'What "supply more" actually consists of' },
    { t: 'p', x: 'The chain says the firm wants more output. The reading says what wanting more output looks like on the ground. When the price of gasoline rises, profit-seeking firms expand exploration for oil reserves, drill for more oil, invest in more pipelines and tankers to move crude to the refineries, build new refineries, buy additional trucks to ship gasoline to stations, and open more stations or keep the ones they have open longer hours.' },
    { t: 'p', x: 'That list is worth a second look, because it holds two different kinds of thing: getting more out of the plant you already have — longer hours — and building plant that does not exist yet. Both are "quantity supplied rose". Unit 5 is about the **short run**, where the plant you have is the plant you have, so only the first kind is available there; a new refinery is the long-run version of the same response.' },

    { t: 'h', x: 'What one point on the curve means' },
    { t: 'p', x: 'Read the curve the other way — pick a quantity, go up to the curve — and the reading tells you what you have found: the **minimum price a firm will accept** to produce that quantity. It splits that price into two parts. First, the cost of producing the unit at the margin: for a pizza, the dough, sauce, cheese and pepperoni, plus the oven, the shop rent and the wages. Second, the profit margin the firm wants, which depends on what margins are normal in that line of business. Add the two and you have the price the firm will set.' },
    { t: 'p', x: 'Keep this. It is why a cost increase moves the curve **by the size of the cost increase** in the next lesson, and it is where producer surplus comes from in Unit 4.' },

    { t: 'p', x: '_Beyond the course._ The chain is a **motivation**, not a derivation. It tells you the firm wants to make more at a higher price; it does not tell you how much more, or why the incentive ever runs out rather than producing without limit. Unit 6 answers that from the cost curves: a price taker produces where $MR = MC$, so its supply curve **is** its marginal-cost curve above minimum $AVC$. Both answers are correct. The chain is the one McGlasson grades.' },

    { t: 'widget', id: 'shift-move' },
  ],

  /* ------------------------------------------------------------------------ *
   * 5 · The six supply determinants
   * ------------------------------------------------------------------------ */

  'supply-shifts': [
    { t: 'p', x: 'After this page you can name the six determinants in the instructor\'s order, run any scenario through the profit chain to get the direction, and avoid the shift-direction illusion that costs the most marks on supply graphs.' },

    { t: 'h', x: 'The six, in her order' },
    { t: 'table', head: ['#', 'Determinant', 'The chain', 'Shift'],
      rows: [
        ['1', 'Price of resources / inputs / factors of production (labour, materials, capital, land)', 'Computer-chip price rises in the EV market -> $TC$ up -> profit down -> incentive down', '**Left**'],
        ['2', 'Number of producers', 'GM and Ford enter the EV market -> more firms offering output at every price', '**Right**'],
        ['3', 'Technology', 'Per-unit cost falls -> per-unit profit rises at the same market price', '**Right**'],
        ['4', 'Taxes', 'Oil heavily taxed -> cost per unit up -> profit down', '**Left**'],
        ['5', 'Subsidies', 'Wind-energy subsidy -> cost per unit down -> profit up', '**Right**'],
        ['6', 'Expectations about future prices', 'Gas-car makers expect a future price drop -> expect lower future revenue -> produce more **now**, while the price is still high', '**Right today**'],
      ] },
    { t: 'p', x: 'Four of the six run through **cost** — 1, 3, 4 and 5 — which is why the chain looks the same every time. The other two do not, and knowing which is which stops you inventing a step. **Number of producers** has no cost box at all: her flowchart for it is two boxes long — more producers, therefore more supplied at every price. **Expectations** goes through the _revenue_ side instead: expected price, expected revenue, expected profit.' },

    { t: 'h', x: 'Why a technology ever gets adopted' },
    { t: 'p', x: 'She draws a line the word "technology" hides. **Not all invention becomes innovation.** An invention has merely been worked out; an innovation is a technology that actually gets introduced into the marketplace. What decides which inventions cross that line is the promise of profit, and that promise is a promise about **per-unit cost**. A firm does not adopt a technology, however clever, that it does not expect to pay.' },
    { t: 'example', title: 'Technology, with her numbers', x: 'Before: 100 units an hour at \\$100 of total cost is **\\$1 per unit**. New technology lets you make 200 units an hour for the same \\$100, so cost falls to **\\$0.50 per unit**. The market price has not moved, so the margin on every unit doubles. Profit per unit up -> incentive up -> supply shifts right, $S_1$ to $S_2$.' },
    { t: 'p', x: 'Two things she says about that example. She **assumes the technology is free**, so its own cost never enters the \\$0.50 — which is exactly the comparison a real adoption decision turns on. And the advantage is **temporary**: while rivals still make units for \\$1 and you make them for \\$0.50 you earn a higher-than-average rate of profit, and you keep earning it until other firms decide they want to be in your market. That is determinant 2 arriving later as a consequence of determinant 3 — a second event, analysed separately, not part of this shift.' },

    { t: 'h', x: 'One event, one step' },
    { t: 'p', x: 'She stops her own EV answer in the middle on purpose. GM and Ford enter, so supply increases — and the obvious next thought is that all those new vehicles will push the price down. Her reply is that this is absolutely true, and that we are not there yet. The question asked what happens to supply. Entry increases supply; the price consequence is the **next** event.' },
    { t: 'p', x: 'The reading turns that discipline into a rule, and names the failure it prevents as a common mistake in applying the whole model: **a shift in one curve never shifts the other curve.** It causes a **movement along** the other curve. The reading walks a student through the error — a drought shifts supply left, so price rises, so supply shifts back right, so demand shifts left — and shows that only the first step is right, because a price change never shifts either curve. Its own advice: keep the timeline straight. What happens first, what happens next, what is cause and what is effect.' },
    { t: 'key', x: 'Answer the event you were given. If your answer contains a second shift caused by the first shift\'s price change, delete it.' },

    { t: 'h', x: 'Taxes and subsidies, per unit' },
    { t: 'key', x: 'Taxes and subsidies are mirror images, and both produce **parallel shifts** — same slope, different intercept. A tax adds to cost per unit and moves $S_1$ left; a subsidy subtracts from cost per unit and moves it right.' },
    { t: 'example', title: 'Her arithmetic, on one unit', x: 'Take a unit that costs the firm \\$1.00 to make. A per-unit **tax** of five cents makes it \\$1.05 — the cost of production plus the tax. A per-unit **subsidy** of five cents makes it \\$0.95, because the government is paying part of the bill. Same size, opposite sign, and neither one touches the slope.' },
    { t: 'p', x: 'Her account of why a subsidy exists at all: in theory, because production is not profitable without it. If a unit costs \\$1.00 to make and the product is only worth making at \\$0.95, the five cents is what brings it into existence. **In practice** she is blunt that this is not mostly what subsidies do — the largest go to oil and to agriculture, and within agriculture to very large farms rather than to small Midwest farmers, and some agricultural subsidies pay firms for _not_ producing. Her oil **tax** example is hypothetical for the same reason: oil is subsidised in reality, not taxed.' },
    { t: 'p', x: 'The reading is slightly broader than she is on what counts. It treats a direct payment **or a reduction in the firm\'s taxes** as a subsidy, as long as the firm does something specified in return — so a tax break is a subsidy, not only a cheque per unit. Its tax example is the roughly \\$8 billion a year collected from alcohol producers, with the general principle that **businesses treat taxes as costs**.' },
    { t: 'p', x: 'Determinant 6 has a notational habit worth copying: she puts the word **expected** in front of every term. Expected total revenue = expected price × expected quantity; expected profit = expected total revenue − expected total cost. None of those numbers exists yet, and dropping the word invites you to treat next year\'s price as though it were the one on the axis. She adds one caveat: there is no guarantee the firm _can_ produce more today. The determinant is about the incentive, not the capacity.' },
    { t: 'p', x: 'Determinant 6 also reads backwards until you run the chain: expecting a _lower_ price later is a reason to sell _more_ now, while the price is still high, so supply increases **today**.' },

    { t: 'h', x: 'The textbook\'s list is a different list' },
    { t: 'p', x: 'The reading has its own summary figure of what shifts supply, and it does not match hers. It groups the shifters into **four**, and the mismatch runs in both directions.' },
    { t: 'table', head: ['The reading\'s four', 'Its increase case', 'On her six?'],
      rows: [
        ['Natural conditions for production', 'Favourable weather', '**No** — she has no weather item'],
        ['Input prices', 'A fall in input prices', 'Yes, determinant 1'],
        ['Technology', 'Improved technology', 'Yes, determinant 3'],
        ['Product taxes and regulations', 'Lower taxes, cheaper regulation', 'Her 4 and 5, plus regulation'],
      ] },
    { t: 'p', x: 'So the reading **adds** natural conditions, folds regulation in with taxes, and **omits** two of hers outright: number of producers and expectations. Learn the union of the two lists. Revise only the book\'s four and you are missing two determinants she names; revise only her six and you have no answer when a drought turns up.' },
    { t: 'exam', x: 'This settles a discrepancy the course leaves open. The Module 4 equilibrium screencast reviews the determinants and its supply list includes **government regulation**, which is not in her canonical six from this module — and the reading has regulation too, filed as a cost: rules requiring a cleaner environment or a safer workplace are money the firm has to spend. The seventh item is not a slip. Name it when a scenario calls for it.' },
    { t: 'p', x: 'The reading also files the whole subject differently. Instead of a numbered list it organises around **cost of production and profit** — costs fall, profit rises, firms supply more at every price, the curve shifts right — which is her chain with the boxes drawn in a different order. Same content, different filing system.' },
    { t: 'p', x: '**Neither list is closed.** Any production-cost factor qualifies, including ones that appear on nobody\'s list — advertising costs, for instance. Do not reject a valid determinant because it is not one of the six words.' },

    { t: 'h', x: 'The reading\'s worked cases' },
    { t: 'example', title: 'Steel, and the supply of cars', x: 'On the original curve $S_0$, \\$20,000 a car brings out 18 million cars and \\$22,000 brings out 20 million. That pair is a **movement along** $S_0$ — the price moved, nothing else. Now steel gets more expensive. At the same \\$20,000 the quantity supplied falls to 16.5 million, on a new curve $S_1$ to the **left**. Cheaper steel instead raises it to 19.8 million, on $S_2$ to the **right**. One price, three quantities: that is what "at every price" means.' },
    { t: 'example', title: 'Cheese, and the price of a pizza', x: 'The reading works a cost increase from the seller\'s side. A point on the supply curve is the minimum price the shop will accept for that quantity. Cheese then rises by 75 cents a pizza. The shop wants 75 cents more for that same quantity, so the new curve passes through a point exactly 75 cents above the old one. A per-unit cost increase moves the curve **by the size of the cost increase**.' },
    { t: 'list', x: [
      '**Green Revolution seeds** — improved wheat and rice bred from the 1960s. By the early 1990s more than two-thirds of the wheat and rice grown in low-income countries used them, at twice the harvest per acre. Technology, so supply right.',
      '**The Manchurian Plain drought, 2014** — the region grows most of China\'s wheat, corn and soybeans, and had its worst drought in 50 years. Natural conditions, so supply left.',
      '**Good weather for salmon, 2015** — heavy rain, cooler water, calm seas, so more fishing days. Natural conditions, so supply right. The Module 4 lesson works this one through to the new equilibrium.',
    ] },

    { t: 'trap', x: '"An increase shifts the curve up" works for demand and then fails for supply. A subsidy to solar-panel makers **increases** supply, and that shift is **down and to the right** — a lower price is now acceptable for any given quantity. Judge direction on the **quantity** axis only. She hammers this twice, once for computer chips and once for oil taxes, which is a signal she tests it.' },

    { t: 'h', x: 'Worked: the graded assignment' },
    { t: 'example', title: 'Cooling hardware and AI cloud computing', x: 'The market price of high-end liquid-cooling systems and advanced power units — inputs to AI cloud computing — drops 30%. Determinant: **price of resources and inputs**. Two panels: the input market on the left, where the price falls from $P_1$ to $P_2$; the AI cloud computing market on the right, where supply shifts right from $S_1$ to $S_2$. Because it is an input-cost change and not a change in the price of cloud computing itself, it is a shift of the whole curve, not a movement along it.' },
    { t: 'chain', x: ['input price falls 30%', '$TC$ of production falls', 'profit (= $TR$ − $TC$) rises at every price', 'incentive to produce rises', 'supply increases, $S_1$ -> $S_2$'] },

    { t: 'widget', id: 'det-sorter' },
  ],

  /* ------------------------------------------------------------------------ *
   * 6 · Drawing a graph that earns full marks
   * ------------------------------------------------------------------------ */

  'graphing-rules': [
    { t: 'p', x: 'After this page you can draw a shift diagram that loses no formatting marks, and you can say **why** the direction rule is what it is — which is the difference between remembering it and reconstructing it under pressure.' },

    { t: 'h', x: 'Right is an increase. Left is a decrease.' },
    { t: 'p', x: 'Judge the direction by where the curve lands on the **horizontal (quantity) axis**, never by how high it looks on the price axis. That single sentence is the rule as the course states it.' },
    { t: 'key', x: 'The vocabulary is part of the rule. For a sloped curve there are exactly two words: **right** and **left**. Not in or out, not up or down. Say "supply decreased, a shift left", and the direction of your answer cannot be misread.' },
    { t: 'p', x: 'Her own argument for why left has to be the decrease: keep sliding a curve left and the quantities it describes head toward zero and then past it, into a negative range we never draw, because these diagrams only ever use the north-east quadrant. Left is the direction of less. It does not matter if that feels counter-intuitive on the page — the two words are what get graded.' },

    { t: 'h', x: 'Why the rule is "right" and not "up"' },
    { t: 'p', x: 'This reads like an arbitrary grading preference. It is not — it is forced by what a demand curve is. Every shift can be read two ways, and both readings describe the same shift.' },
    { t: 'p', x: '**Horizontally, at a fixed price.** _How much more do they want at this same price?_ In the hats market, demand runs from a \\$18 price intercept through $P*$ = \\$10 at $Q*$ = 4,000. An increase in demand means that at the unchanged price of \\$10, buyers now want **6,000** hats instead of 4,000. Further right.' },
    { t: 'p', x: '**Vertically, at a fixed quantity.** _What is the most they would pay for this same quantity?_ The same increase means that at $Q$ = 4,000, buyers are now willing to pay up to **\\$14** instead of \\$10. Further up.' },
    { t: 'key', x: 'Demand is defined as quantity as a function of price, so the horizontal read is the one that matches the definition. And only the horizontal read survives both curves: an increase in **demand** is right _and up_, but an increase in **supply** is right _and down_. "Up = increase" gives the wrong answer for supply. "Right" is the only rule that works for both.' },
    { t: 'p', x: 'Keep the vertical read. It is not a curiosity. Unit 4 asks you to read the demand curve **in reverse** to get willingness to pay, and to read supply in reverse for the minimum price a seller will accept — both are the vertical read. Unit 7 draws the social-cost curve **above** private supply, which is a purely vertical statement about one quantity. Learn it once here and those two are recall rather than new work.' },

    { t: 'trap', x: 'A decreased supply curve sits visibly **higher** on the price axis than the original. A student reading the price axis calls that an increase and loses the question. Put your finger on one price, slide across to each curve, and compare the two quantities. That comparison never lies.' },
    { t: 'p', x: 'The reading is where that trap gets set, because it uses the banned words itself and uses them inconsistently. A cost increase, it says, produces an **upward** — or leftward — shift of supply, and its figure caption has the supply curve shifting upward to a new price level. Five pages earlier in the same chapter, a rise in income produces an **upward** — or rightward — shift of demand. Same word, opposite verdicts: on supply it means a decrease, on demand an increase.' },
    { t: 'key', x: 'Both of the reading\'s "upward"s are correct about the picture and useless as directions. Its own parenthesis is the usable half. Read the book\'s upward shifts, then write left or right.' },

    { t: 'h', x: 'McGlasson\'s non-negotiables' },
    { t: 'list', ordered: true, x: [
      '**Label both axes.** Price on the vertical, quantity on the horizontal. Always, on every panel.',
      '**Label every curve by name** — $S_1$, $S_2$, $D_1$, $D_2$ — so the direction of a shift is unambiguous **without relying on arrows**.',
      '**Always attach the cause-and-effect flowchart or written explanation.** A graph on its own is treated as incomplete.',
      '**Handwritten, longhand, on paper** for the QR assignments. A digital version is a model to copy from, not a submission.',
    ] },
    { t: 'exam', x: 'She has a name for an unexplained graph: a **"gray area."** The economics being right does not rescue it. Attach the chain in words — determinant named, cost or revenue effect, profit effect, direction of the shift, new $P*$ and $Q*$ — every time, even when the diagram looks self-evident to you.' },
    { t: 'p', x: 'The handwriting rule has a reason attached, and it is about detail rather than nostalgia. Her hand-drawn answers carry $S_1$, $D_1$, $P*_1$, $P*_2$, $Q*_1$, $Q*_2$ and the arrows; the electronically generated ones she receives look neater and are routinely missing pieces of exactly that. Her summary is that it is far easier to include all of the detail by hand — so if you do work digitally, audit the diagram against the list above before submitting it, because tidiness is not what is being marked.' },
    { t: 'p', x: 'And the flowchart is a **sequence**, not a bag. Cause and effect has an order, so a list of true statements in no particular order is not the answer: technology affects per-unit cost, per-unit cost affects profit, profit is the incentive, the incentive is what moves supply. Written in that order it is an argument, and an argument is what she says the economics is — a good one, or a gray area.' },
    { t: 'p', x: 'Price on the vertical axis is worth one deliberate look, because it is backwards. Price is the variable doing the causing, and in mathematics the causing variable goes on the horizontal. The reading flags the reversal and does not defend it beyond noting that economics is not mathematics. Both curves use the same two axes that way, which is precisely what lets demand and supply be drawn on one diagram.' },

    { t: 'h', x: 'Set the graph up before you read the question' },
    { t: 'p', x: 'Her working procedure, which she narrates every time: draw and label the whole diagram — both axes, one curve named $S_1$ — **before** looking at what is being asked. It takes a couple of seconds, and then the labelling cannot be the thing you forget under pressure. Her test for whether the labels are done: an unlabelled diagram is not a graph, it is a sketch, and she will not read it.' },
    { t: 'p', x: 'Then read the question, and only then decide which way anything moves. She also says the practical reason to keep drawing them: the graphs get faster with repetition until the set-up is muscle memory, and a set-up you do without thinking is a set-up you do not get wrong under time pressure.' },
    { t: 'trap', x: 'She demonstrates the failure rather than describing it: a diagram with two curves and no labels on it. Which one was the starting curve? Did it shift right, or was the right-hand one there first and the shift was leftward? Nothing on the page answers either question. Her verdict is that you can understand perfectly what happened and still **reach the wrong conclusion from your own diagram** if you did not label as you went — and that an unlabelled drawing is not quite a graph.' },

    { t: 'h', x: 'Subscript notation' },
    { t: 'table', head: ['Symbol', 'Meaning'],
      rows: [
        ['$S_1$ / $S_2$', 'Original and new supply curves'],
        ['$D_1$ / $D_2$', 'Original and new demand curves'],
        ['$E_1$ / $E_2$', 'Original and new equilibrium points'],
        ['$P_1$ / $P_2$, $Q_1$ / $Q_2$', 'Original and new price and quantity'],
        ['$P*$ / $Q*$', 'Equilibrium price and quantity — sometimes written with a bar instead'],
      ] },
    { t: 'p', x: 'The subscripts mark **where you started and where you ended up**, and nothing else. $P_1$ is your starting price wherever it sits — it can be the higher of the two on the axis, or the lower, or close to the origin. A reader looking at $P_1$ and $P_2$ learns the order of events, not which number is bigger. Same for $Q$, and same for the curves.' },

    { t: 'p', x: 'The QR page format is graded as well: name, course and date header; the question restated in italics; line-by-line work shown; **answers underlined**; labelled, colour-coded graphs; and the written explanation in your own plain voice.' },

    { t: 'widget', id: 'shift-move' },
  ],

  /* ------------------------------------------------------------------------ *
   * 7 · Equilibrium
   * ------------------------------------------------------------------------ */

  'equilibrium': [
    { t: 'p', x: 'After this page you can define equilibrium in the exact vocabulary the instructor requires, find it on a diagram, and avoid the one phrasing she rules out by name.' },

    { t: 'h', x: 'What equilibrium is' },
    { t: 'p', x: 'Equilibrium is the single point where **quantity demanded equals quantity supplied**: $QD = QS$. It is written $P*$ and $Q*$, sometimes with a bar over each instead of a star.' },
    { t: 'key', x: 'Never say "demand equals supply." Demand and supply are entire curves — whole sets of price-and-quantity pairs. Only the two **quantities** can be equal, and only at one point.' },
    { t: 'exam', x: 'This is a wording requirement, not a nicety. "Demand equals supply" is marked wrong even when the diagram beside it is correct. Write: _at $P*$, quantity demanded equals quantity supplied._' },

    { t: 'p', x: 'The equilibrium price is also called the **market-clearing price**: sellers sell everything they want to sell at that price, buyers buy everything they want to buy, nothing is left on the shelf and nobody is turned away.' },

    { t: 'h', x: 'Why that price and no other' },
    { t: 'p', x: 'The screencast defines equilibrium by what it does rather than by where it sits: it is the price that is **stable**, the one with no tendency to change, because it is where willingness to buy coincides with willingness to sell. Every other price has a reason to move, which is the next lesson.' },
    { t: 'example', title: 'Her three-price schedule', x: 'A market where \\$1 brings out 1 unit and buyers want 5; \\$3 brings out 3 and buyers want 3; \\$5 brings out 5 and buyers want 1. Equilibrium is \\$3 and 3 units, and you can find it in the table without drawing anything — look for the row where the two quantities match. Plotting the same six numbers puts the crossing point in the same place.' },
    { t: 'p', x: 'She makes a point of how that schedule was built: you can invent **any** numbers you like for a demand schedule as long as they obey one rule — as price goes up, quantity demanded must come down — and any numbers for supply as long as price and quantity supplied rise together. Everything else about the example is free. That is worth knowing when you are making up your own practice questions.' },

    { t: 'example', title: 'The hats market', x: 'Demand has a price intercept of \\$18, supply has a price intercept of \\$2, and the two cross at $P*$ = **\\$10** with $Q*$ = **4,000 hats**. At \\$10, hat buyers want 4,000 and hat sellers offer 4,000. At any other price those two numbers differ.' },
    { t: 'example', title: 'The chocolate-bar market', x: 'The market used through the Module 4 screencasts clears at $P*$ = **\\$1.20** with $Q*$ = **300 bars**. Both schedules run 250 units per dollar, so the diagram is symmetric: at \\$1.60, $QD$ = 200 and $QS$ = 400; at \\$0.80, $QD$ = 400 and $QS$ = 200. Those are the numbers the next lesson works with.' },
    { t: 'example', title: 'Gasoline', x: 'The textbook market — the same one whose supply schedule gave 500 million gallons at \\$1.00 — clears at **\\$1.40 a gallon and 600 million gallons**.' },

    { t: 'p', x: 'A market is **more often out of equilibrium than in it**, and equilibrium itself is constantly moving as demand and supply change. A given $P_1$ / $Q_1$ pair holds only for one set of market conditions; change the conditions and there is a new pair.' },
    { t: 'p', x: 'The equilibrium price also does not have to be the price you currently observe. Chocolate bars can be selling at \\$2.00 or at \\$0.40. The theory says the market returns to \\$1.20, not that it is there now — which is the whole subject of the next lesson.' },

    { t: 'trap', x: 'In the schedule above both $P*$ and $Q*$ come out to **3**, and she flags it herself: that is a coincidence of the numbers she chose, not a property of equilibrium. Do not read anything into $P*$ and $Q*$ matching, and do not check your own answer by seeing whether they match.' },

    { t: 'widget', id: 'eq-sandbox' },
  ],

  /* ------------------------------------------------------------------------ *
   * 8 · Shortage, surplus, and how a market corrects itself
   * ------------------------------------------------------------------------ */

  'disequilibrium': [
    { t: 'p', x: 'After this page you can look at any price that is not $P*$, say whether it produces a shortage or a surplus, size the gap in units, say which way price is pushed, and explain why the correction moves nothing — which is the trap in this module.' },

    { t: 'h', x: 'Two ways a price can be wrong' },
    { t: 'table', head: ['Case', 'Condition', 'Where the price is', 'Pressure', 'Why'],
      rows: [
        ['**Shortage** — _excess demand, underproduction_', '$QD$ > $QS$', 'Below equilibrium', '**Upward**', 'Buyers compete for scarce units and bid the price up.'],
        ['**Surplus** — _excess supply, overproduction_', '$QS$ > $QD$', 'Above equilibrium', '**Downward**', 'Unsold goods pile up and sellers cut prices.'],
      ] },
    { t: 'p', x: 'To draw it, put the price line **all the way across** the diagram. The two intersections that matter are the one with $D_1$ and the one with $S_1$, and the horizontal distance between them **is** the shortage or the surplus.' },

    { t: 'example', title: 'The chocolate market, both cases', x: 'Equilibrium is $P*$ = \\$1.20, $Q*$ = 300. At **\\$1.60** the price is too high: $QD$ = 200, $QS$ = 400, so there is a **surplus of 200 bars** and downward pressure. At **\\$0.80** the price is too low: $QD$ = 400, $QS$ = 200, so there is a **shortage of 200 bars** and upward pressure.' },
    { t: 'table', head: ['Price', '$QD$', '$QS$', 'Condition'],
      rows: [
        ['\\$1.60', '200', '400', 'Surplus = 200'],
        ['\\$1.40', '250', '350', 'Surplus = 100'],
        ['\\$1.20', '300', '300', '**Equilibrium**'],
        ['\\$1.00', '350', '250', 'Shortage = 100'],
        ['\\$0.80', '400', '200', 'Shortage = 200'],
      ] },
    { t: 'key', x: 'A shortage or a surplus is a **quantity** — a number of bars, hats, gallons. It is never a dollar amount. Unit 4 contains a screencast that states a shortage in dollars; it is wrong on both the unit and the number.' },

    { t: 'h', x: 'How the market corrects itself' },
    { t: 'p', x: 'Nobody coordinates the correction. Individual buyers and sellers act in their own interest and collectively push the market back — the crossing of the two curves is what Adam Smith called the **invisible hand**.' },
    { t: 'p', x: 'The two sides run on machinery you already have. On the demand side it is the **income and substitution effects** from the first lesson, running in reverse when price rises. On the supply side it is the **profit chain** from Module 3: price change -> $TR$ changes -> profit changes -> producers expand and enter, or cut back and exit.' },

    { t: 'example', title: 'Working off a surplus', x: 'At \\$1.60 sellers cannot move 200 bars, so they have an incentive to cut price — some revenue beats none. The price falls to about \\$1.40: some suppliers exit as $TR$ and profit fall, so $QS$ drops to 350, while consumers slide down $D_1$ and $QD$ rises to 250. The surplus halves to 100. Another cut to \\$1.20 finishes it.' },
    { t: 'example', title: 'Working off a shortage', x: 'At \\$0.80 the shortage is 200. At about \\$1.00, $QS$ rises to **250** and $QD$ falls to 350, so the shortage shrinks to 100. At each step higher price -> higher $TR$ -> higher profit -> existing sellers produce more and outside sellers enter. Further increases reach \\$1.20.' },
    { t: 'p', x: 'The two sources tell the first move differently. The **screencast** is explicit and it is the graded version: at a price below equilibrium the buyers all want to purchase and there are not enough units, so buyers compete for what exists **by offering more money**, and the price rises. The **reading** puts it on the other side — sellers notice that eager buyers are queueing and post a higher price. The pressure is upward either way, and both mechanisms run at once in any real shortage.' },
    { t: 'exam', x: 'If a question asks which side _initiates_ the adjustment out of a shortage, answer **the demand side**: buyers bidding against one another. That is the course\'s own mechanism, and the Phoenix 2005 bidding wars below are it happening.' },
    { t: 'p', x: 'The path is a staircase, not a jump. Sellers want the **maximum price they can get**, so they cut only as much as is needed — 2%, then 5%, then 10%. Both disequilibrium states are unsustainable under the theory, but neither clears in one move.' },

    { t: 'trap', x: 'Disequilibrium adjustment is a **movement along both curves**. It is not a shift. Curves shift only when a **determinant** changes, and in a shortage or surplus story no determinant has changed — the price is doing its job. The diagnostic: read back through the scenario and ask which item on either determinant list changed. If the answer is none, nothing shifts.' },
    { t: 'exam', x: 'The distractors on this item are "supply shifts left" and "demand shifts right", and they are attractive because the quantities really do change. Say instead: $QD$ and $QS$ both changed because the **price** changed, so both are movements along fixed $D_1$ and $S_1$.' },


    { t: 'example', title: 'Phoenix housing, both cases in one market', x: 'In **2005** the price sat below equilibrium. The symptoms are what a shortage looks like from the street: homes snatched up often sight unseen, often within hours of listing, sometimes as the sign was going up, and new developments running **lotteries** to decide which buyers would be allowed to purchase. In **2008** the price sat above equilibrium: homes sitting for months and some for over a year, in pristine condition and freshly remodelled, and some sitting so long the owner simply walked away. Same market, both disequilibrium states, three years apart.' },
    { t: 'p', x: 'Both halves answer the same question — when does the price stop moving? When the pressure is gone. Rising prices raise $QS$ and cut $QD$ until the shortage is used up; falling prices do the reverse until the surplus is. The market stops at $P_1$ because that is the price with nothing left pushing it.' },

    { t: 'widget', id: 'disequilibrium' },
  ],

  /* ------------------------------------------------------------------------ *
   * 9 · The four-step analysis
   * ------------------------------------------------------------------------ */

  'four-step': [
    { t: 'p', x: 'After this page you can take any "what happens to price and quantity when…" question with one curve moving, run the four steps in order, and finish with the sentence that earns step four\'s marks. This is the procedure for the rest of the course, not only for Module 4.' },

    { t: 'h', x: 'The four steps' },
    { t: 'list', ordered: true, x: [
      '**Draw the initial graph.** Label both axes, label $D_1$ and $S_1$, and mark the starting equilibrium — $P*_1$ on the vertical axis, $Q*_1$ on the horizontal.',
      '**Identify the side.** Is the change a demand-side determinant or a supply-side determinant? Settle this **before** you touch the diagram, so you already know which curve you are about to move.',
      '**Increase or decrease?** Whichever your written explanation arrives at — increase right, decrease left.',
      '**Read the new $P*_2$ and $Q*_2$** off the new intersection and state the conclusion in words.',
    ] },
    { t: 'key', x: '**Follow your explanation.** The flowchart decides what the graph does, not the other way round. She says it twice in one screencast: you write the chain, the chain ends in "supply increases", and _that_ is what you then draw. A diagram drawn first and justified afterwards is how a wrong direction survives to the end of the answer.' },
    { t: 'p', x: 'The reverse of that is worth saying too. **You do not have to memorise the outcomes.** Asked whether you need to know in advance that a rightward supply shift lowers price and raises quantity, her answer is no: if you are comfortable graphing, the graph hands you the result. The determinant lists are the part that has to be memorised, because step 2 cannot be reconstructed from a diagram.' },
    { t: 'p', x: '**Step 2 is the one people skip.** Before deciding a direction, decide which list the determinant is on. "The price of a related good rose" is on the demand list. "The price of an input rose" is on the supply list. Both sentences are "a price went up", and they move different curves.' },
    { t: 'key', x: 'Step 4 says _state the conclusion_, which means a sentence, not two arrows. Marks are attached to the sentence.' },
    { t: 'p', x: 'The reading spells out what step 1 needs before you can draw anything: four standard pieces of information. The **law of demand**, which gives you the slope of $D_1$; the **law of supply**, which gives you the slope of $S_1$; and the two **determinant lists**, one per side, which are what step 2 consults. Then read $P_1$ and $Q_1$ off the crossing point.' },
    { t: 'trap', x: 'Running the steps a second time on your own answer. A shift in one curve **never** shifts the other — it produces a movement along it — so once you have read $P_2$ and $Q_2$ you are finished. The reading takes a student through the failure in detail: a drought shifts supply left, price rises, and the student then shifts supply back right because a higher price means more supplied, and shifts demand left because a higher price means less demanded. Both of those extra moves are wrong. A price change is a movement, every time.' },

    { t: 'h', x: 'Reading the new equilibrium' },
    { t: 'table', head: ['Change', 'Equilibrium price', 'Equilibrium quantity'],
      rows: [
        ['Demand increases, $D_1$ -> $D_2$ right', 'Rises', 'Rises'],
        ['Demand decreases, $D_1$ -> $D_2$ left', 'Falls', 'Falls'],
        ['Supply increases, $S_1$ -> $S_2$ right', 'Falls', 'Rises'],
        ['Supply decreases, $S_1$ -> $S_2$ left', 'Rises', 'Falls'],
      ] },
    { t: 'p', x: 'Rebuild this table rather than memorising it. Hold one curve still, slide the other, and follow the crossing point with your finger. Demand moving right walks the intersection **up along the fixed supply curve**, so both $P*$ and $Q*$ rise. Supply moving right walks it **down along the fixed demand curve**, so $P*$ falls while $Q*$ rises. Two traces and the table regenerates itself.' },
    { t: 'p', x: 'One thing to be clear about while you trace. Once a determinant has moved a curve, the old curve **technically no longer exists** — the market is now $D_2$ against $S_1$, and $D_1$ stays on your page only to show a reader where you started. It is a record of the analysis, not part of the new market.' },

    { t: 'example', title: 'Demand side: coffee and a health report', x: 'News reports that caffeine has health benefits. Step 2: **demand side**, tastes and preferences. Step 3: favourable, so **increase**, $D_1$ shifts right to $D_2$ against an unchanged $S_1$. Step 4: the equilibrium moves from $E_1$ to $E_2$ — $P*$ rises and $Q*$ rises.' },
    { t: 'example', title: 'Supply side: the cost of roasting beans falls', x: 'Step 2: **supply side**, price of an input. Step 3: cost down -> profit up at every price -> **increase**, $S_1$ shifts right to $S_2$ against an unchanged $D_1$. Step 4: $P*$ falls and $Q*$ rises. Note that the same market moved in opposite price directions in these two examples — which is why step 2 has to come before step 3.' },
    { t: 'example', title: 'The reading\'s numbers: salmon, 2015', x: 'Heavy rain raised the rivers, cooler water grew more plankton, and calm seas cost the boats fewer fishing days. Step 2: **supply side**, natural conditions. Step 3: **increase**, $S_0$ shifts right to $S_1$. Step 4: the equilibrium price falls from **\\$3.25 to \\$2.50** a pound and the equilibrium quantity rises from **250,000 to 550,000** salmon.' },
    { t: 'p', x: 'The reading attaches one observation to that answer which is the whole movement-versus-shift distinction in a single line: the equilibrium **quantity demanded rose** — from 250,000 to 550,000 — even though the demand curve never moved. Buyers slid down $D_0$ to the lower price. Demand did not increase; quantity demanded did.' },
    { t: 'example', title: 'The reading\'s other case: print news', x: 'The share of Americans getting their news from digital sources rose from 24% to 39% between 2004 and 2012, while print fell from 55% of Americans in 1991 to 29% in 2012. Step 2: **demand side**, tastes and preferences, for the print product. Step 3: unfavourable, so **decrease**, $D_0$ shifts left to $D_1$. Step 4: $P*$ and $Q*$ both fall. This one is worked without numbers on the axes, which is allowed as long as the labels and the direction are there.' },
    { t: 'table', head: ['Scenario', 'Determinant', 'The middle of her chain', 'Result'],
      rows: [
        ['Coffee, caffeine reported healthy', 'Tastes and preferences', 'Increased taste and preference for coffee', '$D$ right -> $P*$ up, $Q*$ up'],
        ['Bicycles, consumer income rises', 'Income (normal good)', 'Increased **purchasing power**', '$D$ right -> $P*$ up, $Q*$ up'],
        ['New cars, used-car prices rise', 'Price of a substitute', 'Consumers shift toward new cars', '$D$ right -> $P*$ up, $Q*$ up'],
        ['Cars, gas prices rise', 'Price of a complement', 'Drive less, carpool, take the bus, buy a bike', '$D$ left -> $P*$ down, $Q*$ down'],
        ['Coffee, roasting costs fall', 'Price of inputs', 'Cost of production down -> profit up', '$S$ right -> $P*$ down, $Q*$ up'],
        ['Cars, cost of capital equipment rises', 'Price of inputs', 'Cost of production up -> profit down', '$S$ left -> $P*$ up, $Q*$ down'],
      ] },
    { t: 'p', x: 'The middle column is the part that gets skipped and the part that is graded. "Income rises, so demand rises" is not a chain; **income rises, so purchasing power rises, so demand for bikes rises** is. On the gas-and-cars row she spells the middle out at length — drivers go out less, carpool, switch to transit, switch to bikes — and adds that finding those alternatives takes time, which is a caution against expecting the whole adjustment at once.' },

    { t: 'exam', x: 'Model the step-4 sentence and reuse its shape: _"Because tastes shifted toward home exercise equipment, demand increased from $D_1$ to $D_2$; the equilibrium moved from $E_1$ to $E_2$, raising both the equilibrium price and the equilibrium quantity."_ Determinant named, curve named with both labels, equilibrium named with both labels, and both variables reported.' },
    { t: 'p', x: 'She closes every worked example the same way, and gives a reason for the habit beyond the marks: state where you started and where you ended up, because the follow-up question is often to trace the implications of the change, and a conclusion you have already written is the thing you build that on.' },

    { t: 'p', x: 'One list discrepancy to carry with you. The equilibrium screencast reviews the determinants and its **supply** list reads: cost of resources and factor inputs (land, labour, capital, natural resources), technology, taxes, subsidies, **government regulation**, expectations. "Government regulation" is not in the canonical six from Module 3. Its demand list reads: tastes and preferences, consumer income, number and composition of consumers, price of related goods, expectations. Neither list is wrong — they are grouped differently, and knowing that stops a mismatch from reading as an error mid-exam.' },

    { t: 'widget', id: 'eq-sandbox' },
  ],

  /* ------------------------------------------------------------------------ *
   * 10 · When both curves move
   * ------------------------------------------------------------------------ */

  'both-shift': [
    { t: 'p', x: 'After this page you can take any pair of simultaneous shifts — all four combinations, including the one the course does not work — and say which of price and quantity is determined and which is ambiguous, without memorising a table. You can also draw the pair the way she requires, which is a separate skill and carries its own marks.' },

    { t: 'h', x: 'The rule' },
    { t: 'p', x: 'Every simultaneous change comes out the same shape: **one variable is determined by the two directions and the other is not.** When the two curves shift the **same way**, quantity is the determined one. When they shift **opposite ways**, price is. The reading states the general form — with both curves moving you can usually settle the effect on price or on quantity, but not on both — and her three worked cases are instances of it.' },
    { t: 'p', x: 'The method is the four-step process run **twice**, not a new technique. Two changes, two chains, each analysed on its own; then put both shifts on one diagram and read the crossing point.' },

    { t: 'h', x: 'Three things she requires on the page' },
    { t: 'p', x: '**Do not stop at the first new intersection.** After the first shift you are at $D_2$ against $S_1$, and that crossing is not an equilibrium and not a stopping point — it is a market that never existed, because both changes are happening at once. Run both shifts, then identify one new equilibrium.' },
    { t: 'p', x: '**Shift both curves by the same amount.** She draws the two shifts deliberately equal, and says why: with equal shifts the offsetting variable comes out visibly unchanged, so the diagram shows you which variable is the determined one. It is a drawing convention that makes the answer legible, not a claim that real shifts are equal.' },
    { t: 'p', x: '**Label, because there are now four intersections.** Two curves each drawn twice gives four crossing points on the page, and only one of them is the answer. With $D_1$, $D_2$, $S_1$, $S_2$, $P*_1$ and $P*_2$ all named, the right one is unambiguous; without the labels you are guessing at your own diagram.' },
    { t: 'exam', x: 'When your hand-drawn shifts come out slightly unequal, the crossing point will sit a little above or below where it should. Her fix is not to redraw: **thicken the intersection dot** and report the variable as relatively constant. Reading a small drawing error as a real price change is the mistake that convention exists to prevent.' },

    { t: 'h', x: 'The three cases she works' },
    { t: 'example', title: 'Laptops: income up, business taxes down', x: 'Consumer income rises — **income**, so purchasing power rises and demand for laptops shifts right. State and local governments hand tech firms tax breaks — **taxes**, so cost of production falls, profit rises, and supply shifts right. Both curves move right by the same amount. **Quantity rises.** Price comes back to where it started, because the demand shift pushes it up and the supply shift pushes it down: **relatively constant**.' },
    { t: 'example', title: 'Cars: capital costs up, transit fares down', x: 'The cost of capital equipment rises — **price of inputs**, so cost of production up, profit down, supply shifts left. Public transport gets cheaper — **price of a substitute**, so some drivers switch and demand for cars shifts left. Both curves move left. **Quantity definitely falls.** Price is pushed up by the supply shift and down by the demand shift: **relatively constant**, or ambiguous.' },
    { t: 'example', title: 'Cars: office rents down, buyers expecting a price fall', x: 'Office rent falls — a **cost of production** for the carmaker, so profit rises and supply shifts right. Buyers expect car prices to fall later — **expectations**, so they wait, and demand today shifts left. This pair moves in **opposite directions**, and it inverts the answer: both shifts push price **down**, so **price definitely falls**, while quantity is pushed up by supply and down by demand and comes out relatively constant.' },
    { t: 'p', x: 'She flags the office-rent example herself as a stretch — it is not obvious that office space is an input to building cars — and says she will use more obvious examples in future. Take the mechanism from it and not the plausibility: **any** cost of production, however far from the factory floor, is a supply determinant.' },
    { t: 'key', x: 'Her vocabulary for the undetermined variable is **"relatively constant"**, and she offers **"ambiguous"** as the alternative. Both are acceptable; what is not acceptable is picking a direction. In the real world one shift is usually bigger than the other, which is exactly why the answer is not a direction.' },
    { t: 'p', x: 'Three of the four combinations are worked there: both right, both left, and supply right with demand left. The fourth — supply left with demand right — is derived below, and it is the one an exam is most likely to use precisely because she did not draw it.' },

    { t: 'h', x: 'Deriving all four for yourself' },
    { t: 'p', x: 'You already have the two facts you need, from the four-step lesson. An **increase in demand** raises $P*$ **and** raises $Q*$. An **increase in supply** lowers $P*$ **but** raises $Q*$. Decreases reverse each.' },
    { t: 'p', x: 'So for any pair of shifts, check each variable on its own: write down which way each shift pushes price, then which way each pushes quantity.' },
    { t: 'key', x: 'The variable both shifts push the same way is **determined**. The variable they push against each other on is **ambiguous**, and depends on which shift is bigger.' },
    { t: 'table', head: ['Shifts', 'Price', 'Quantity'],
      rows: [
        ['$D$ up, $S$ up', 'Pushed up by $D$, down by $S$ — **ambiguous**', 'Both push up — **rises**'],
        ['$D$ down, $S$ down', '**Ambiguous**', 'Both push down — **falls**'],
        ['$D$ up, $S$ down', 'Both push up — **rises**', 'Pushed up by $D$, down by $S$ — **ambiguous**'],
        ['$D$ down, $S$ up', 'Both push down — **falls**', '**Ambiguous**'],
      ] },
    { t: 'p', x: 'The pattern worth saying out loud: **same-direction shifts pin down quantity; opposite-direction shifts pin down price.** Derive it in ten seconds on the exam rather than trusting a memory of which row is which.' },

    { t: 'h', x: 'Watch the price cross back' },
    { t: 'p', x: 'Take the hats market — $D$ from a \\$18 intercept, $S$ from a \\$2 intercept, crossing at \\$10 and 4,000 — and shift each curve in notches of 500 units, positive for a rightward shift and negative for a leftward one.' },
    { t: 'table', head: ['Demand shift', 'Supply shift', '$Q*$', '$P*$', 'What it shows'],
      rows: [
        ['+2 notches', '+2 notches', '5,000', '\\$10.00', 'Quantity up. Price unchanged — the shifts happened to be equal.'],
        ['+2 notches', '+1 notch', '4,750', '\\$10.50', 'Same directions, price **up**.'],
        ['+1 notch', '+2 notches', '4,750', '\\$9.50', 'Same directions, price **down**.'],
        ['+2 notches', '−2 notches', '4,000', '\\$12.00', 'Opposite directions: price definitely up, quantity unchanged here.'],
      ] },
    { t: 'p', x: 'Rows two and three have **identical shift directions** and **opposite price outcomes**. That is what "ambiguous" means — not "unknowable", but "not determined by the directions alone". Row four flips which variable is pinned, exactly as the derivation predicts.' },

    { t: 'example', title: 'The graded assignment: e-bikes', x: 'Two changes at once. A technology breakthrough lowers production costs — supply determinant **technology** — so $S_1$ shifts right to $S_2$. City infrastructure expansion raises consumer preference — demand determinant **tastes and preferences** — so $D_1$ shifts right to $D_2$. Equilibrium moves from $E_1$ to $E_2$. Both curves moved right, so **quantity definitely rises** and **the price direction is ambiguous**, depending on which shift is larger. Longhand on paper.' },

    { t: 'trap', x: 'Two of her three worked cases are same-direction, so "quantity definite, price ambiguous" gets stored as the rule for all four. Apply it to _"a drought hits coffee while a study reports health benefits"_ — the missing fourth combination — and you get it backwards: the drought moves $S$ left, the study moves $D$ right, both push price **up**, so **price is definite and quantity is ambiguous**. Opposite-direction shifts always invert which variable is pinned, which is the point of her third example and easy to miss because it is the one that looks like a special case.' },
    { t: 'exam', x: 'Do not dodge an ambiguous answer by picking a direction. Name the definite variable, name the ambiguous one, and say what it depends on: _"Quantity definitely rises. The effect on price is ambiguous — it depends on whether the demand shift or the supply shift is larger."_ Then draw one case and label it as one possibility.' },

    { t: 'widget', id: 'eq-sandbox' },
  ],

};
