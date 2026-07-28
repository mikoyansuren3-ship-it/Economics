/**
 * Unit 4 — Inside the firm: short-run costs (Module 7).
 *
 * Four mutually incompatible worked examples run through this module: Clifford (FC = $10),
 * the screencast pizza shop (FC = $20), the barbershop (FC = $160/day) and Pizza Shack
 * (TFC = $1,600). The notes' standing principle is never to cross-contaminate them, so every
 * numeric passage below names the firm it belongs to before it gives a number.
 *
 * Three things the sources state but never build are built here: marginal product and the
 * product-cost bridge (MC = W/MP, AVC = W/AP), the pull effect as a two-way test rather than a
 * drawing convention, and LRATC with economies of scale — used as a load-bearing object in
 * Modules 9 and 10 and defined in neither.
 *
 * Literal dollar signs are escaped (\$) because a bare $ opens a math span in emk.
 */

export const LESSONS = {
  /* ============================================================= fixed-variable == */

  'fixed-variable': [
    {
      t: 'p',
      x: 'By the end of this page you can take any cost a firm pays and say whether it is fixed or variable — and say what actually makes it fixed, which is never the cost itself but the input sitting behind it. You will also know what changes in the long run, when nothing is fixed any more.',
    },

    {
      t: 'p',
      x: 'A firm combines **inputs** — the factors of production: labor, capital, land, and raw or component materials — into **outputs**. The list of costs looks nothing alike across a car plant, a software company and a barbershop; the **structure** of those costs does, which is why one theory covers all three. How much fixed cost a firm carries varies enormously all the same: chip manufacturing needs a factory that costs billions before the first chip exists, while a moving business renting trucks by the day has almost none. The starting move in the short run is to split total cost into the part you cannot change and the part you can.',
    },

    { t: 'h', x: 'The split everything else rests on' },
    {
      t: 'table',
      head: ['Cost', 'How it behaves', 'Examples'],
      rows: [
        [
          '**Fixed cost** — $FC$, also written $TFC$',
          'Does not change with the level of production. The same bill whether you make a lot or a little. In the short run it **cannot be avoided**.',
          'Rent on space locked in by a lease, machinery and equipment, R&D, advertising to build a brand. The pizza shop’s oven — you own the one oven whether you sell 1 pizza or 1,000.',
        ],
        [
          '**Variable cost** — $VC$, also written $TVC$',
          'Changes with output. Add variable inputs -> output rises -> $VC$ rises.',
          'Wages of hourly staff, raw materials, electricity to run the oven. The pizza shop’s cheese, dough, sauce and toppings.',
        ],
        [
          '**Total cost** — $TC$',
          'The two of them added together, at every level of output.',
          '$TC = FC + VC$. The reading writes it both ways, $TC = TFC + TVC$.',
        ],
      ],
    },
    {
      t: 'key',
      x: '$TC = FC + VC$. There are only two kinds of cost, so total cost has to be fixed plus variable. And at $Q = 0$, $TC = FC$ — you still pay the fixed cost when you produce nothing at all.',
    },
    {
      t: 'trap',
      x: 'A manager’s salary feels like a variable cost, because labor is the textbook example of a variable cost and a manager is labor. It is **fixed**. A salaried manager costs the same whether the shop sells 10 pizzas or 1,000. The notes flag this one specifically as a good exam distractor, so expect to see it.',
    },
    {
      t: 'exam',
      x: 'The test is never what the money is spent on. It is whether the number changes when **output** changes. Hourly wages of delivery drivers: variable. The manager’s annual salary: fixed. Electricity to run the oven while you are baking: variable. The oven: fixed.',
    },
    { t: 'h', x: 'Short run and long run are not lengths of time' },
    {
      t: 'p',
      x: 'The **short run** is a planning horizon in which **at least one input is fixed**. The **long run** is the horizon in which **every** input can be varied, plant size included. The distinction is about how long it takes to vary an input, not about a number of months. You can hire more workers today; you cannot build a new plant overnight. Which means two firms in the same calendar month can be in different runs: a consultant who rents a laptop reaches her long run within weeks, while a utility building a power station is in its short run for years.',
    },
    {
      t: 'key',
      x: 'A fixed cost is fixed **because an input is fixed**. That is the whole reason the category exists. In the long run every input can be varied, so **in the long run there are no fixed costs** — every cost is variable.',
    },
    {
      t: 'example',
      title: 'The barbershop (the reading’s Part I firm)',
      x: 'Fixed cost is **\\$160 per day** for space and equipment. Labor is the only variable cost, at **\\$80 per barber per day**, so $VC$ = barbers $times$ \\$80. With two barbers, $VC$ = \\$160 and $TC$ = \\$160 + \\$160 = **\\$320**. Close the shop for the day and the \\$160 of space and equipment is still owed. That is the short run doing its work.',
    },
    {
      t: 'p',
      x: 'Note the phrase in the definition: in the short run fixed cost **cannot be avoided**. That has a consequence the course cashes in twice later, so it is worth naming now: **a cost that is identical under every option cannot help you choose between the options.** This is the sunk cost principle. In Unit 5 it is why the shutdown decision compares price to $AVC$ and ignores $FC$ entirely, and why a lump-sum tax on a monopolist leaves its output unchanged.',
    },

    { t: 'h', x: 'The long run: LRATC and scale' },
    {
      t: 'p',
      x: 'This course uses **$LRATC$** as a load-bearing object twice — natural monopoly in Module 9, and "operates at the lowest per-unit cost on the $LRATC$ curve" in Module 10 — without ever defining it. Here is the definition. Every possible plant size has its own short-run $ATC$ curve. In the long run the firm picks the plant, so for any output it uses the plant that makes that output most cheaply. **$LRATC$ is the envelope**: it traces the lowest per-unit cost available at each quantity, across all the plant sizes the firm could build.',
    },
    {
      t: 'list',
      x: [
        '**Economies of scale** — $LRATC$ **falling**. Bigger is cheaper per unit. Causes: specialization of labor and management, bulk purchasing, and spreading one large indivisible piece of capital — a chip fab, a set of pipes, a drug’s R&D — over more units.',
        '**Constant returns to scale** — $LRATC$ **flat**. Size no longer changes cost per unit. The left edge of the flat stretch is **minimum efficient scale**: the smallest output at which a firm is cost-competitive.',
        '**Diseconomies of scale** — $LRATC$ **rising**. Coordination and management costs grow faster than output does.',
      ],
      ordered: false,
    },
    {
      t: 'trap',
      x: 'Diminishing marginal **returns** and diseconomies of **scale** sound like the same idea and are not. Diminishing returns is a **short-run** law: a variable input crowds against an input that is fixed. Diseconomies of scale is a **long-run** effect: nothing is fixed, the firm has scaled everything up, and the organisation has become unwieldy. The words invite the confusion; keep the runs straight and you will not fall into it.',
    },
    {
      t: 'p',
      x: 'The payoff arrives in Unit 5. A **natural monopoly** exists when market demand crosses $LRATC$ while $LRATC$ is **still falling** — minimum efficient scale is large relative to the whole market, so one firm at full scale beats two firms each at half scale. That gives you a test instead of a vague feeling about pipes.',
    },
    {
      t: 'exam',
      x: 'If a question asks what makes something a fixed cost, "it is a big one-off payment" earns nothing. The answer is that the **input cannot be varied in the short run**. And if you draw the long-run curve, label the axis Output on the horizontal, Cost per unit on the vertical, and name the curve $LRATC$ — an unnamed curve is a gray area even when the shape is right.',
    },
  ],

  /* ============================================================== marginal-cost == */

  'marginal-cost': [
    {
      t: 'p',
      x: 'By the end of this page you can fill in an $MC$ column from a total cost column without hesitating, say why the first row is always blank, and explain in words why marginal cost falls before it rises — using the mechanism, not the slogan. The reading counts six short-run cost concepts, then calls marginal cost **the single most important** of them, and Clifford agrees: of the four per-unit curves, the ones that carry weight are $MC$ and $ATC$.',
    },
    {
      t: 'key',
      x: '$MC = frac(Delta TC, Delta Q)$ — the change in total cost from making **one more unit**.',
    },
    {
      t: 'exam',
      x: 'There is **no $MC$ at $Q = 0$**. Nothing has been increased from, so the change is undefined. Write a dash. Writing \\$0 or writing $FC$ there is a marked error, and it is the single most common way to lose a point on a cost table.',
    },

    { t: 'h', x: 'Clifford’s table, worked' },
    {
      t: 'p',
      x: 'This is the **Clifford / ACDC firm, with $FC$ = \\$10**. The practice problem that opens "ABC LLC has a Fixed Cost of \\$10 and Variable Costs as seen in the table" is this exact table, so working it once does both jobs. Build $TC$ by adding \\$10 to every $VC$, then take differences down the $TC$ column: the third unit costs \\$35 − \\$27 = \\$8 to make. Since $FC$ never changes from row to row, $Delta TC$ and $Delta VC$ are the same number, so $frac(Delta VC, Delta Q)$ gives the same answer and checks your work. Then read the $MC$ column as a sequence and the shape appears: **10, 7, 8, 15, 20, 50** — down once, then up hard.',
    },
    {
      t: 'table',
      head: ['Q', 'VC', 'FC', 'TC', 'MC'],
      rows: [
        ['0', '\\$0', '\\$10', '\\$10', '—'],
        ['1', '\\$10', '\\$10', '\\$20', '\\$10'],
        ['2', '\\$17', '\\$10', '\\$27', '\\$7'],
        ['3', '\\$25', '\\$10', '\\$35', '\\$8'],
        ['4', '\\$40', '\\$10', '\\$50', '\\$15'],
        ['5', '\\$60', '\\$10', '\\$70', '\\$20'],
        ['6', '\\$110', '\\$10', '\\$120', '\\$50'],
      ],
    },
    { t: 'h', x: 'Why MC falls, then rises' },
    {
      t: 'p',
      x: 'The course tests this and never supplies the vocabulary for it. Two definitions close the hole, with labor as the variable input: **marginal product**, $MP = frac(Delta Q, Delta L)$, the extra output from one more worker; and **average product**, $AP = frac(Q, L)$, output per worker. Then the law behind the shape, with both of its qualifiers intact: **as you add units of a variable input to a fixed input, marginal product eventually falls.** "Eventually" matters, because early on $MP$ can rise — a second worker lets the two specialise. "Fixed input" matters, because it makes this a **short-run** law that does not apply once every input can be varied.',
    },
    {
      t: 'key',
      x: 'If labor at wage $W$ is the variable input, then $MC = frac(W, MP)$ and $AVC = frac(W, AP)$. **Marginal cost is the mirror image of marginal product.** When $MP$ rises, $MC$ falls. When $MP$ falls, $MC$ rises. The U-shape stops being a shape to memorise and becomes a consequence of what workers can produce.',
    },
    {
      t: 'chain',
      x: ['add a worker to a fixed shop', 'MP eventually falls', 'each extra unit takes more labor', 'MC = W / MP rises', 'MC curve slopes up'],
    },
    {
      t: 'example',
      title: 'The barbershop, and diminishing returns in the course’s own numbers',
      x: 'The **barbershop: $FC$ = \\$160/day, \\$80 per barber per day.** Two barbers cut 40 haircuts; five barbers cut 80. So average product falls from 40 ÷ 2 = **20** haircuts per barber to 80 ÷ 5 = **16**. That is diminishing returns, visible in the reading’s own data. Now watch $AVC = frac(W, AP)$ track it: \\$80 ÷ 20 = **\\$4**, then \\$80 ÷ 16 = **\\$5** — matching $VC div Q$ exactly (\\$160 ÷ 40 = \\$4, \\$400 ÷ 80 = \\$5). Over that stretch $MP$ = 40 extra haircuts ÷ 3 extra barbers = 13.3, so $MC$ = \\$80 ÷ 13.3 = **\\$6**, which is also $frac(Delta VC, Delta Q)$ = \\$240 ÷ 40 = **\\$6**. Every number checks against every other one.',
    },
    {
      t: 'flag',
      x: 'Clifford’s graphing video compresses the whole story into "MC always goes down and up because of the law of diminishing marginal returns." That is loose. **Diminishing returns explains only the upward-sloping portion.** The falling portion is **specialization**, which raises marginal product.',
    },
    {
      t: 'exam',
      x: 'Asked to explain the **upward-sloping** part of $MC$: the law of diminishing marginal returns, because at least one input is fixed. Asked about the **falling** part: specialization, which raises marginal product. Splitting the two causes is the defensible answer and the quiz keys it that way. Neither answer is "the curve is U-shaped" — a shape is not a reason.',
    },

    {
      t: 'p',
      x: 'Module 7’s second worked table belongs to the **screencast pizza shop, with $FC$ = \\$20** — a different firm from Clifford’s. Same method, different parameters. Its $MC$ column dips from 20 to 14 and then climbs 14 -> 16 -> 30: the U-shape showing up in a table rather than a picture.',
    },
    {
      t: 'table',
      head: ['Q', 'VC', 'FC', 'TC', 'MC'],
      rows: [
        ['0', '\\$0', '\\$20', '\\$20', '—'],
        ['1', '\\$20', '\\$20', '\\$40', '\\$20'],
        ['2', '\\$34', '\\$20', '\\$54', '\\$14'],
        ['3', '\\$50', '\\$20', '\\$70', '\\$16'],
        ['4', '\\$80', '\\$20', '\\$100', '\\$30'],
      ],
    },
    {
      t: 'trap',
      x: 'Four separate firms run through Module 7: Clifford at $FC$ = \\$10, the pizza shop at $FC$ = \\$20, the barbershop at \\$160 a day, and Pizza Shack at $TFC$ = \\$1,600. Pulling a figure out of the wrong one produces an answer that looks almost right, which is worse than one that looks wrong. Before you compute anything, name the firm.',
    },
    {
      t: 'flag',
      x: 'The errata list says the screencast narration describes marginal cost going "from \\$20 to \\$14" between the first and second units and that this does not match the underlying math. Check it against the pizza shop’s own table: $TC$ goes \\$40 -> \\$54, a rise of \\$14, after a first unit that cost \\$20. **The numbers \\$20 then \\$14 are exactly right.** What is wrong is the wording — "from \\$20 to \\$14" describes a range, when these are two separate marginal costs, one per unit. Keep the entry; the arithmetic is sound and the phrasing is not.',
      correction: 'X6',
    },
    {
      t: 'flag',
      x: 'The marginal-cost formula alert appears twice in the reading and is **truncated both times**, so the reading never actually prints the formula it is alerting you to. It is $MC = frac(Delta TC, Delta Q)$.',
      correction: 'X8',
    },
  ],

  /* ================================================================ the-averages == */

  'the-averages': [
    {
      t: 'p',
      x: 'By the end of this page you can compute $AFC$, $AVC$ and $ATC$ at any quantity, and use the identity that links them as a free accuracy check on every row you fill in.',
    },
    {
      t: 'table',
      head: ['Average', 'Formula', 'What it answers'],
      rows: [
        ['Average fixed cost', '$AFC = frac(FC, Q)$', 'How much of the fixed bill does each unit carry?'],
        ['Average variable cost', '$AVC = frac(VC, Q)$', 'What does each unit cost in inputs you can vary?'],
        ['Average total cost', '$ATC = frac(TC, Q)$', 'What does each unit cost, all in?'],
      ],
    },
    {
      t: 'key',
      x: '$AFC + AVC = ATC$, equivalently $ATC - AVC = AFC$. It holds at **every** quantity, not only at the minimum, because it is the identity $TC = FC + VC$ divided through by $Q$.',
    },
    { t: 'widget', id: 'cost-curves' },
    {
      t: 'exam',
      x: 'Check the identity on every row you fill in. It costs one addition and it catches division slips for free. If $AFC$ + $AVC$ misses $ATC$ by more than a rounding cent, one of the three is wrong and you know it before the grader does.',
    },
    {
      t: 'example',
      title: 'Pizza Shack — all three at once',
      x: '**Pizza Shack: $TFC$ = \\$1,600, $TVC$ = \\$2,400, so $TC$ = \\$4,000, at an output of 800 pizzas.** $ATC$ = \\$4,000 ÷ 800 = **\\$5**. $AFC$ = \\$1,600 ÷ 800 = **\\$2**. $AVC$ = \\$2,400 ÷ 800 = **\\$3**. Identity check: \\$2 + \\$3 = \\$5. This is a third firm again — not Clifford, not the pizza shop.',
    },
    {
      t: 'p',
      x: 'Every average is **a total divided by $Q$**. That single sentence prevents most of the errors on this topic: you never divide a per-unit figure by $Q$, and you never average the $MC$ column to get $ATC$.',
    },
    {
      t: 'trap',
      x: 'Averaging the $MC$ column does not give $ATC$. In Clifford’s table the six marginal costs are 10, 7, 8, 15, 20, 50 and their mean is \\$18.33 — which is $AVC$ at $Q = 6$, not $ATC$ (\\$120 ÷ 6 = **\\$20**). That is not a coincidence: the $MC$ column sums to \\$110, which is $VC$, because marginal cost never contains any fixed cost. Divide it by 6 and you get average **variable** cost every time. The \\$1.67 of $AFC$ is exactly what is missing.',
    },

    { t: 'h', x: 'Clifford’s table, averaged out' },
    {
      t: 'p',
      x: 'The **Clifford / ACDC firm, $FC$ = \\$10** again, now with the three averages computed at each row.',
    },
    {
      t: 'table',
      head: ['Q', 'TC', 'AFC', 'AVC', 'ATC'],
      rows: [
        ['1', '\\$20', '\\$10.00', '\\$10.00', '\\$20.00'],
        ['2', '\\$27', '\\$5.00', '\\$8.50', '\\$13.50'],
        ['3', '\\$35', '\\$3.33', '\\$8.33', '\\$11.67'],
        ['4', '\\$50', '\\$2.50', '\\$10.00', '\\$12.50'],
        ['5', '\\$70', '\\$2.00', '\\$12.00', '\\$14.00'],
        ['6', '\\$120', '\\$1.67', '\\$18.33', '\\$20.00'],
      ],
    },
    {
      t: 'p',
      x: 'The cells the course works out loud are $ATC$(6) = \\$20, $AFC$(2) = \\$5, $AVC$(4) = \\$10, $ATC$(1) = \\$20, and the full trio at $Q = 5$: $AVC$ = **\\$12**, $AFC$ = **\\$2**, $ATC$ = **\\$14** — and 12 + 2 = 14. At $Q = 3$ the identity reads 3.33 + 8.33 = 11.66 against an $ATC$ of 11.67; that is rounding, not an error. Carry two decimals and say so.',
    },
    {
      t: 'p',
      x: 'Read the $AFC$ column down: 10, 5, 3.33, 2.50, 2, 1.67. It never stops falling and it never turns back up, because you are dividing a set amount by larger and larger quantities. That is the asymptote the next lesson draws.',
    },

    { t: 'h', x: 'The barbershop, and an error in the reading' },
    {
      t: 'example',
      title: 'The barbershop at two barbers and at five',
      x: '**Barbershop: $FC$ = \\$160/day, \\$80 per barber per day.** Two barbers, 40 haircuts: $VC$ = \\$160, $TC$ = \\$320, so $ATC$ = \\$320 ÷ 40 = **\\$8**. Five barbers, 80 haircuts: $VC$ = \\$400, $TC$ = \\$560, so $ATC$ = \\$560 ÷ 80 = **\\$7**. Check it the other way: $AVC$ = \\$400 ÷ 80 = \\$5, $AFC$ = \\$160 ÷ 80 = \\$2, and 5 + 2 = **\\$7**.',
    },
    {
      t: 'flag',
      x: 'The reading states $ATC$ as **\\$8 per haircut at 80 haircuts**. Its own parameters give **\\$7**: $AVC$ = \\$400 ÷ 80 = \\$5, $AFC$ = \\$160 ÷ 80 = \\$2. The reading’s other figure, \\$320 ÷ 40 = \\$8 at 40 haircuts, **is correct** — which is what makes the wrong one easy to swallow. The identity is what exposes it.',
      correction: 'X5',
    },
    {
      t: 'flag',
      x: 'One practice prompt in this module lists **$AFC$ twice** in its list of quantities to compute. The second one is **$ATC$**. If you are working that prompt and the two answers come out identical, that is the reason.',
      correction: 'X7',
    },
    {
      t: 'exam',
      x: 'Show the division line by line and underline the answer — the QR assignments are graded on the work, not only the number. Write \\$560 ÷ 80 = \\$7, not \\$7. And never move a number between firms: the \\$160 in this example is a whole day’s fixed cost for a barbershop and has nothing to do with Pizza Shack’s \\$1,600.',
    },
  ],

  /* ================================================================= curve-shapes == */

  'curve-shapes': [
    {
      t: 'p',
      x: 'By the end of this page you can draw all four per-unit curves and defend every feature of every one of them — and, more useful under exam pressure, use marginal cost against an average to work out whether that average is going up or down at a quantity nobody has computed for you.',
    },

    { t: 'h', x: 'The four curves, and what each one does' },
    {
      t: 'list',
      x: [
        '**$AFC$** — falls continuously toward zero. An **asymptote**: you are dividing a fixed amount by larger and larger quantities, so it gets smaller forever and **never turns back up**.',
        '**$MC$** — down, then up. Down because specialization raises marginal product; up because of diminishing marginal returns.',
        '**$AVC$** — U-shaped. $MC$ cuts it at its **minimum**.',
        '**$ATC$** — U-shaped, and always **above** $AVC$. $MC$ cuts it at its **minimum** too.',
        '**The vertical gap between $ATC$ and $AVC$ is $AFC$** — that is the identity read off the graph — and the gap **narrows** as output rises, because $AFC$ is heading to zero.',
      ],
      ordered: false,
    },
    {
      t: 'p',
      x: '$ATC$ starts high because at low output total cost is dominated by fixed cost: a tiny denominator under a large numerator. In Clifford’s table $ATC$ at $Q = 1$ is \\$20 on a \\$10 fixed cost. It falls as that fixed cost gets spread over more units, then turns and climbs when rising $AVC$ overwhelms the shrinking $AFC$.',
    },
    {
      t: 'trap',
      x: '$AFC$ is not U-shaped. It is the one curve with no turning point at all. Students draw four U-shapes out of symmetry and lose the mark. $FC$ is a constant and $Q$ only grows, so $frac(FC, Q)$ only shrinks.',
    },

    { t: 'h', x: 'The pull effect, as a test you can use' },
    {
      t: 'p',
      x: 'The instructor’s version is a quiz-average analogy: score one quiz below your running average and the average drops; score one above and it climbs. Marginal cost is that one new score, and $ATC$ is the running average. Most students meet this as an explanation of why the graph is drawn a certain way. It is more valuable as a **test** run the other direction — from two numbers to a conclusion you did not have.',
    },
    {
      t: 'table',
      head: ['If', 'Then that average is', 'So on the graph'],
      rows: [
        ['$MC$ is **below** the average', '**falling**', '$MC$ lies under a downward-sloping average'],
        ['$MC$ is **above** the average', '**rising**', '$MC$ lies over an upward-sloping average'],
        ['$MC$ **equals** the average', '**flat — at its minimum**', 'this is the crossing point'],
      ],
    },
    {
      t: 'key',
      x: 'The intersection is not a drawing convention. $MC$ crosses each average at that average’s minimum because **the crossing point is the only place an average can stop falling and start rising**. Nothing else can turn it.',
    },
    { t: 'widget', id: 'cost-curves' },
    {
      t: 'example',
      title: 'Running the test on Clifford’s numbers',
      x: '**Clifford, $FC$ = \\$10.** At $Q = 2$, $ATC$ = \\$13.50. The next unit costs $MC$ = \\$8, which is below \\$13.50, so $ATC$ must **fall** — and it does, to \\$11.67 at $Q = 3$. Now at $Q = 4$, $ATC$ = \\$12.50 and the next unit costs $MC$ = \\$20, which is above it, so $ATC$ must **rise** — and it does, to \\$14 at $Q = 5$. You can answer "is $ATC$ higher or lower at the next quantity" without computing $ATC$ at all.',
    },
    {
      t: 'example',
      title: 'The same test on the barbershop',
      x: '**Barbershop: $FC$ = \\$160/day, \\$80 per barber.** Going from 2 barbers (40 haircuts, $AVC$ = \\$4) to 5 barbers (80 haircuts, $AVC$ = \\$5), marginal cost over that stretch is $frac(Delta VC, Delta Q)$ = \\$240 ÷ 40 = **\\$6**. $MC$ (\\$6) sits above $AVC$ (\\$5), so $AVC$ should be rising — and it rose from \\$4 to \\$5. The rule confirmed on a second firm.',
    },

    { t: 'h', x: 'Why MC hits AVC before it hits ATC' },
    {
      t: 'p',
      x: 'Both sources draw $MC$ cutting $AVC$ at a lower quantity than it cuts $ATC$, and neither says why. The reason: once $AVC$ has bottomed out and begun to rise, $AFC$ is **still falling**. For a stretch the falling $AFC$ outweighs the rising $AVC$, so their sum — $ATC$ — keeps declining a little longer. $ATC$’s minimum therefore sits to the **right** of $AVC$’s minimum, and $MC$ reaches $AVC$ first. Clifford’s six-row table is too coarse to show the gap — both averages bottom out at $Q = 3$ in that discrete data — but "which does $MC$ cross first" is a standard question and the answer is $AVC$. None of this is convention: the cost curves are the product curves turned upside down, since $MC = frac(W, MP)$ and $AVC = frac(W, AP)$, so marginal cost is lowest exactly where marginal product is highest.',
    },
    {
      t: 'flag',
      x: 'The Clifford transcript renders **"asymptote" as "asmtote"**, and renders **$AVC$ as "ABC"** where he says it out loud. Both are auto-caption errors, not content errors — but if you search the transcript for the word "asymptote" to revise the $AFC$ curve, you will not find it.',
      correction: 'X6',
    },

    { t: 'h', x: 'Drawing it so it earns the marks' },
    {
      t: 'exam',
      x: 'Label **both axes**: Output (or Quantity) on the horizontal, **Cost per unit** on the vertical. Cost per unit, not Price — this graph has no price on it yet. Name **every curve** — $MC$, $ATC$, $AVC$, $AFC$ — so nothing depends on the reader guessing which line is which. Draw $MC$ through the minimum of $AVC$ and then through the minimum of $ATC$. And attach the written explanation: an unlabelled or unexplained graph is scored as a gray area even when the drawing is right.',
    },
    {
      t: 'exam',
      x: 'Two of the four curves carry the weight. If you are short on time, get $MC$ and $ATC$ exactly right — those are the two Units 5 and 6 use for every profit, loss and shutdown decision.',
    },
    {
      t: 'trap',
      x: 'The point where $MC$ crosses $ATC$ is **not** where the firm maximises profit. It is where cost per unit is lowest. Those are different questions: $MR = MC$ answers "how much should I make", $MC = ATC$ answers "where is my cost per unit lowest". A firm can be, and usually is, profit-maximising somewhere other than the bottom of its $ATC$ curve.',
    },
  ],

  /* =================================================================== box-method == */

  'box-method': [
    {
      t: 'p',
      x: 'By the end of this page you can look at a per-unit cost graph, read three heights off it at one quantity, and recover $TC$, $VC$ and $FC$ — then run the same trick backwards, turning a table into a graph. This is the skill every profit and loss rectangle in Units 5 and 6 is built on.',
    },
    {
      t: 'key',
      x: '$TC = ATC times Q$ · $VC = AVC times Q$ · $FC = AFC times Q$. And as a cross-check, $FC = TC - VC$.',
    },
    {
      t: 'p',
      x: 'Why it works is one line: each average **is** a total already divided by $Q$, so multiplying by $Q$ undoes the division. Geometrically it is a rectangle — the per-unit value is the height, the quantity is the width, and the area is the total. That is where the name comes from.',
    },
    {
      t: 'example',
      title: 'Clifford’s reading at Q = 5',
      x: '**Clifford, $FC$ = \\$10.** At $Q = 5$ the graph reads $MC$ = \\$20, $ATC$ = \\$14, $AVC$ = \\$12, $AFC$ = \\$2 — and note 2 + 12 = 14, so the reading is internally consistent before you multiply anything. Then $TC$ = \\$14 $times$ 5 = **\\$70**. $VC$ = \\$12 $times$ 5 = **\\$60**. $FC$ = \\$2 $times$ 5 = **\\$10**, or \\$70 − \\$60 = **\\$10** the other way. Both routes agree, and both match the table.',
    },
    {
      t: 'trap',
      x: '$MC$ is the one height you must **not** multiply by $Q$. \\$20 $times$ 5 = \\$100, which is not $TC$ and is not anything. $MC$ is what the fifth unit alone cost; the first four cost less. Only the **averages** multiply up to totals.',
    },
    {
      t: 'exam',
      x: 'Read the heights at the quantity the question names, not at the bottom of the curve. The most common wrong answer on a box-method item comes from reading $ATC$ at its minimum out of habit and multiplying that by the quantity asked about.',
    },

    { t: 'h', x: 'The fixed-cost box, two ways' },
    {
      t: 'p',
      x: 'There are two routes to $FC$ on a per-unit graph and they must agree. Route one: read $AFC$ at your quantity and multiply. Route two: read the **vertical gap between $ATC$ and $AVC$** — that gap **is** $AFC$ — and multiply that. If they disagree, you misread a curve.',
    },
    {
      t: 'key',
      x: '$FC$ recovered at any quantity must come out the same number, because fixed cost does not move. Recover it at two different quantities as a self-check.',
    },
    {
      t: 'example',
      title: 'Same firm, three quantities, one fixed cost',
      x: '**Clifford, $FC$ = \\$10.** At $Q = 2$: $ATC$ − $AVC$ = \\$13.50 − \\$8.50 = \\$5, times 2 = **\\$10**. At $Q = 4$: \\$12.50 − \\$10.00 = \\$2.50, times 4 = **\\$10**. At $Q = 5$: \\$14.00 − \\$12.00 = \\$2.00, times 5 = **\\$10**. The gap shrinks as output rises and the box keeps the same area, which is exactly what "fixed" means.',
    },

    { t: 'h', x: 'Going the other way: table to graph' },
    {
      t: 'p',
      x: 'The same relationships run in reverse. Divide each total by $Q$ to get the heights, plot a point per row, and join them. Practise it in both directions — a question can hand you either end.',
    },
    {
      t: 'table',
      head: ['Q', 'AFC', 'AVC', 'ATC', 'MC'],
      rows: [
        ['1', '\\$10.00', '\\$10.00', '\\$20.00', '\\$10'],
        ['2', '\\$5.00', '\\$8.50', '\\$13.50', '\\$7'],
        ['3', '\\$3.33', '\\$8.33', '\\$11.67', '\\$8'],
        ['4', '\\$2.50', '\\$10.00', '\\$12.50', '\\$15'],
        ['5', '\\$2.00', '\\$12.00', '\\$14.00', '\\$20'],
        ['6', '\\$1.67', '\\$18.33', '\\$20.00', '\\$50'],
      ],
    },
    {
      t: 'p',
      x: 'Plotted, this table gives you every feature the last lesson argued for: $AFC$ sliding toward zero, $AVC$ and $ATC$ both dipping to a minimum at $Q = 3$ and climbing after, $MC$ crossing up through them, and the $ATC$–$AVC$ gap narrowing from \\$10.00 at $Q = 1$ to \\$1.67 at $Q = 6$. The course also plots the **total** family — a horizontal line at $FC$, the $VC$ curve above it, $TC$ stacked on top as their sum — but Clifford’s own note is that it may appear on a test and matters less than the per-unit curves, because the per-unit graph is where every later decision gets made.',
    },

    {
      t: 'p',
      x: '**Three shapes carry the rest of the course.** Do not memorise an area formula per topic. Decide what the region actually **is**, then use that shape’s formula. Between them these three cover consumer and producer surplus, deadweight loss, tax revenue, the profit rectangle and the fixed-cost box.',
    },
    {
      t: 'list',
      x: [
        '**Rectangle** — height $times$ width. Every total read off a per-unit graph, and every profit or loss rectangle.',
        '**Triangle** — $frac(1,2)$ $times$ base $times$ height. Surplus areas and deadweight loss when the region runs to a point.',
        '**Trapezoid** — width $times$ (tall side + short side) $div$ 2. What a surplus triangle becomes when an intervention cuts it off flat.',
      ],
      ordered: false,
    },
    {
      t: 'exam',
      x: 'Module 8’s area questions are this lesson wearing a different hat. On the problem-set diagram, region **edbg** is **Total Fixed Cost = \\$4,000** and region **edcf** is the **Loss = \\$1,000**. Both are recovered the same way: identify the two curves the region sits between, that vertical gap is the height, the quantity is the width, and height $times$ width is the answer. Fixed cost is the $ATC$-to-$AVC$ gap; loss is the $ATC$-to-price gap. When you draw one, label both axes, name every curve, mark the corners of the rectangle you are claiming, and say in a sentence which gap and which width it uses — an area with no explanation attached is scored as incomplete.',
    },
    {
      t: 'trap',
      x: 'Never carry a value from one diagram into another. Each Module 7 example has its own parameters, and the four in this module — \\$10, \\$20, \\$160 a day, \\$1,600 — are close enough in spirit to feel interchangeable and are not. Recover $FC$ from the graph in front of you.',
    },
  ],
};
