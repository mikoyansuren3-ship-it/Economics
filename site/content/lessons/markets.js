/**
 * Unit 1 · How markets work — lesson articles.
 *
 * Modules 2 (Demand), 3 (Supply), 4 (Equilibrium & Disequilibrium).
 *
 * Sources, in priority order: the student's own notes (01-module-02, 02-module-03,
 * 03-module-04, reference/graphing-conventions.md, reference/source-corrections.md), then
 * the legacy site's prose for the same modules, then docs/recon-pedagogy-gaps.md.
 *
 * Pedagogy gaps built here rather than asserted:
 *   §1.1  the two-way read of a curve — why "right = increase" is forced, not a convention
 *         (graphing-rules), with the vertical read planted for Units 3 and 6
 *   §1.10 all four simultaneous-shift cases, derived from two facts (both-shift)
 *   §1.5  the profit chain named as a motivation, not a derivation, with a forward pointer
 *         to the firm's supply curve (supply-basics)
 *   T10, T11, T12 and the disequilibrium movement-vs-shift trap, each in place
 *
 * Source errors are surfaced, never fixed away: CC-1 (the "non-income determinants" slip)
 * and CC-2 (the chocolate screencast's quantity-supplied figure).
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
    { t: 'p', x: 'The chapter calls the confusion here the number-one mistake students make. The fix is one question asked before anything else: **whose price changed?**' },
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

    { t: 'flag', correction: 'CC-1', x: 'Across her screencasts McGlasson repeatedly says **"non-income determinants"** where she means **non-price determinants**. Her list and her logic are correct; only the label is wrong. On an exam, write _non-price determinants_.' },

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

    { t: 'h', x: 'Supply and quantity supplied' },
    { t: 'p', x: 'Same structure as demand. **Supply** is the entire curve — the whole price-quantity relationship. **Quantity supplied** ($QS$) is one point on it at one price.' },
    { t: 'p', x: 'Terminology: she uses **producers**, **suppliers** and **firms** interchangeably. A quiz may swap between them mid-question; they all mean the same thing.' },

    { t: 'h', x: 'The chain that explains the slope' },
    { t: 'chain', x: ['price or cost changes', '$TR$ (= $P times Q$) or $TC$ changes', 'profit (= $TR$ − $TC$) changes', 'incentive to produce changes', '$QS$ or supply changes'] },
    { t: 'key', x: 'Memorise this chain verbatim. Every supply question in the course is an instance of it, and she expects it written out rather than summarised.' },
    { t: 'exam', x: 'If you are asked to **explain** the upward slope rather than describe it, "because of the law of supply" restates the question and earns nothing. Write the chain: price rises -> $TR$ rises -> profit rises -> the incentive to produce rises -> quantity supplied rises. Then run it backwards for a price fall.' },

    { t: 'example', title: 'Gasoline: one curve, two points', x: 'At \\$1.00 a gallon suppliers offer **500 million gallons**. At \\$2.20 a gallon they offer **720 million**. The higher price makes expanding output more profitable, so quantity supplied rises. Only the own price changed, which means these are two points on **one** curve — a movement, not a shift.' },
    { t: 'p', x: 'Read that example twice. Nothing about the firms changed between the two rows: not their costs, not their number, not their technology. The only thing that moved is the price on the vertical axis, so the only thing that can have happened is a slide along $S_1$.' },

    { t: 'p', x: '_Beyond the course._ The chain is a **motivation**, not a derivation. It tells you the firm wants to make more at a higher price; it does not tell you how much more, or why the incentive ever runs out rather than producing without limit. Unit 5 answers that from the cost curves: a price taker produces where $MR = MC$, so its supply curve **is** its marginal-cost curve above minimum $AVC$. Both answers are correct. The chain is the one McGlasson grades.' },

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
    { t: 'example', title: 'Technology, with her numbers', x: 'Before: 100 units an hour at \\$100 of total cost is **\\$1 per unit**. New technology lets you make 200 units an hour for the same \\$100, so cost falls to **\\$0.50 per unit**. The market price has not moved, so the margin on every unit doubles. Profit per unit up -> incentive up -> supply shifts right, $S_1$ to $S_2$.' },
    { t: 'p', x: 'Two asides she attaches to her own examples. The oil tax is **hypothetical** — oil is actually subsidised in reality, not taxed. And determinant 6 reads backwards until you run the chain: expecting a _lower_ price later is a reason to sell _more_ now, while the price is still high, so supply increases **today**.' },
    { t: 'key', x: 'Taxes and subsidies are mirror images, and both produce **parallel shifts** — same slope, different intercept. A tax adds to cost per unit and moves $S_1$ left; a subsidy subtracts from cost per unit and moves it right.' },

    { t: 'h', x: 'What the textbook adds' },
    { t: 'list', x: [
      '**Natural conditions and weather** — drought damaging Chinese wheat, corn and soybean supply.',
      '**Government policy generally** — taxes and regulations raise costs and shift supply left; subsidies lower costs and shift it right.',
      'Its own worked cases: Green Revolution seeds lowering production costs (technology, right), and the price of steel affecting the supply of cars (inputs).',
    ] },
    { t: 'p', x: 'OpenStax organises all of this around **cost of production and firm profits** rather than a numbered list — costs fall, profit rises, firms supply more at every price, curve shifts right. Same content, different filing system.' },
    { t: 'p', x: '**The list is not closed.** Any production-cost factor qualifies, including ones that appear on nobody\'s list of six — advertising costs, for instance. Do not reject a valid determinant because it is not one of the six words.' },
    { t: 'exam', x: 'A seventh item appears in Module 4. The equilibrium screencast\'s supply list includes **government regulation**, which is not in her canonical six from this module. Both are defensible. Know that the two lists differ so a mismatch on a quiz does not read to you as an error.' },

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

    { t: 'h', x: 'Why the rule is "right" and not "up"' },
    { t: 'p', x: 'This reads like an arbitrary grading preference. It is not — it is forced by what a demand curve is. Every shift can be read two ways, and both readings describe the same shift.' },
    { t: 'p', x: '**Horizontally, at a fixed price.** _How much more do they want at this same price?_ In the hats market, demand runs from a \\$18 price intercept through $P*$ = \\$10 at $Q*$ = 4,000. An increase in demand means that at the unchanged price of \\$10, buyers now want **6,000** hats instead of 4,000. Further right.' },
    { t: 'p', x: '**Vertically, at a fixed quantity.** _What is the most they would pay for this same quantity?_ The same increase means that at $Q$ = 4,000, buyers are now willing to pay up to **\\$14** instead of \\$10. Further up.' },
    { t: 'key', x: 'Demand is defined as quantity as a function of price, so the horizontal read is the one that matches the definition. And only the horizontal read survives both curves: an increase in **demand** is right _and up_, but an increase in **supply** is right _and down_. "Up = increase" gives the wrong answer for supply. "Right" is the only rule that works for both.' },
    { t: 'p', x: 'Keep the vertical read. It is not a curiosity. Unit 3 asks you to read the demand curve **in reverse** to get willingness to pay, and to read supply in reverse for the minimum price a seller will accept — both are the vertical read. Unit 6 draws the social-cost curve **above** private supply, which is a purely vertical statement about one quantity. Learn it once here and those two are recall rather than new work.' },

    { t: 'trap', x: 'A decreased supply curve sits visibly **higher** on the price axis than the original. A student reading the price axis calls that an increase and loses the question. Put your finger on one price, slide across to each curve, and compare the two quantities. That comparison never lies.' },

    { t: 'h', x: 'McGlasson\'s non-negotiables' },
    { t: 'list', ordered: true, x: [
      '**Label both axes.** Price on the vertical, quantity on the horizontal. Always, on every panel.',
      '**Label every curve by name** — $S_1$, $S_2$, $D_1$, $D_2$ — so the direction of a shift is unambiguous **without relying on arrows**.',
      '**Always attach the cause-and-effect flowchart or written explanation.** A graph on its own is treated as incomplete.',
      '**Handwritten, longhand, on paper** for the QR assignments. A digital version is a model to copy from, not a submission.',
    ] },
    { t: 'exam', x: 'She has a name for an unexplained graph: a **"gray area."** The economics being right does not rescue it. Attach the chain in words — determinant named, cost or revenue effect, profit effect, direction of the shift, new $P*$ and $Q*$ — every time, even when the diagram looks self-evident to you.' },

    { t: 'h', x: 'Subscript notation' },
    { t: 'table', head: ['Symbol', 'Meaning'],
      rows: [
        ['$S_1$ / $S_2$', 'Original and new supply curves'],
        ['$D_1$ / $D_2$', 'Original and new demand curves'],
        ['$E_1$ / $E_2$', 'Original and new equilibrium points'],
        ['$P_1$ / $P_2$, $Q_1$ / $Q_2$', 'Original and new price and quantity'],
        ['$P*$ / $Q*$', 'Equilibrium price and quantity — sometimes written with a bar instead'],
      ] },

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

    { t: 'example', title: 'The hats market', x: 'Demand has a price intercept of \\$18, supply has a price intercept of \\$2, and the two cross at $P*$ = **\\$10** with $Q*$ = **4,000 hats**. At \\$10, hat buyers want 4,000 and hat sellers offer 4,000. At any other price those two numbers differ.' },
    { t: 'example', title: 'The chocolate-bar market', x: 'The market used through the Module 4 screencasts clears at $P*$ = **\\$1.20** with $Q*$ = **300 bars**. Both schedules run 250 units per dollar, so the diagram is symmetric: at \\$1.60, $QD$ = 200 and $QS$ = 400; at \\$0.80, $QD$ = 400 and $QS$ = 200. Those are the numbers the next lesson works with.' },
    { t: 'example', title: 'Gasoline', x: 'The textbook market — the same one whose supply schedule gave 500 million gallons at \\$1.00 — clears at **\\$1.40 a gallon and 600 million gallons**.' },

    { t: 'p', x: 'A market is **more often out of equilibrium than in it**, and equilibrium itself is constantly moving as demand and supply change. A given $P_1$ / $Q_1$ pair holds only for one set of market conditions; change the conditions and there is a new pair.' },
    { t: 'p', x: 'The equilibrium price also does not have to be the price you currently observe. Chocolate bars can be selling at \\$2.00 or at \\$0.40. The theory says the market returns to \\$1.20, not that it is there now — which is the whole subject of the next lesson.' },

    { t: 'trap', x: 'In one of her numerical examples both $P*$ and $Q*$ come out to 3. That is a coincidence of the numbers she chose, not a property of equilibrium. Do not read anything into $P*$ and $Q*$ matching, and do not check your own answer by seeing whether they match.' },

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
    { t: 'key', x: 'A shortage or a surplus is a **quantity** — a number of bars, hats, gallons. It is never a dollar amount. Unit 3 contains a screencast that states a shortage in dollars; it is wrong on both the unit and the number.' },

    { t: 'h', x: 'How the market corrects itself' },
    { t: 'p', x: 'Nobody coordinates the correction. Individual buyers and sellers act in their own interest and collectively push the market back — the crossing of the two curves is what Adam Smith called the **invisible hand**.' },
    { t: 'p', x: 'The two sides run on machinery you already have. On the demand side it is the **income and substitution effects** from the first lesson, running in reverse when price rises. On the supply side it is the **profit chain** from Module 3: price change -> $TR$ changes -> profit changes -> producers expand and enter, or cut back and exit.' },

    { t: 'example', title: 'Working off a surplus', x: 'At \\$1.60 sellers cannot move 200 bars, so they have an incentive to cut price — some revenue beats none. The price falls to about \\$1.40: some suppliers exit as $TR$ and profit fall, so $QS$ drops to 350, while consumers slide down $D_1$ and $QD$ rises to 250. The surplus halves to 100. Another cut to \\$1.20 finishes it.' },
    { t: 'example', title: 'Working off a shortage', x: 'At \\$0.80 the shortage is 200, and this time the supply side initiates: sellers raise the price, nominally to ration what is available, really because they know buyers will pay more. At about \\$1.00, $QS$ rises to **250** and $QD$ falls to 350, so the shortage shrinks to 100. At each step higher price -> higher $TR$ -> higher profit -> existing sellers produce more and outside sellers enter. Further increases reach \\$1.20.' },
    { t: 'p', x: 'The path is a staircase, not a jump. Sellers want the **maximum price they can get**, so they cut only as much as is needed — 2%, then 5%, then 10%. Both disequilibrium states are unsustainable under the theory, but neither clears in one move.' },

    { t: 'trap', x: 'Disequilibrium adjustment is a **movement along both curves**. It is not a shift. Curves shift only when a **determinant** changes, and in a shortage or surplus story no determinant has changed — the price is doing its job. The diagnostic: read back through the scenario and ask which item on either determinant list changed. If the answer is none, nothing shifts.' },
    { t: 'exam', x: 'The distractors on this item are "supply shifts left" and "demand shifts right", and they are attractive because the quantities really do change. Say instead: $QD$ and $QS$ both changed because the **price** changed, so both are movements along fixed $D_1$ and $S_1$.' },

    { t: 'flag', correction: 'CC-2', x: 'The shortage screencast narrates quantity supplied going **"from 200 to 150"** as the price rises from \\$0.80 toward equilibrium. It must be **250**: the stated shortage at that step is 100 and $QD$ is 350, so $QS$ = 350 − 100 = 250. Quantity supplied **rises** when price rises — the narration has it falling, which contradicts the law of supply it is illustrating. Re-derive the figure from the graph rather than quoting the narration.' },

    { t: 'example', title: 'Phoenix housing, both cases in one market', x: 'In **2005** the price sat below equilibrium: shortage, bidding wars, homes selling within hours. In **2008** it sat above: surplus, homes sitting unsold for months, some abandoned. Same market, both disequilibrium states, three years apart.' },

    { t: 'widget', id: 'disequilibrium' },
  ],

  /* ------------------------------------------------------------------------ *
   * 9 · The four-step analysis
   * ------------------------------------------------------------------------ */

  'four-step': [
    { t: 'p', x: 'After this page you can take any "what happens to price and quantity when…" question with one curve moving, run the four steps in order, and finish with the sentence that earns step four\'s marks. This is the procedure for the rest of the course, not only for Module 4.' },

    { t: 'h', x: 'The four steps' },
    { t: 'list', ordered: true, x: [
      '**Draw the initial graph.** Label both axes, label $D_1$ and $S_1$, mark $P_1$ and $Q_1$.',
      '**Identify the side.** Is the change a demand-side determinant or a supply-side determinant?',
      '**Increase or decrease?** Shift that curve accordingly — increase right, decrease left.',
      '**Read the new $P_2$ and $Q_2$** and state the conclusion in words.',
    ] },
    { t: 'p', x: '**Step 2 is the one people skip.** Before deciding a direction, decide which list the determinant is on. "The price of a related good rose" is on the demand list. "The price of an input rose" is on the supply list. Both sentences are "a price went up", and they move different curves.' },
    { t: 'key', x: 'Step 4 says _state the conclusion_, which means a sentence, not two arrows. Marks are attached to the sentence.' },

    { t: 'h', x: 'Reading the new equilibrium' },
    { t: 'table', head: ['Change', 'Equilibrium price', 'Equilibrium quantity'],
      rows: [
        ['Demand increases, $D_1$ -> $D_2$ right', 'Rises', 'Rises'],
        ['Demand decreases, $D_1$ -> $D_2$ left', 'Falls', 'Falls'],
        ['Supply increases, $S_1$ -> $S_2$ right', 'Falls', 'Rises'],
        ['Supply decreases, $S_1$ -> $S_2$ left', 'Rises', 'Falls'],
      ] },
    { t: 'p', x: 'Rebuild this table rather than memorising it. Hold one curve still, slide the other, and follow the crossing point with your finger. Demand moving right walks the intersection **up along the fixed supply curve**, so both $P*$ and $Q*$ rise. Supply moving right walks it **down along the fixed demand curve**, so $P*$ falls while $Q*$ rises. Two traces and the table regenerates itself.' },

    { t: 'example', title: 'Demand side: coffee and a health report', x: 'News reports that caffeine has health benefits. Step 2: **demand side**, tastes and preferences. Step 3: favourable, so **increase**, $D_1$ shifts right to $D_2$ against an unchanged $S_1$. Step 4: the equilibrium moves from $E_1$ to $E_2$ — $P*$ rises and $Q*$ rises.' },
    { t: 'example', title: 'Supply side: the cost of roasting beans falls', x: 'Step 2: **supply side**, price of an input. Step 3: cost down -> profit up at every price -> **increase**, $S_1$ shifts right to $S_2$ against an unchanged $D_1$. Step 4: $P*$ falls and $Q*$ rises. Note that the same market moved in opposite price directions in these two examples — which is why step 2 has to come before step 3.' },
    { t: 'table', head: ['Scenario', 'Determinant', 'Result'],
      rows: [
        ['Bicycles, consumer income rises', 'Income (normal good)', '$D$ right -> $P*$ up, $Q*$ up'],
        ['New cars, used-car prices rise', 'Price of a substitute', '$D$ right -> $P*$ up, $Q*$ up'],
        ['Cars, gas prices rise', 'Price of a complement', '$D$ left -> $P*$ down, $Q*$ down'],
        ['Cars, cost of capital equipment rises', 'Price of inputs', '$S$ left -> $P*$ up, $Q*$ down'],
      ] },

    { t: 'exam', x: 'Model the step-4 sentence and reuse its shape: _"Because tastes shifted toward home exercise equipment, demand increased from $D_1$ to $D_2$; the equilibrium moved from $E_1$ to $E_2$, raising both the equilibrium price and the equilibrium quantity."_ Determinant named, curve named with both labels, equilibrium named with both labels, and both variables reported.' },

    { t: 'p', x: 'One list discrepancy to carry with you. The equilibrium screencast reviews the determinants and its **supply** list reads: cost of resources and factor inputs (land, labour, capital, natural resources), technology, taxes, subsidies, **government regulation**, expectations. "Government regulation" is not in the canonical six from Module 3. Its demand list reads: tastes and preferences, consumer income, number and composition of consumers, price of related goods, expectations. Neither list is wrong — they are grouped differently, and knowing that stops a mismatch from reading as an error mid-exam.' },

    { t: 'widget', id: 'eq-sandbox' },
  ],

  /* ------------------------------------------------------------------------ *
   * 10 · When both curves move
   * ------------------------------------------------------------------------ */

  'both-shift': [
    { t: 'p', x: 'After this page you can take any pair of simultaneous shifts — all four combinations, not only the one the course worked — and say which of price and quantity is determined and which is ambiguous, without memorising a table.' },

    { t: 'h', x: 'The case the course gives you' },
    { t: 'p', x: 'When demand and supply both shift in the **same direction**, the change in **quantity is definite** and the change in **price is ambiguous**, because the two shifts push price in opposite directions and the outcome depends on which shift is larger. Draw the equal-shift case as _one possible_ outcome, and say in the prose that the price result is not guaranteed.' },
    { t: 'p', x: '_A gap in the source._ McGlasson\'s screencast specifically on simultaneous changes was never received, and neither were this module\'s graphing practice sets. The rule above is what the assigned work actually delivered. The rest of this page derives the other three cases so a question that inverts the pattern does not catch you.' },

    { t: 'h', x: 'Deriving the other three' },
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

    { t: 'trap', x: 'The one case the course worked is the same-direction case, so "quantity definite, price ambiguous" gets stored as the rule for all four. Apply it to _"a drought hits coffee while a study reports health benefits"_ and you get it backwards: the drought moves $S$ left, the study moves $D$ right, both push price **up**, so **price is definite and quantity is ambiguous**. Opposite-direction shifts always invert which variable is pinned.' },
    { t: 'exam', x: 'Do not dodge an ambiguous answer by picking a direction. Name the definite variable, name the ambiguous one, and say what it depends on: _"Quantity definitely rises. The effect on price is ambiguous — it depends on whether the demand shift or the supply shift is larger."_ Then draw one case and label it as one possibility.' },

    { t: 'widget', id: 'eq-sandbox' },
  ],

};
