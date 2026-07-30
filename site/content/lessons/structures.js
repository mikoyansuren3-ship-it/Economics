/**
 * Unit 5 — Market structures. Modules 8, 9 and 10.
 *
 * Source order: the student's Module 8/9/10 notes first, the legacy site's prose second
 * (it carries the output-effect/price-effect decomposition, the shutdown cases, the
 * three-step diagram and price discrimination, all of which the notes thinned out), and
 * the pedagogy report third, for the derivations neither source supplies.
 *
 * Conventions in this file:
 *   - Literal dollar signs are escaped (\$) because a bare $ opens math in emk.
 *   - Every numeric example is named for the firm or diagram it came from. Modules 8–10
 *     run several incompatible parameter sets and the notes' standing rule is never to
 *     carry a number from one diagram into another.
 */

export const LESSONS = {

  /* ------------------------------------------------ 1 · pc-characteristics -- */

  'pc-characteristics': [
    { t: 'p', x: 'After this page you can list the four characteristics of perfect competition the way the course states them, and show that price-taking is not a fifth assumption bolted on — it is forced by the first two.' },
    { t: 'p', x: 'The course names four market structures: perfect competition, monopoly, monopolistic competition and **oligopoly**. Three of them get built over Modules 8 to 10. Oligopoly is named on the instructions page and never developed, so treat it as out of coverage — the last lesson in this unit gives you the one paragraph worth carrying into an exam.' },
    { t: 'p', x: 'Perfect competition is the benchmark. Every later structure is described by what it changes about this one.' },

    { t: 'table',
      head: ['#', 'Characteristic', 'What it does'],
      rows: [
        ['1', 'Many buyers and many sellers', 'Each firm is too small to move the market price on its own.'],
        ['2', 'Identical, homogeneous products', 'Perfect substitutes across sellers, with no meaningful quality difference. Wheat is the textbook example; milk is the video’s. Milk is milk.'],
        ['3', 'Perfect information', 'Everyone knows the going price.'],
        ['4', 'Free, easy entry and exit', 'Not the same as zero barriers. Modest financial, legal and educational barriers, low enough that many producers can enter if they choose.'],
        ['+', 'Price taker', 'The legacy prose calls this "not technically a defining characteristic, but always emphasized." The firm accepts the market price as given.'],
      ] },

    { t: 'h', x: 'Why the firm has to take the price' },
    { t: 'p', x: 'Work the two directions separately, because the reasons are different. The firm cannot charge **above** the market price: its product is identical to everyone else’s and buyers know the going price, so it loses every customer. The firm will not charge **below** it: it can already sell everything it wants to make at the higher price, so cutting is pure lost revenue. The legacy prose adds a second reason not to undercut — a single small firm could not physically handle the whole industry’s demand, and its costs would spike if it tried.' },
    { t: 'chain', x: ['many small sellers', 'identical products', 'no buyer has a reason to pay you more', 'the firm accepts the market price', 'the firm’s own demand curve is horizontal'] },
    { t: 'key', x: 'Price-taking is a **conclusion**, not an assumption. Characteristics 1 and 2 produce it. Say the mechanism, not the label.' },

    { t: 'p', x: 'One consequence the legacy prose draws and the notes drop: **firm-against-firm advertising is wasted money** here, because the products are identical and there is nothing to advertise about. **Industry-wide advertising works** — "Got milk?" and "Beef, it’s what’s for dinner" raise demand for the whole industry, and every producer in it.' },

    { t: 'trap', x: 'Price taker sounds like the firm has no decisions left. It has one, and the whole of Module 8 is about it: the firm cannot choose price, so it chooses **quantity**. Everything from here — $MR = MC$, the profit test, the shutdown test — is that single choice.' },

    { t: 'exam', x: 'When you are asked why a perfectly competitive firm is a price taker, name the characteristics that force it — many small sellers plus an identical product — instead of writing "because the market sets the price." Restating the conclusion earns nothing. The instructor grades the mechanism.' },
    { t: 'exam', x: 'Characteristic 4 is graded on wording. Write **easy entry and exit**, not "no barriers to entry." The course draws that distinction explicitly, and monopoly’s definition depends on it holding.' },

    { t: 'p', x: 'Whether any of this describes a real market is a separate question, and the course assigns a paper on exactly that. It is handled in the long-run lesson, with Graddy and the Fulton Fish Market.' },
  ],

  /* ------------------------------------------------------ 2 · firm-vs-market -- */

  'firm-vs-market': [
    { t: 'p', x: 'After this page you can draw the two diagrams the rest of the course switches between — the market and the single firm — say what each one decides, and derive $P = MR = AR$ instead of memorising it.' },
    { t: 'p', x: 'From Module 8 onward the course uses two diagrams that look similar and mean completely different things. Neither source ever teaches the difference as a skill, and it costs marks every time it is missed.' },

    { t: 'table',
      head: ['', 'Market diagram', 'Firm diagram'],
      rows: [
        ['Curves', '$D$ and $S$, capitals', '$d = MR = AR$, plus $MC$, $ATC$, $AVC$'],
        ['Quantity axis', 'the whole industry’s output', 'one firm’s output'],
        ['Price', 'determined **here**', '**taken** from there'],
        ['What is decided', 'the market price', 'this firm’s quantity'],
        ['Modules', '2 through 6', '7 through 10'],
      ] },

    { t: 'example', title: 'Orange juice', x: 'The market for orange juice clears at \\$100. On the market diagram that is one point, where $D$ crosses $S$. Carry that \\$100 across to the individual firm’s diagram and it becomes an entire **horizontal line**. The firm can sell as much as it wants at \\$100 and nothing at all above it.' },
    { t: 'key', x: 'The two graphs share a price axis and nothing else. Their quantity axes differ by orders of magnitude — millions of gallons against one bottler’s crates. Drawn side by side at the same height, with the firm’s flat line sitting at the market’s $P*$, that pair of pictures **is** what price-taking means.' },
    { t: 'p', x: 'Capital $D$ and $S$ belong to the market; lowercase $d$ and $q*$ belong to the firm. The course’s own graphing conventions already assume this — the firm-level rules are written with $q*$ — and never state it.' },

    { t: 'p', x: 'A callback worth making out loud: a horizontal demand curve is the **perfectly elastic** case from Module 5, $Ed = inf$. It looked like a useless extreme there. It is the demand curve facing every firm in perfect competition. One wheat farmer raising price by a cent sells zero, because buyers have thousands of identical alternatives.' },

    { t: 'h', x: 'The three revenue measures' },
    { t: 'table',
      head: ['Concept', 'Formula', 'In perfect competition'],
      rows: [
        ['Total revenue', '$TR = P times Q$', '—'],
        ['Average revenue', '$AR = frac(TR, Q)$', 'equals $P$ always, in every structure'],
        ['Marginal revenue', '$MR = frac(Delta TR, Delta Q)$', 'equals $P$, and is constant, because every extra unit sells at the same market price'],
      ] },
    { t: 'p', x: 'Take the two identities apart. $AR = frac(P times Q, Q) = P$ is arithmetic and holds everywhere, which is why the **AR curve is the demand curve** on any diagram you will ever draw. $MR = P$ is the special one: it holds only because the price taker never has to cut price to sell one more unit. That single fact is what Module 9 removes.' },
    { t: 'key', x: 'The price-taker identity: $P = MR = AR$. One horizontal line does all three jobs, which is why it gets labelled $d = MR = AR = P$.' },
    { t: 'p', x: 'Quick check from the notes: a firm sells 20 units at \\$10. $TR$ = \\$200. $AR$ = \\$10. $MR$ = \\$10. The 21st unit would bring in another \\$10, the same as the first.' },

    { t: 'trap', x: 'Drawing a supply curve on a firm diagram. There is no $S$ curve on **any** firm diagram, in any structure. What people mistake for one is $MC$ — and in perfect competition that is nearly right, for a reason built in the shutdown lesson.' },

    { t: 'exam', x: 'Both diagrams need both axes labelled, every time. Market: price on the vertical, quantity on the horizontal, curves named $D_1$ and $S_1$. Firm: price and cost on the vertical, the firm’s output on the horizontal, and the flat line named in full as $d = MR = AR = P$. An unnamed line is ambiguous the moment anything shifts.' },
    { t: 'exam', x: 'A graph on its own is what the instructor calls a "gray area." Attach the cause-and-effect chain in writing — market price set here, firm accepts it there, firm picks quantity — even when the question only asked for the picture.' },

    { t: 'p', x: 'One open item to know about: the screencast that runs the orange juice comparison has **unconfirmed attribution**. Its content matches the course description of that screencast, but the delivery does not clearly match the instructor’s other recordings. The economics is standard either way.' },
  ],

  /* ------------------------------------------------------------ 3 · golden-rule -- */

  'golden-rule': [
    { t: 'p', x: 'After this page you can find the profit-maximising quantity from a table or a graph, and say in one sentence why each quantity on either side of it is worse.' },
    { t: 'key', x: 'The Golden Rule: produce where $MR = MC$. This holds in **every** market structure. Nothing in Modules 9 or 10 changes it.' },
    { t: 'p', x: 'In perfect competition it can equivalently be written $P = MC$, because $MR = P$ for a price taker. That is a shortcut for this structure only — write $MR = MC$ if you want one rule that survives the next two modules.' },
    { t: 'p', x: 'The course states a second equivalent version: produce where $TR$ exceeds $TC$ by the greatest amount. Different route, same answer. The marginal version is faster because it needs two numbers instead of two columns.' },

    { t: 'h', x: 'Why every other quantity is worse' },
    { t: 'p', x: 'The argument is a comparison of one extra unit, run twice.' },
    { t: 'chain', x: ['below $q*$, $MC$ sits under the price line', 'the next unit earns more than it costs', 'profit rises', 'keep expanding'] },
    { t: 'chain', x: ['beyond $q*$, $MC$ sits above the price line', 'the next unit costs more than it earns', 'profit falls', 'cut back'] },
    { t: 'p', x: 'Both pressures point at the same place, and they stop pointing exactly where $MR = MC$. That is why the intersection is the answer rather than a coincidence of the drawing.' },

    { t: 'example', title: 'The worked table', x: 'In the course’s table $MR = MC$ = \\$5 at $Q = 4$, and total profit is tied at \\$4 for both $Q = 3$ and $Q = 4$. The target output is **$Q = 4$**. $MR = MC$ is the signal to stop expanding *there*, and beyond it $MC$ exceeds $MR$, so 4 is where the climb ends. The earlier quantity with the same profit is not the rule’s answer.' },
    { t: 'trap', x: 'Picking the quantity with the highest profit **per unit**. The firm is not maximising per-unit profit, it is maximising total profit, and the two peak at different quantities. A tie in the table is a distractor, not an ambiguity.' },
    { t: 'example', title: 'The marginal cost table question', x: 'From the Module 8 problem set: the profit-maximising output is $Q = 14$ units, where $MC = MR$ = \\$13. Find the row where the two columns meet and stop there — do not scan for the largest gap between them.' },

    { t: 'exam', x: 'On the graph, $q*$ is where $MC$ crosses the horizontal $d = MR = AR = P$ line. Mark it, drop a line to the quantity axis, and label the axes. Naming the flat line in full is what makes the crossing readable as $MR = MC$ rather than as an unexplained intersection.' },
    { t: 'p', x: 'The instructor stated explicitly that the numbers in these teaching tables are **arbitrary**, chosen for illustration rather than realism. Do not try to reconcile them with any other example in the course.' },
    { t: 'key', x: '$MR = MC$ tells you **how much to make**. It says nothing about whether you made money. That is the next page, and it is a different comparison against a different curve.' },
  ],

  /* -------------------------------------------------- 4 · profit-loss-breakeven -- */

  'profit-loss-breakeven': [
    { t: 'p', x: 'After this page you can take a quantity you already found, decide whether the firm is making money, compute the rectangle, and explain why zero economic profit is a resting point rather than a failure.' },
    { t: 'p', x: 'The quantity came from $MR = MC$. The verdict comes from a second comparison, at that same quantity, against $ATC$.' },

    { t: 'table',
      head: ['Test at $q*$', 'Outcome'],
      rows: [
        ['$P > ATC$', 'Economic profit'],
        ['$P = ATC$', 'Breakeven — zero economic profit'],
        ['$P < ATC$', 'Economic loss'],
      ] },
    { t: 'p', x: 'The formula behind the table is $Profit = (P - ATC) times Q$ — the rectangle between the price line and the $ATC$ curve, out to $q*$. The shortcut is that $Q$ appears in both $TR = P times Q$ and $TC = ATC times Q$, so it cancels out of the comparison and you can rank the two per-unit figures directly.' },

    { t: 'example', title: 'The three cases — the same firm each time', x: 'All three use $q*$ = 50 and $P*$ = \\$5, so $TR$ = \\$250 every time. Only $ATC$ moves.' },
    { t: 'table',
      head: ['$ATC$', '$TC$', 'Result'],
      rows: [
        ['\\$3', '\\$150', 'Profit of \\$100'],
        ['\\$5', '\\$250', 'Breakeven, zero economic profit'],
        ['\\$7', '\\$350', 'Loss of \\$100'],
      ] },
    { t: 'trap', x: 'The loss rectangle is exactly the same **size** as the profit rectangle and means the opposite thing. Do not read the area and stop. Check which curve is on top: price above $ATC$ is profit, $ATC$ above price is loss.' },

    { t: 'h', x: 'Economic profit against accounting profit' },
    { t: 'p', x: '**Accounting profit** subtracts only explicit costs — the money that left the bank. **Economic profit** subtracts explicit costs **and implicit** ones, the opportunity costs of everything the owner put in and could have used elsewhere. Every profit statement in this unit is the economic one.' },
    { t: 'example', title: 'What the difference is worth in dollars', x: 'An accountant reports the shop earned \\$80,000 last year. The owner turned down a \\$95,000 salary to run it, and has \\$200,000 of her own money in the business that could earn 5 percent elsewhere. Economic profit is \\$80,000 minus \\$95,000 minus \\$10,000 = **minus \\$25,000**. The shop is accounting-profitable and economically failing. She is paying \\$25,000 a year for the privilege of running it, and the resources should move.' },
    { t: 'key', x: 'Read the long-run result through that arithmetic. **Zero economic profit means the owner’s forgone salary and forgone return are being paid in full, with nothing left over.** That is why entry stops there. Nobody is working for free; there is no bonus for entering rather than doing the next best thing.' },
    { t: 'trap', x: '"Zero profit" is catastrophic language in ordinary business English, and "breakeven" sounds like survival at best. Neither is what the term means here. A firm at zero economic profit has a **positive** accounting profit and is earning exactly its opportunity cost.' },

    { t: 'h', x: 'Reading it off the diagram' },
    { t: 'p', x: 'Go up from $q*$ to the price line and across for $P$; up from $q*$ to $ATC$ and across for cost per unit; the block between them out to $q*$ is the profit or the loss. Two labelled areas from the Module 8 problem set: the region **edbg** is Total Fixed Cost = \\$4,000, and the region **edcf** is the Loss = \\$1,000.' },
    { t: 'exam', x: 'Shade the rectangle and label it — "profit" or "loss," not an unlabelled box — and label both axes. Then write the sentence: at $q*$, price is above or below $ATC$ by this much, times this many units. The shaded area alone is treated as incomplete.' },
  ],

  /* ---------------------------------------------------------------- 5 · shutdown -- */

  'shutdown': [
    { t: 'p', x: 'After this page you can decide whether a loss-making firm should keep its doors open, defend the answer with the arithmetic rather than the rule, and say where the supply curve you have been drawing since Module 3 actually comes from.' },
    { t: 'p', x: 'Two questions get asked about the same firm and they are not the same question.' },
    { t: 'list', ordered: false, x: [
      '**Am I making money?** Compare $P$ to $ATC$, because $ATC$ counts everything.',
      '**Should I stop?** Compare $P$ to $AVC$, because the fixed cost gets paid in both branches and cancels out of the comparison.',
    ] },
    { t: 'key', x: 'The shutdown rule compares price to $AVC$, not to $ATC$. Operate if $P >= AVC$. Shut down if $P < AVC$.' },

    { t: 'h', x: 'Why the fixed cost drops out' },
    { t: 'p', x: 'Write both options as losses and compare them.' },
    { t: 'list', ordered: false, x: [
      'Operate: loss = $FC - (P - AVC) times Q$',
      'Shut down: loss = $FC$',
    ] },
    { t: 'p', x: 'The $FC$ term is in both lines, so it cannot distinguish between them. Operating is better exactly when $(P - AVC) times Q > 0$, which is exactly when $P > AVC$. That one cancellation is the entire rule.' },

    { t: 'example', title: 'Case 1 — losing money and staying open', x: '$q*$ = 50, $P*$ = \\$8, $ATC$ = \\$10, $AVC$ = \\$6, so $AFC$ = \\$4. Operating loses $(10 - 8) times 50$ = \\$100. Shutting down loses the whole fixed cost, $4 times 50$ = \\$200. Each unit sold contributes \\$8 minus \\$6 = \\$2 toward the fixed cost, and 50 units recover \\$100 of the \\$200. Keep operating.' },
    { t: 'table',
      head: ['Case', 'Numbers', 'Decision'],
      rows: [
        ['① $P$ above $AVC$, below $ATC$', '$P$ = \\$8, $ATC$ = \\$10, $AVC$ = \\$6', 'Keep operating. Loss of \\$100 beats a loss of \\$200.'],
        ['② $P = AVC$ exactly', '—', 'Indifferent. The loss equals fixed cost either way.'],
        ['③ $P$ below $AVC$', '$P$ = \\$8, $ATC$ = \\$10, $AVC$ = \\$9', 'Shut down. Producing loses more than the fixed cost alone.'],
      ] },
    { t: 'trap', x: 'The firm is losing money, so it should close. Losing money is not by itself a reason to shut. The question is never "am I losing," it is "does staying open lose **less** than closing." At $P$ = \\$8 against $AVC$ = \\$6 the answer is yes, by \\$100. The other tempting escape from case ① is to raise price to \\$10 and break even — a price taker cannot raise its price. It would sell nothing.' },
    { t: 'p', x: 'Name the general principle, because the course reuses it: **a cost that is the same under every option cannot distinguish between the options.** Fixed cost is sunk in the short run. Module 9 spends it again — a lump-sum tax leaves a monopolist’s output unchanged for the identical reason.' },

    { t: 'h', x: 'Where the supply curve comes from' },
    { t: 'p', x: 'This closes the biggest open loop in the course. You drew supply curves for eight weeks on the strength of "higher price means more profit means more output," which is a motivation and not a derivation. Here is the derivation: a price taker faces $P = MR$ and produces where $MR = MC$, so for **any** price you hand it, the firm reads its quantity straight off its $MC$ curve. A rule that maps each price to a quantity supplied is a supply curve.' },
    { t: 'key', x: 'The firm’s short-run supply curve **is** its $MC$ curve — but only the portion above minimum $AVC$. Below that price the answer flips to zero and the curve jumps to the vertical axis.' },
    { t: 'p', x: 'Market supply is one more step: at each price, ask every firm how much it wants to make and add the quantities across. If 100 identical farmers each supply 50 bushels at \\$6, market supply at \\$6 is 5,000 bushels. That is the Module 3 curve, finally built from parts — and it slopes up because $MC$ slopes up.' },

    { t: 'exam', x: 'The shutdown diagram needs four things named: $MC$, $ATC$, $AVC$ and the horizontal price line. $AVC$ is the one students leave off, and without it the diagram cannot answer the question that was asked. Label both axes — price and cost on the vertical, output on the horizontal.' },
    { t: 'exam', x: 'Write the comparison out as a chain, not as a verdict: price covers all of $AVC$ plus part of $AFC$, so operating recovers this much of the fixed cost, so the loss from operating is smaller than the loss from closing. The instructor grades the reasoning, and the bare answer is a gray area.' },
  ],

  /* ------------------------------------------------------------- 6 · pc-long-run -- */

  'pc-long-run': [
    { t: 'p', x: 'After this page you can trace profit into entry and entry into zero profit, run the same story backwards for losses, and say what the long-run equilibrium looks like on both diagrams at once.' },
    { t: 'p', x: 'Nothing new is introduced here. It is the short-run firm plus one characteristic you already have: free entry and exit.' },

    { t: 'chain', x: ['firms earn positive economic profit', 'new firms enter', 'industry supply increases, $S_1$ to $S_2$', 'market price falls', 'entry stops once $P = ATC$', 'zero economic profit'] },
    { t: 'p', x: 'The assigned video calls the entrants "sharks." They are attracted by the profit and they compete it away by their own arrival. No firm did anything wrong; the profit signal did its job.' },
    { t: 'chain', x: ['firms take economic losses', 'some firms exit', 'industry supply falls', 'market price rises', 'exit stops once $P = ATC$', 'survivors break even'] },

    { t: 'p', x: 'On the pair of diagrams, the action is in the market and the consequence is at the firm. The market’s supply curve shifts from $S_1$ to $S_2$ and the equilibrium price falls. The firm’s horizontal demand line drops with it, from $d_1$ to $d_2$, and the firm slides down its own $MC$ curve to a smaller $q*$. The firm never shifted anything — it was handed a new price.' },
    { t: 'key', x: 'At the long-run resting point, $P = MR = MC$ and $P$ = minimum $ATC$, all at the same quantity. The firm is making the right amount and making it as cheaply as it can. Both of those are graded ideas, under the names allocative and productive efficiency — see the last two lessons in this unit.' },
    { t: 'p', x: 'And zero economic profit is where it stops for a reason you already computed: at that point the owner’s forgone salary and forgone return are being paid in full. There is no bonus left to attract the next entrant.' },
    { t: 'trap', x: 'Zero economic profit means firms start leaving. It does not. Exit is triggered by economic **loss**, not by zero profit. Zero is the resting state, which is why the process stops there instead of overshooting.' },
    { t: 'key', x: 'This is the structural contrast the whole rest of the unit turns on. Profit survives the long run only where **entry is blocked**. Perfect competition has no blockade, so it has no long-run profit.' },

    { t: 'exam', x: 'Draw both diagrams side by side and name $S_1$ and $S_2$ on the market, $d_1$ and $d_2$ on the firm. Direction has to be readable without arrows. Label both axes on both graphs, and note that the market’s quantity axis is the industry’s output while the firm’s is one firm’s output.' },
    { t: 'exam', x: 'Attach the flowchart. Profit, entry, supply increases, price falls, profit gone. She has said the graph alone is incomplete, and this is the topic where the graph understates the most of what you know — the picture shows one shift, the chain shows why it happened and where it stops.' },

    { t: 'h', x: 'Does perfect competition exist? Graddy on the Fulton Fish Market' },
    { t: 'p', x: 'Kathryn Graddy studied the Fulton Fish Market in New York — a market Alfred Marshall himself had used to illustrate competition. Many buyers, many sellers, an identical commodity. Her findings cut against two of the four characteristics.' },
    { t: 'example', title: 'Finding 1 — information was not perfect', x: 'Sellers charged **different prices to different buyers for identical fish**, and the buyers did not know it. Characteristic 3 fails. Carry this forward: charging different buyers different prices for the same good is textbook **price discrimination**, which is monopoly behaviour, and it shows up again in Module 9.' },
    { t: 'example', title: 'Finding 2 — the barriers were invisible', x: 'Stalls sat **visibly empty**, which should have pulled in new sellers. They did not come, because the market’s reputation for organized crime deterred entry. Characteristic 4 fails. A barrier can be real without being legal, formal or visible on any chart.' },
    { t: 'p', x: 'Her conclusion: perfect competition rarely if ever exists in the real world, but it remains a useful **theoretical benchmark** — the standard real markets get measured against.' },
    { t: 'exam', x: 'The question this paper is set up to ask is "give two reasons the Fulton Fish Market was not perfectly competitive." Name the finding **and** the characteristic it breaks. Two findings, two characteristics, and the benchmark conclusion as the closing sentence.' },
  ],

  /* --------------------------------------------------------- 7 · monopoly-basics -- */

  'monopoly-basics': [
    { t: 'p', x: 'After this page you can define pure monopoly, say precisely what a price maker can and cannot do, classify any barrier into one of three kinds, and explain why profit survives the long run here and nowhere else.' },
    { t: 'p', x: 'A **pure monopoly** is a market with a single seller. The firm is the industry. It exists because other firms cannot get in, which is to say: because of barriers to entry.' },
    { t: 'list', ordered: true, x: [
      '**One firm** is the entire industry.',
      '**Unique product**, with no close substitutes.',
      '**Blocked entry** — barriers keep competitors out.',
      'The firm is a **price maker**, not a price taker.',
      'It faces the **entire market demand curve**, which slopes downward.',
    ] },
    { t: 'p', x: 'Perfect competition and monopoly are the two ends of the spectrum. Same optimisation rule, opposite demand curve shape, and every difference in outcome follows from that one difference.' },

    { t: 'p', x: 'The reading gives its own list of five recognisable characteristics, worded slightly differently from the one above. If a question asks for "the characteristics of a monopoly", this is the list it is quoting.' },

    { t: 'table', head: ['The reading’s five', 'What it means'], rows: [
      ['**Profit maximiser**', 'With no competition the firm can hold price above the competitive level.'],
      ['**Price maker**', 'It sets price by choosing quantity — the two are not independent choices.'],
      ['**High barriers to entry**', 'Other sellers cannot get in.'],
      ['**Single seller**', 'One firm produces all the output. For practical purposes the firm *is* the industry.'],
      ['**Price discrimination**', 'It can vary price and quantity across buyers, which a price taker cannot do.'],
    ] },

    { t: 'exam', x: 'Two lists for one concept is a marking hazard. "Unique product with no close substitutes" and "faces the entire market demand curve" are on the characteristics list at the top; "profit maximiser" and "price discrimination" are on the reading’s five. They describe the same structure. Give whichever list the question’s wording is drawn from, and if in doubt, name **single seller, blocked entry, price maker** — those three appear on both.' },
    { t: 'p', x: 'Pure monopoly is rare. What you actually meet is **monopoly power** — partial rather than absolute control over price and output. The near-monopoly examples the course gives are Microsoft Windows, patented prescription drugs and cable companies.' },

    { t: 'h', x: 'What a price maker cannot do' },
    { t: 'p', x: '"Price maker" reads like unlimited pricing power, which invites the obvious question: if the monopolist sets the price, why not charge \\$1,000? It may charge \\$1,000. Nobody stops it. The **demand curve** stops it: at \\$1,000 quantity demanded may be zero, and $TR$ = 1,000 times 0 = 0. The monopolist chooses a point on the demand curve and the curve supplies the other coordinate. Raise price and quantity sold falls; lower price and quantity sold rises.' },
    { t: 'key', x: 'A monopolist cannot set price and quantity independently. Monopoly power is power over **which point**, not power over buyers.' },
    { t: 'trap', x: 'A monopolist is guaranteed a profit. It is not. If demand sits below $ATC$ everywhere, the best available point is still a loss, and the firm faces the same shutdown test as anyone else — $P$ against $AVC$. Every worked monopoly example in the course happens to be profitable, which is why this never feels real. A second consequence of the same point: a monopolist has **no supply curve at all**, because a supply curve means quantity as a function of a price handed to you from outside, and nobody hands a monopolist a price.' },

    { t: 'h', x: 'Barriers to entry — three sources' },
    { t: 'table',
      head: ['Kind', 'How it works', 'Course examples'],
      rows: [
        ['**Legal**', 'The state grants or withholds the right to operate.', 'Government franchise — the postal service in most countries. Licensing — stylists, bartenders, contractors, electricians, plumbers. **Patents**.'],
        ['**Natural monopoly**', 'One large firm can supply the whole market at lower cost than several smaller ones could, because of **economies of scale** — $ATC$ keeps falling as output expands.', 'Public utilities: water, gas, electricity. Cheaper for one firm to lay one set of pipes than for rivals to lay a maze of duplicates.'],
        ['**Control of a key input**', 'Own the input and nobody else can make the product.', '**Alcoa** held aluminium through control of **bauxite**, late 1800s to the early 1940s. **De Beers** held roughly **80 percent** of world diamond output; today under 40 percent, broken by new deposits in Russia, Canada and Australia.'],
      ] },
    { t: 'p', x: 'The patent argument is worth stating in full because the course asks for it: developing a new drug or chip can cost millions, and without patent protection competitors would **free ride** on the discovery, so nobody would invent in the first place. The patent buys years of monopoly profit as the price of the invention existing.' },
    { t: 'p', x: 'Natural monopoly has a test hiding inside it, once you have $LRATC$: a natural monopoly exists when **market demand crosses $LRATC$ while $LRATC$ is still falling**. Minimum efficient scale is large relative to the whole market, so one firm at full scale beats two firms at half scale each. That is what "cheaper for one firm" means precisely.' },
    { t: 'example', title: 'Where economies of scale come from — the reading’s challenge problem', x: 'A firm has start-up costs of **\\$2,000,000** and a marginal cost that stays constant at **\\$20 a unit**. So $TC = \\$2,000,000 + \\$20Q$, and average total cost is that divided by $Q$.' },

    { t: 'table', head: ['Output', 'Total cost', '$ATC$'], rows: [
      ['10,000', '\\$2,000,000 + \\$200,000 = \\$2,200,000', '**\\$220**'],
      ['50,000', '\\$2,000,000 + \\$1,000,000 = \\$3,000,000', '**\\$60**'],
      ['100,000', '\\$2,000,000 + \\$2,000,000 = \\$4,000,000', '**\\$40**'],
    ] },

    { t: 'p', x: 'Marginal cost never moves — every unit costs \\$20 to make, at any scale. Average total cost collapses from \\$220 to \\$40 anyway, because the \\$2,000,000 is being spread over more and more units. That is $AFC$ falling toward zero, the asymptote from Module 7, and here it *is* the economies of scale. At a \\$25 price the firm breaks even where $\\$25Q = \\$2,000,000 + \\$20Q$, so $\\$5Q = \\$2,000,000$ and $Q = $ **400,000 units** — and $ATC$ at 400,000 is exactly \\$25, which is what breaking even means.' },

    { t: 'key', x: 'A cost structure like this is what makes a natural monopoly natural. One firm at 400,000 units has average cost \\$25; two firms at 200,000 each pay the \\$2,000,000 twice and land at \\$30 apiece. Splitting the market makes the good more expensive to produce, which is the whole argument for letting one firm serve it.' },

    { t: 'p', x: 'The course adds its own caveat to the third kind: **control of a resource is rarely durable**. Goods trade internationally, resources are widely owned, and close substitutes tend to appear. De Beers going from 80 percent to under 40 is the illustration.' },
    { t: 'p', x: 'The One Minute Economics video refuses the easy verdict: barriers are **complex and context-dependent, not good or bad in themselves**. Heavy barriers everywhere would mean startups could never get a foothold and incumbents would get a competition-free ride. But where lives are at stake barriers are justified — **air travel** is the example, since you do not want anyone launching an airline without meeting safety, capital and regulatory standards.' },

    { t: 'key', x: 'The long-run contrast, stated as one principle: **only a firm with barriers to entry can sustain economic profit in the long run.** In Module 8 profit summoned entrants who competed it away. Here the entrants cannot arrive, so the profit stays.' },
    { t: 'exam', x: 'When a question asks why monopoly profit persists, the graded answer is the comparison, not the assertion. Write the Module 8 chain — profit, entry, supply up, price down, profit gone — and then say which link barriers break.' },
  ],

  /* ---------------------------------------------------------- 8 · mr-below-price -- */

  'mr-below-price': [
    { t: 'p', x: 'After this page you can explain why marginal revenue sits below price for anyone facing a downward-sloping demand curve, put the $MR$ line in the right place on a diagram instead of guessing, and say which half of the demand curve a monopolist will never operate on.' },
    { t: 'p', x: 'The revenue formulas do not change. $TR = P times Q$. $AR = frac(TR, Q) = P$, so the $AR$ curve is still the demand curve. $MR = frac(Delta TR, Delta Q)$. What changes is that $MR$ no longer equals $P$, because selling one more unit now requires cutting the price — and not only on the new unit.' },

    { t: 'h', x: 'Two effects, pulling opposite ways' },
    { t: 'list', ordered: false, x: [
      '**Output effect**, positive: the revenue gained from selling the additional unit.',
      '**Price effect**, negative: the revenue lost because every unit that was already selling now sells for less.',
    ] },
    { t: 'example', title: 'The textbook’s four-dollar-to-three-dollar case', x: 'The firm cuts price from \\$4 to \\$3 to attract a third customer. Output effect: **plus \\$3** from the new customer. Price effect: **minus \\$2**, because the first two customers each now pay \\$1 less. $MR$ = \\$3 minus \\$2 = **\\$1**, well below the \\$3 price.' },
    { t: 'key', x: '$P > MR$ at every output level, so the $MR$ curve lies **below** the demand curve everywhere. In perfect competition the price effect is zero — the firm never has to cut price — which is the whole reason $P = MR$ there.' },
    { t: 'p', x: 'One human consequence, which the legacy prose notes: when the monopolist cuts price to reach new customers, the **existing** customers benefit too. That is the price effect seen from the other side.' },

    { t: 'h', x: 'Where exactly to draw MR' },
    { t: 'p', x: 'Both Modules 9 and 10 ask you to draw $MR$, and neither source says where to put it. Students draw some line below demand, read $MR = MC$ off it, and get a quantity that is wrong by an arbitrary amount. There is a rule.' },
    { t: 'p', x: 'For a straight-line demand curve $P = a - bQ$, total revenue is $TR = (a - bQ) times Q = aQ - bQ times Q$, so $MR = a - 2bQ$. Same vertical intercept, exactly **twice** the slope.' },
    { t: 'key', x: 'The half-way rule. $MR$ starts at the same point on the price axis as demand, and reaches the quantity axis at **half** the quantity where demand does. At any height, $MR$ sits half-way across from the price axis to the demand curve.' },
    { t: 'example', title: 'Building MR on a curve you already know', x: 'Take the hats demand curve from Module 6, purely as a line to practise on: price intercept \\$18, through $P*$ = \\$10 at $Q*$ = 4,000, so $P = 18 - 0.002Q$. Demand meets the quantity axis at $Q$ = 9,000. Therefore $MR = 18 - 0.004Q$ meets it at **$Q$ = 4,500**. Draw $MR$ from \\$18 on the price axis to 4,500 on the quantity axis. No guessing. (Hats are a competitive market, not a monopoly — this is a construction exercise on a familiar line, not a claim about the hats industry.)' },

    { t: 'h', x: 'The half of the demand curve nobody uses' },
    { t: 'p', x: 'Past $Q$ = 4,500 on that line, $MR$ turns **negative**. Below that quantity, cutting price raises total revenue; above it, cutting price lowers total revenue. Since $MC$ is always positive, $MR = MC$ can never happen where $MR$ is negative.' },
    { t: 'key', x: 'A monopolist never operates on the inelastic half of its demand curve. If it found itself there it could raise price, sell less, take in **more** revenue and spend **less** on production — better on both sides at once.' },
    { t: 'p', x: 'That welds Module 5 to Module 9. $TR$ peaks exactly where $MR$ = 0, which is exactly the midpoint of a linear demand curve, which is exactly where $Ed$ = 1. Three statements, one point on the line.' },

    { t: 'trap', x: 'Treating $MR$ as the demand curve, or reading price off $MR$. $MR$ is a bookkeeping curve — it records what the next unit adds to revenue. Nobody pays $MR$. Buyers pay the price on the demand curve.' },
    { t: 'exam', x: 'On any monopoly or monopolistic-competition diagram, $D$ and $MR$ must be **separately named**. Two downward lines with one label between them is exactly the ambiguity the instructor’s naming rule exists to prevent. Label the axes, name $D$ = $AR$ and $MR$, and keep $MR$ visibly steeper.' },
  ],

  /* --------------------------------------------------------------- 9 · three-step -- */

  'three-step': [
    { t: 'p', x: 'After this page you can run the three steps in order on any downward-sloping-demand diagram, and name what each step reads off which curve.' },
    { t: 'p', x: 'The source calls this "the key." It works for monopoly and for monopolistic competition without modification, and it is the same $MR = MC$ rule from Module 8 with the price step no longer trivial.' },
    { t: 'list', ordered: true, x: [
      'Find where $MR = MC$ and drop straight down to the quantity axis. That is $Q*$.',
      'From $Q*$ go straight **up to the demand curve**, then left to the price axis. That is $P*$. Then $TR = P* times Q*$.',
      'From $Q*$ go straight up to **$ATC$**, then left. That is cost per unit. Then $TC = ATC times Q*$.',
    ] },
    { t: 'key', x: 'Quantity comes from $MR = MC$. Price comes from the demand curve. Cost per unit comes from $ATC$. Three curves, three jobs, and they are not interchangeable.' },
    { t: 'p', x: 'Then $Profit = TR - TC$, and it shows up as the rectangle between the price line and the $ATC$ line, out to $Q*$ — the same rectangle as Module 8.' },
    { t: 'table',
      head: ['Test at $Q*$', 'Outcome'],
      rows: [
        ['$P > ATC$', 'Economic profit'],
        ['$P = ATC$', 'Breakeven'],
        ['$P < ATC$', 'Economic loss'],
      ] },

    { t: 'trap', x: 'Reading price off $MC$ or $ATC$ at $Q*$. This is the notes’ named "standard distractor" and it is logged as a recurring problem-set error. It is seductive because you have already drawn the vertical line at $Q*$, and $MC$ and $ATC$ are sitting right there on it, nearer to hand than the demand curve. **Only the demand curve says what buyers will pay.** Cost curves cannot price anything.' },
    { t: 'trap', x: 'Using the $MC$–$ATC$ intersection as the profit-maximising quantity. It is the most visually distinctive point on the diagram, and it is the right answer to a **different** question the course also asks: minimum $ATC$, or efficient scale. $MR = MC$ answers "how much should I make." $MC = ATC$ answers "where is my cost per unit lowest." Different questions, different quantities.' },
    { t: 'trap', x: 'Stopping one gridline early. The notes log this as its own recurring error. Find the intersection, then check the quantity you wrote down against the gridline directly beneath it.' },

    { t: 'p', x: 'A monopolist earning positive economic profit satisfies **both** $P > ATC$ and $P > MR = MC$. The first is what makes the profit positive. The second is what makes it a monopolist rather than a price taker — in perfect competition those two would be the same number.' },
    { t: 'p', x: 'If step 3 comes back with $ATC$ above $P$, the monopolist is losing money, and it then runs the identical shutdown test from Module 8: keep operating while $P >= AVC$, close when $P < AVC$. Barriers protect profit when there is profit. They do not manufacture demand.' },

    { t: 'exam', x: 'The graded diagram carries four named curves — $D = AR$, $MR$, $MC$, $ATC$ — both axes labelled, $Q*$ marked on the quantity axis, $P*$ marked on the price axis, and the profit or loss rectangle shaded and labelled. Then write the three steps out as sentences underneath. The picture without the argument is a gray area.' },
    { t: 'exam', x: 'Number the steps on the drawing itself: ① at the $MR = MC$ crossing, ② on the line up to demand, ③ on the line up to $ATC$. It makes step 2 visible as a deliberate choice, which is the step the marks are lost on.' },
    { t: 'trap', x: 'Carrying a number from one graph problem into another. The notes make this a standing rule for this module: every diagram uses its own parameters. A remembered $Q*$ from the previous question will look almost right, which is what makes it expensive.' },
    { t: 'p', x: 'Nothing about these three steps is specific to monopoly. Module 10 uses them unchanged. What differs between structures is the **shape of the demand curve** you run them on.' },
  ],

  /* ---------------------------------------------------------- 10 · monopoly-assessed -- */

  'monopoly-assessed': [
    { t: 'p', x: 'After this page you can give both of the course’s objections to monopoly, show them as two different regions of one diagram, shade the deadweight loss, and argue the innovation question in both directions.' },
    { t: 'p', x: '**Objection 1, equity.** Many people feel it is not fair that monopoly owners earn persistent economic profits without working harder than anyone else. **Objection 2, inefficiency.** Monopoly produces lower output at a higher price than perfect competition would; consumers carry more of the burden. The course says most economists consider the second objection the more serious one.' },

    { t: 'h', x: 'The deadweight loss, drawn' },
    { t: 'list', ordered: true, x: [
      'The competitive benchmark is where **demand crosses $MC$**. There $P = MC$ — the value of the last unit to buyers equals what it cost to make. That is allocative efficiency.',
      'The monopolist stops at **$MR = MC$**, which is to the **left** of that, and charges the higher price read up to demand.',
      'The triangle between demand and $MC$, from the monopoly quantity out to the competitive quantity, is the **deadweight loss**: units buyers valued above what they cost to make, never made.',
    ] },
    { t: 'key', x: 'The profit **rectangle** is a transfer — consumers lose it, the firm gains it, society is even. The **triangle** is destroyed — nobody gets it. That is why the course’s two objections are two claims about two different areas of one diagram: the equity objection is about the rectangle, the efficiency objection is about the triangle.' },
    { t: 'trap', x: 'Treating the monopolist’s profit rectangle as the harm to society. Every dollar in it is still in the economy, in someone else’s hands. You can object to who has it — that is objection 1 — but it is not lost. Only the triangle is lost.' },

    { t: 'h', x: 'Regulation' },
    { t: 'p', x: 'The source states the remedy in one line: governments regulate monopolies by imposing a **price ceiling at the socially optimal price**, forcing output up to the efficient level. For a natural monopoly there is a complication that makes the choice interesting. $LRATC$ is still falling in the relevant range — that is what made it natural — and whenever an average is falling the marginal lies below it. So $MC$ sits **below** $ATC$ everywhere that matters, and the regulator has to pick which of two incompatible things to get right.' },
    { t: 'table',
      head: ['Rule', 'Price set where', 'Result'],
      rows: [
        ['Marginal-cost pricing, $P = MC$', 'demand crosses $MC$', 'Allocatively efficient — but $P < ATC$, so the firm makes a loss and exits without a subsidy.'],
        ['Average-cost pricing, $P = ATC$', 'demand crosses $ATC$', 'Zero economic profit, the firm survives, output far above the monopoly level and slightly below efficient. The usual real-world compromise.'],
        ['No regulation', '$MR = MC$, price read off demand', 'Highest price, lowest output, largest deadweight loss.'],
      ] },
    { t: 'trap', x: 'Price ceilings always cause shortages and destroy surplus. In Module 6 they did, because the hats market was already at equilibrium and the ceiling pushed trade **below** the efficient quantity. A monopolist is already producing below the efficient quantity, so a well-set ceiling pushes it back **toward** efficiency and raises output. Same tool, opposite effect, because the starting point differs.' },
    { t: 'table',
      head: ['The other lever — a tax', 'What it hits', 'Effect on $MC$', 'Effect on $P$ and $Q$', 'Why'],
      rows: [
        ['Per-unit tax', 'variable cost per unit', '$MC$ shifts up', '$P$ rises, $Q$ falls', 'The marginal condition $MR = MC$ moves, so the optimal quantity moves.'],
        ['Lump-sum tax', 'a one-off, so fixed cost', '$MC$ unchanged', '$P$ and $Q$ stay put', 'The sunk-cost principle from the shutdown lesson, second use: it changes $ATC$ and total profit and never touches $MC$.'],
      ] },

    { t: 'h', x: 'Price discrimination' },
    { t: 'p', x: 'True price discrimination is **charging different buyers different prices for the same good**. If a question asks for the definition, that is the one.' },
    { t: 'list', ordered: false, x: [
      'The firm needs **market power** — a price taker cannot do it.',
      'It needs a way to **separate buyers** by willingness to pay.',
      'It needs to **prevent resale**, or the cheap buyers resell to the expensive ones and the scheme collapses.',
    ] },
    { t: 'p', x: 'How firms actually separate buyers: student and senior discounts, where age proxies for budget; airline advance-purchase fares, where flexibility proxies for business travel; and **coupons**, a device that makes price-sensitive buyers identify themselves by spending time clipping. Cross-reference to Module 8: at the Fulton Fish Market, sellers charged different buyers different prices for identical fish — price discrimination, and Graddy’s evidence that the market was not perfectly competitive. And the sharpest result: under **perfect** price discrimination, every buyer charged exactly their willingness to pay, deadweight loss disappears and output reaches the allocatively efficient quantity, while **all** consumer surplus becomes profit. Maximum efficiency, zero consumer surplus. Efficient and fair are different words.' },

    { t: 'h', x: 'Does monopoly kill innovation?' },
    { t: 'p', x: '**Against.** Lack of competition undermines technological advancement; monopolists get comfortable collecting profits and stop improving. The case is **American railroads**, which held strong monopoly power early last century, spent little on research, and did not push to improve rail transport. Advances in **substitute** modes — cars, trucks, aeroplanes — eventually destroyed their monopoly power for them. **For.** Many near-monopolists were major innovators: **Microsoft, IBM, Polaroid, Xerox**. Innovation is often **how monopoly is obtained** in the first place, since patents grant monopoly over new products and cost-saving technology. A monopolist still wants more profit, so any innovation that lowers cost or expands revenue pays. And **patents expire**, which is a standing incentive to keep innovating to earn new ones.' },

    { t: 'exam', x: 'Shade the deadweight loss and label it, and label the profit rectangle **separately**. An answer that shades one region and calls it "the cost of monopoly" has merged the two objections. Both axes labelled, all four curves named, and the competitive benchmark quantity marked as well as $Q*$. In the written half, give both objections, say which one most economists weight more heavily, and give the innovation debate in both directions — a one-sided answer loses marks even when the side is argued well. The taxation contrast is standard theory that appears nowhere in this course’s notes: know it, do not expect it.' },
  ],

  /* ------------------------------------------------------------------ 11 · mon-comp -- */

  'mon-comp': [
    { t: 'p', x: 'After this page you can define monopolistic competition, place its demand curve on the contrast chain between the other two structures, and graph its short run using the method you already have.' },
    { t: 'p', x: 'One of the assigned videos calls it the **"love child" of perfect competition and monopoly**, and the framing is worth keeping because it is accurate. From perfect competition it borrows many firms and free entry. From monopoly it borrows a downward-sloping demand curve. It sits closer to competition.' },
    { t: 'key', x: 'The reading builds the whole theory on **three** characteristics, and names them in this order: **product differentiation**, **many sellers**, **free entry**. If you are asked to list them, list three. Everything else — the flat downward-sloping demand curve, the sliver of market power, zero profit in the long run — is a consequence of those three rather than a fourth item alongside them.' },

    { t: 'h', x: 'Product differentiation' },

    { t: 'p', x: '**Product differentiation** is the accentuation of unique product qualities, real or perceived, to develop a specific product identity. Read that definition twice, because the load-bearing phrase is _real or perceived_.' },

    { t: 'key', x: 'What matters is the **buyer’s belief** that the products are not the same — whether or not they actually differ. Aspirin is aspirin, and store-brand cold medicine is chemically the same as the branded box beside it, but the brands sell at different prices because buyers treat them as different goods. Coke or Pepsi is the same question. Differentiation is a fact about demand, not about chemistry.' },

    { t: 'p', x: 'That is what gives each seller its own downward-sloping demand curve. If buyers thought every coffee shop was identical, one shop raising its price would lose every customer — the perfectly elastic case from perfect competition. Because buyers believe the shops differ, a price rise loses some customers and keeps others. The reading names four sources.' },

    { t: 'table', head: ['Source', 'What it is', 'The reading’s examples'], rows: [
      ['**Physical differences**', 'The primary source. The goods genuinely differ in a way buyers can taste, feel or use.', 'Dreyer’s and Breyers ice cream; Nike and Asics running shoes; Taco Bell and Del Taco'],
      ['**Prestige**', 'Buyers want to be seen with a particular brand — or deliberately with the off brand. Matters most for gifts.', 'Cuban cigars, Godiva chocolates, Rolex watches'],
      ['**Location**', 'A major differentiator in retail, because shoppers will not travel far for a near-identical item.', 'Convenience stores and service-station mini-marts; gasoline, where brands barely differ so the corner decides; restaurants with a view of the city, ocean or mountains'],
      ['**Service**', 'Speed, friendliness, and return policy.', 'Lenient returns; how fast and how well a restaurant serves you'],
    ] },

    { t: 'trap', x: 'Gasoline looks like the textbook homogeneous product — most buyers agree the brands barely differ — so it is tempting to file petrol stations under perfect competition. The reading uses it as a **location** example instead. The product is undifferentiated; the *seller* is differentiated, by being the one at the junction you are already sitting at. Differentiation does not have to live in the good itself.' },

    { t: 'h', x: 'Many sellers, and why it matters' },

    { t: 'p', x: 'With many firms competing for the same customers, any one firm has little control over — or even interest in — what the others do. A restaurant can change its prices or improve its service **without a retaliatory move** from its competitors. The reading gives the reason in cost terms: the time and effort needed to learn about a rival’s change would carry a marginal cost greater than the marginal benefit of knowing. So nobody bothers watching.' },

    { t: 'key', x: 'No retaliation is the dividing line. A monopolistically competitive firm sets its price against its own demand curve and ignores everyone else. That is why this structure has no strategic behaviour in it — each firm optimises alone.' },

    { t: 'h', x: 'Free entry, and why it matters' },

    { t: 'p', x: 'Entry is relatively unrestricted: a new firm can easily start producing a close substitute for an existing product, as happens constantly with restaurants, styling salons, barber shops and retail generally. The consequence is the one that matters for the graph: **because entry is relatively free, economic profits tend to be eliminated in the long run, exactly as in perfect competition.** The long-run result later in this unit is not a new fact — it is this characteristic, drawn.' },
    { t: 'p', x: 'This is the structure that describes most of the businesses you actually deal with. The course’s examples: restaurants, clothing stores, beauty salons, video stores, hardware stores, coffee houses. A coffee house has many rivals and low barriers, which is the competitive side, and differs by location, décor, products and service, which is the sliver of market power. A restaurant holds a "monopoly" over its own name, menu, service and location while competing with everyone else selling prepared meals. The episode series runs the **toothbrush** example: dozens of brands, all recognisably the same product, each slightly different.' },
    { t: 'p', x: 'Sellers here can be regarded as monopolists of their own particular brands — but competing against many firms selling brands that are similar without being identical.' },

    { t: 'h', x: 'The firm’s demand curve' },
    { t: 'p', x: 'Demand facing each producer is a small fraction of overall market demand, and it is **highly but not perfectly elastic** — so the curve slopes downward and is fairly flat. Raise your price a little and most, though not all, of your customers go next door.' },
    { t: 'key', x: 'The contrast chain worth memorising: perfect competition = **horizontal** demand, no price control → monopolistic competition = **downward-sloping and fairly flat**, a little price control → monopoly = **downward-sloping and steeper**, substantial price control. The flatness is the amount of market power, drawn.' },

    { t: 'h', x: 'Graphing the short run' },
    { t: 'p', x: 'Treat it exactly like the monopoly graph. Downward-sloping demand means $MR$ lies below demand and hits the quantity axis half-way along, by the same half-way rule. Add $MC$. Then $MR = MC$ gives $q*$, up to the demand curve gives $P*$, up to $ATC$ gives cost per unit.' },
    { t: 'p', x: 'In the short run the firm **behaves like a monopolist**: it can make money, lose money, or break even. It has enough market power to set a price above or below its own cost per unit, and which one happens is read off the diagram, not assumed.' },

    { t: 'example', title: 'Diagram B from the Module 10 problem set', x: '$MR = MC$ at **$Q$ = 400 units per week**, and reading up to the demand curve gives **$P$ = \\$30**. At 400 units, $MC$ also happens to cross $ATC$ on this particular diagram — a coincidence of these parameters, not a rule.' },
    { t: 'trap', x: 'On Diagram B, 350 units is the trap answer. At 350, $MR$ still exceeds $MC$, so the firm would gain by expanding. Every unit where $MR > MC$ is a unit worth making.' },
    { t: 'trap', x: 'Carrying numbers between the module’s two diagrams. Diagram A and Diagram B use different parameters, and the notes make a standing rule of never mixing them. A \\$30 remembered from B tells you nothing about A.' },

    { t: 'exam', x: 'Label both axes — price and cost vertical, output horizontal. Name $d$, $MR$, $MC$ and $ATC$ separately, with $MR$ visibly steeper than $d$. Mark $q*$ on the quantity axis and $P*$ on the price axis, shade the profit or loss rectangle, and write the three steps out underneath.' },
    { t: 'exam', x: 'Use lowercase $d$ and $q*$ here. This is a firm diagram, not a market diagram, and the course’s conventions reserve capital $D$ and $S$ for the market.' },
  ],

  /* -------------------------------------------------------- 12 · mon-comp-long-run -- */

  'mon-comp-long-run': [
    { t: 'p', x: 'After this page you can show why entry drives profit to zero here as it does in perfect competition, but at a tangency rather than at minimum $ATC$, and name what the gap between those two quantities is called.' },
    { t: 'p', x: 'The mechanism is Module 8’s, with one change: entry does not shift a market supply curve and hand the firm a new price. It takes the firm’s **customers**, so it shifts the firm’s own demand curve. Very little market power plus free entry and exit is enough to drive profit to zero, without identical products and without a horizontal demand curve.' },
    { t: 'chain', x: ['a firm earns short-run profit', 'other firms see it and enter', 'entrants draw customers away', 'the firm’s demand shifts left, $d_1$ to $d_2$, and $MR$ with it', 'profit shrinks to zero and entry stops'] },
    { t: 'chain', x: ['a firm takes a short-run loss', 'some firms exit', 'their customers move to the sellers who remain', 'the survivors’ demand curves increase', 'losses close to zero and exit stops'] },
    { t: 'key', x: 'Entry continues as long as profits still exist, until there are none left to be had, and in the long run the firm **behaves like a perfectly competitive one**: it breaks even. The condition, stated precisely: **$ATC$ touches the demand curve exactly at the output where $MR = MC$.** At that point the $TR$ rectangle and the $TC$ rectangle are identical, so profit is zero. It is tangency **at that output**, not $ATC$ at its minimum.' },
    { t: 'trap', x: 'Reading the tangency as the minimum of $ATC$. They are different points on the diagram and they sit at different quantities. Tangency is where a downward-sloping demand curve grazes $ATC$ — and a line sloping down can only be tangent to a U-shaped curve on the U’s **falling** side, which is to the left of the minimum. That is the whole result.' },

    { t: 'h', x: 'Excess capacity' },
    { t: 'p', x: 'A perfectly competitive firm in long-run equilibrium operates at its most efficient point, the lowest per-unit cost on the $LRATC$ curve. A monopolistically competitive firm always operates slightly short of that: **higher cost per unit, fewer units**. The gap between $q*$ and the minimum-$ATC$ quantity is the result — and the course describes it clearly while **never naming it**. The textbook term is **excess capacity**. Learn the term in case an exam uses it, and be ready to define it from the diagram if it does not.' },

    { t: 'example', title: 'Diagram A from the Module 10 problem set', x: '$MR = MC$ at **$Q$ = 300**. The \\$18 gridline is the **minimum** of $ATC$, and that minimum occurs at a higher quantity, around $Q$ = 350. So $ATC$ read at $Q$ = 300 sits slightly **above** \\$18 — between \\$18 and \\$20. This is excess capacity in the actual numbers: the firm is 50 units short of its own cheapest scale.' },
    { t: 'trap', x: 'Answering exactly \\$18 for $ATC$ at $Q$ = 300 on Diagram A. That reading was argued and rejected: \\$18 is the $ATC$ minimum, and the minimum and the $MR = MC$ intersection happen at different quantities on this graph. Read the curve at the quantity you were asked about.' },

    { t: 'h', x: 'Two efficiencies, which the course uses one word for' },
    { t: 'p', x: 'Module 6 called equilibrium efficient because total surplus is maximised. Module 9 calls monopoly inefficient because it restricts output. Module 10 says this firm operates short of peak efficiency. Those are **two different concepts** wearing the same word, and separating them makes the whole comparison table readable.' },
    { t: 'table',
      head: ['', 'Allocative efficiency', 'Productive efficiency'],
      rows: [
        ['The question', 'Are we making the **right amount**?', 'Are we making it **as cheaply as possible**?'],
        ['The test', '$P = MC$ — the value of the last unit to buyers equals what it cost to make', 'produce at **minimum $ATC$**'],
        ['It fails when', '$P > MC$, so units worth more than they cost never get made', 'operating on either slope of the $ATC$ curve'],
      ] },
    { t: 'p', x: 'A monopolistically competitive firm in long-run equilibrium fails **both**. $P > MR = MC$, so it is not allocatively efficient. Its tangency sits left of minimum $ATC$, so it is not productively efficient. What it does get right is zero economic profit — it is not overcharging in the profit sense, it is overcharging in the marginal sense.' },

    { t: 'exam', x: 'Name $d_1$ and $d_2$, and $MR_1$ and $MR_2$, when you show entry. The direction of the shift has to be readable without arrows, and this is a leftward shift of the firm’s own demand curve — not a movement, and not a market-level shift. Then attach the flowchart: profit, entry, customers drawn away, demand shifts left, breakeven.' },
    { t: 'exam', x: 'On the long-run diagram, mark the tangency point and the minimum of $ATC$ as **two separate points**, and label the horizontal gap between their quantities. That gap is the answer to the excess-capacity question, and marking one point does not show it.' },
  ],

  /* ------------------------------------------------------- 13 · compare-structures -- */

  'compare-structures': [
    { t: 'p', x: 'After this page you can reproduce the comparison table from memory and, more usefully, regenerate it from a single difference instead of memorising thirteen rows.' },
    { t: 'table',
      head: ['', 'Perfect competition', 'Monopolistic competition', 'Monopoly'],
      rows: [
        ['Number of firms', 'Very many', 'Many', 'One'],
        ['Product', 'Identical, homogeneous', 'Differentiated but highly substitutable', 'Unique, no close substitutes'],
        ['Entry and exit', 'Free', 'Easy', 'Blocked by barriers'],
        ['Firm’s demand curve', 'Horizontal, perfectly elastic', 'Downward-sloping, fairly flat', 'Downward-sloping, steeper'],
        ['Price control', 'None — price taker', 'A little', 'Substantial — price maker'],
        ['Revenue identity', '$P = MR = AR$', '$P > MR$', '$P > MR$'],
        ['Profit rule', '$MR = MC$', '$MR = MC$', '$MR = MC$'],
        ['Equivalent form', '$P = MC$', '—', '—'],
        ['Where price is read', 'the horizontal price line', 'the demand curve at $q*$', 'the demand curve at $Q*$'],
        ['Short-run outcome', 'Profit, loss or breakeven', 'Profit, loss or breakeven', 'Profit, loss or breakeven'],
        ['Long-run profit', 'Zero', 'Zero', 'Sustained'],
        ['Long-run efficiency', 'Minimum $ATC$', 'Short of minimum $ATC$ — excess capacity', 'Too little output, price too high, deadweight loss'],
        ['Course examples', 'Wheat, milk, the Fulton Fish Market', 'Restaurants, coffee houses, clothing stores, beauty salons, hardware stores', 'Utilities, patented drugs, the postal service, Alcoa, De Beers'],
      ] },

    { t: 'key', x: 'Three things never change. **$MR = MC$ gives the quantity**, in every structure. **The demand curve gives the price** at that quantity — never $MC$, never $ATC$. **$ATC$ at that quantity gives cost per unit**, and comparing it to price gives profit, loss or breakeven.' },
    { t: 'key', x: 'One thing changes: **the relationship between $P$ and $MR$**, and it changes for one reason. Horizontal firm demand means no price cut is needed to sell one more, so $P = MR$. Downward-sloping firm demand means the firm must cut price on all units, so $MR$ falls faster than price and $P > MR$.' },
    { t: 'chain', x: ['the firm’s demand curve slopes down', 'selling one more requires cutting price on all units', '$P > MR$', '$MR = MC$ stops at a smaller output', 'price sits above $MC$', 'units worth more than they cost are never made'] },
    { t: 'p', x: 'That chain generates the last three rows of the table for both non-competitive structures. Run it and you do not need to remember them.' },

    { t: 'p', x: 'The second organising idea is the long-run column, and the course states it as a principle: **only a firm with barriers to entry can sustain profit in the long run.** Perfect competition and monopolistic competition both have free entry, so both land on zero — the first by a falling market price, the second by a leftward shift in the firm’s own demand. Monopoly has barriers, so nothing arrives to compete the profit away.' },
    { t: 'p', x: 'On price and output, monopolistic competition lands **between the two extremes**: more output than a monopoly, less than perfect competition; lower price than a monopoly, higher than perfect competition. That is what the sliver of market power buys and costs.' },

    { t: 'table',
      head: ['Structure in long-run equilibrium', 'Allocative — $P = MC$?', 'Productive — minimum $ATC$?'],
      rows: [
        ['Perfect competition', 'Yes, because $P = MR = MC$', 'Yes, entry drives price to minimum $ATC$'],
        ['Monopolistic competition', 'No, $P > MR = MC$', 'No, tangency sits left of minimum $ATC$'],
        ['Monopoly', 'No, $P > MR = MC$', 'No, nothing pushes it toward minimum $ATC$'],
      ] },
    { t: 'p', x: 'That table is the "long-run efficiency" row of the big table, split into the two things it was quietly mixing.' },

    { t: 'h', x: 'Which graph do I draw?' },
    { t: 'table',
      head: ['If the question is about…', 'Draw'],
      rows: [
        ['a whole market — price and quantity for a good', 'The market diagram: downward $D$, upward $S$, equilibrium at the crossing. Modules 2 to 6.'],
        ['one firm’s output decision', 'The firm diagram: $MC$, $ATC$, $AVC$, plus a demand and $MR$ line whose shape depends on the structure. Modules 7 to 10.'],
        ['a perfectly competitive firm', 'Both, side by side. The market sets the price; that price becomes the firm’s horizontal line.'],
        ['value created or destroyed', 'The market diagram with shaded areas — $CS$, $PS$, $DWL$. Module 6.'],
      ] },

    { t: 'trap', x: 'Memorising the table row by row. Thirteen rows times three columns is 39 facts and they decay. Two ideas regenerate all of them: the demand curve’s shape sets the $P$–$MR$ relationship, and barriers set the long-run profit. Learn those two and derive the rest during the exam.' },
    { t: 'p', x: '**Oligopoly**, beyond the submitted material: a few large firms, high barriers to entry, products either identical (steel, oil) or differentiated (airlines, cell carriers, soft drinks). Its defining feature is **interdependence** — with only a few rivals, each firm’s best move depends on what the others do, which is why it is the one structure without a single clean graph. The course names it as the fourth structure and never develops it, so this paragraph is insurance, not content.' },

    { t: 'exam', x: 'The graded version of this table is not the table. It is "which single difference generates the rest" — answer with the shape of the firm’s demand curve, then walk the chain from there to $P > MR$, to restricted output, to deadweight loss.' },
    { t: 'exam', x: 'Whichever structure a graph question lands on, the same three formatting rules apply: both axes labelled, every curve named — $D_1$, $S_1$, $d$, $MR$, $MC$, $ATC$, $AVC$ — and the cause-and-effect chain written out beneath. A correct unexplained graph is scored as incomplete.' },
  ],
};
