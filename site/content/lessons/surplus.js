/**
 * Unit 3 — Surplus, efficiency, and intervention (Module 6).
 *
 * Every figure on these pages comes off one market: the hats market McGlasson uses for the
 * whole module. Demand P-intercept $18, supply P-intercept $2, P* = $10, Q* = 4,000.
 * Nothing here invents a second set of parameters except where the text says so out loud.
 *
 * Note on markup: `$` opens math in emk, so every dollar amount is written `\$`.
 */

export const LESSONS = {

  /* ------------------------------------------------ consumer & producer surplus -- */

  'consumer-surplus': [
    { t: 'p', x: "By the end of this page you can point at any quantity on a demand curve and say what the buyer of that unit would have paid at most — then turn that reading into a dollar figure for the whole market, and do the same thing on the supply side." },

    { t: 'h', x: 'One curve, two readings' },
    { t: 'p', x: "You have read demand in one direction all semester: pick a price, read off quantity demanded. At \\$10 buyers want 4,000 hats. That is the horizontal read, and it is the one the definition of demand is built on." },
    { t: 'p', x: "Turn the question ninety degrees. Pick a quantity instead and read the **height** of the curve there. At Q = 4,000 the hats demand curve sits at \\$10, which says the buyer of the 4,000th hat would pay \\$10 and not a cent more. At Q = 2,000 it sits at \\$14, so that buyer would have gone to \\$14. Same curve, same points, different question." },
    { t: 'key', x: "The vertical read of a demand curve is **willingness to pay**: the most somebody will hand over for that particular unit. Consumer surplus cannot be measured without it, which is why the module opens by telling you to read the curve in reverse." },

    { t: 'p', x: "Consumer surplus is what a buyer was willing to pay minus what the buyer actually paid. The market charges one price to everybody, however much any individual would have gone to. Everyone whose willingness to pay sits above that price keeps the difference." },
    { t: 'example', title: 'The hats market', x: "Demand intercept \\$18, supply intercept \\$2, equilibrium at $P*$ = \\$10 and $Q*$ = 4,000 hats. The first hat's buyer would have paid \\$18 and pays \\$10, keeping \\$8. The 2,000th hat's buyer would have paid \\$14 and pays \\$10, keeping \\$4. The 4,000th buyer would have paid \\$10, pays \\$10, keeps nothing. Stack every one of those gaps against the price line and the region is a triangle: $CS$ = ½ × 4,000 × (\\$18 − \\$10) = **\\$16,000**." },
    { t: 'p', x: "The triangle closes to a point at $Q*$ for a reason worth naming, because the next two lessons turn on it. $Q*$ is the quantity at which willingness to pay has fallen all the way down to the market price. That is what the crossing point means. So the region has to pinch shut exactly there — and when something stops trade **before** $Q*$, it does not pinch shut, and the shape changes." },

    { t: 'h', x: 'Producer surplus is the same trick on supply' },
    { t: 'p', x: "Read supply vertically and you get the mirror image: the height of the supply curve at a quantity is the **least** a seller will accept for that unit. The hats supply curve starts at \\$2, so somebody was willing to make the first hat for \\$2. They receive \\$10 like everyone else, and keep \\$8." },
    { t: 'example', title: 'Producer surplus in the hats market', x: "$PS$ = ½ × 4,000 × (\\$10 − \\$2) = **\\$16,000**. Base is the same $Q*$; the height is now measured down from the price to the supply intercept instead of up to the demand intercept." },

    { t: 'table', head: ['', 'Consumer surplus', 'Producer surplus'],
      rows: [
        ['What the vertical read gives you', 'The most a buyer will pay', 'The least a seller will accept'],
        ['Region on the graph', 'Above the price line, below demand', 'Below the price line, above supply'],
        ['Base', '$Q*$ = 4,000 hats', '$Q*$ = 4,000 hats'],
        ['Height at the vertical axis', '\\$18 − \\$10 = \\$8', '\\$10 − \\$2 = \\$8'],
        ['Value', '\\$16,000', '\\$16,000'],
      ] },

    { t: 'trap', x: "$CS$ and $PS$ both come out at \\$16,000 here, and it is tempting to store that as a rule — surplus splits evenly at equilibrium. It does not. They match only because \\$18 − \\$10 and \\$10 − \\$2 both happen to be \\$8. The practice graph in the exercises (demand intercept \\$16, supply intercept \\$4, $P*$ = \\$10, $Q*$ = 600) has the same coincidence built into it for the same reason: both surpluses are \\$1,800. Move either intercept a dollar and the two part company." },

    { t: 'list', ordered: false, x: [
      'Consumer surplus is generally **larger the lower the market price**. A lower price widens the gap between willingness to pay and what is paid, and it lengthens the base at the same time.',
      'Consumer surplus is **subjective**. It is built out of preferences, not out of the price tag. A buyer with no use for hats has zero consumer surplus at any price; a buyer who loves hats has a lot of it even when hats are expensive.',
    ] },

    { t: 'trap', x: "The whole area under the demand curve out to $Q*$ is **not** consumer surplus. That area is the total value buyers place on 4,000 hats. Those buyers also handed over \\$10 × 4,000 = \\$40,000 to get them. Surplus is always a difference, never a total: subtract the spending and only the part above the price line survives." },

    { t: 'exam', x: "The drawing is graded, not only the number. Label both axes — price vertical, quantity horizontal. Name the curves $D_1$ and $S_1$. Mark $P*$ and $Q*$ with dotted lines to both axes. Shade the region and label it $CS$ or $PS$ with its dollar value. Then attach the written cause-and-effect explanation: an unexplained graph is what McGlasson calls a gray area, and it loses marks even when the arithmetic is perfect." },

    { t: 'widget', id: 'surplus-lab' },

    { t: 'key', x: "Both surpluses are the same sentence with the parties swapped: what you would have accepted, minus what actually happened. Buyer side, willingness to pay minus price. Seller side, price minus the minimum acceptable price." },
  ],

  /* --------------------------------------------------------------- total surplus -- */

  'total-surplus': [
    { t: 'p', x: "By the end of this page you can say why 4,000 hats is the right number of hats — not because the curves cross there, but hat by hat, with numbers — and you can state the definition of allocative efficiency in the form the course grades." },

    { t: 'p', x: "Total surplus is $CS + PS$. The reading also calls it social surplus and economic surplus; they are the same quantity. In the hats market that is \\$16,000 + \\$16,000 = **\\$32,000**. There is a one-step route to the same number, and it is worth seeing for what it reveals: the price line is the floor of one region and the ceiling of the other, so it cancels out. Total surplus is the entire wedge between demand and supply out to the traded quantity — ½ × 4,000 × (\\$18 − \\$2) = \\$32,000, computed without ever using $P*$." },
    { t: 'key', x: "The price decides how the wedge is **split** between buyers and sellers. It does not decide how **big** the wedge is. Only the quantity actually traded does that. Hold on to this — it is why a price control can hand consumers more surplus and still shrink the total." },

    { t: 'h', x: 'Why 4,000 is the right number of hats' },
    { t: 'p', x: "Take the market one hat at a time. For each hat the demand curve says what it is worth to a buyer, and the supply curve says what it costs a seller. Make it if the first number is bigger than the second." },
    { t: 'table', head: ['Hat number', 'Worth to a buyer', 'Cost to a seller', 'Gain from making it'],
      rows: [
        ['2,000', '\\$14', '\\$6', '**+\\$8**'],
        ['4,000', '\\$10', '\\$10', '\\$0'],
        ['6,000', '\\$6', '\\$14', '**−\\$8**'],
      ] },
    { t: 'p', x: "Every hat before the 4,000th is worth more than it costs, so making it adds to the total. Every hat after the 4,000th costs more than it is worth, so making it subtracts. The 4,000th is the break-even hat, worth exactly what it costs. That is all the crossing point of the two curves means, and it is why stopping there is not an accident of where the lines happen to meet." },
    { t: 'chain', x: ['trade stops short of 4,000', 'hats worth more than they cost go unmade', 'those gains are never collected', 'total surplus falls'] },
    { t: 'chain', x: ['trade is forced past 4,000', 'hats get made that cost more than they are worth', 'each one destroys value', 'total surplus falls'] },
    { t: 'key', x: "Total surplus is at its maximum at $Q*$, and it falls whether you push quantity below it or above it. Both directions are failures, and the course only ever shows you one of them." },

    { t: 'h', x: 'Allocative efficiency' },
    { t: 'p', x: "That result is the definition of a term. **Social surplus is maximized at the equilibrium price and quantity** — that sentence *is* allocative efficiency, not a consequence of it. Said the other way: the value of the last unit to a buyer equals what it cost to make. You will meet the identical condition written $P = MC$ in Module 8, and watch a monopoly fail it in Module 9. A second statement the reading makes and the quiz asks about follows straight from it: at equilibrium you cannot raise one party's surplus without lowering the other's. There is nothing spare. Any move away from $Q*$ shrinks the total, so a gain on one side has to come out of the other side — and out of the destroyed remainder as well." },
    { t: 'exam', x: "Write the definition as a sentence about surplus, not as a feeling about markets working well. _Allocative efficiency is the condition where social surplus is at its maximum, which occurs at the free-market equilibrium._ The graph beside it needs both axes labelled, $D_1$ and $S_1$ named, $P*$ and $Q*$ marked, both regions shaded and labelled with their values, and the written explanation attached." },

    { t: 'trap', x: "Efficient does not mean fair, and it does not mean anybody is pleased with the outcome. \\$32,000 of total surplus says nothing whatever about who ended up holding it. A market where consumers capture \\$31,000 and producers \\$1,000 can be exactly as efficient as one that splits it down the middle. Efficiency is a claim about the size of the pie only. Every question in this course about _who gains_ — from a ceiling, from a monopoly — is a separate question with a separate answer, and mixing them is how a correct calculation still gets marked wrong." },

    { t: 'h', x: 'Two different efficiencies, one word' },
    { t: 'p', x: "The course uses \"efficiency\" for two unrelated things and never separates them. Module 6 means the first column below. Module 10, when it says a monopolistic competitor operates just short of peak efficiency, means the second. Keep them apart now and that lesson costs you nothing later." },
    { t: 'table', head: ['', 'Allocative efficiency', 'Productive efficiency'],
      rows: [
        ['The question it answers', 'Are we making the **right amount**?', 'Are we making it **as cheaply as possible**?'],
        ['The test', 'Value of the last unit = its cost, i.e. $P = MC$', 'Output sits at minimum $ATC$'],
        ['It fails when', 'Units worth more than they cost go unmade', 'The firm sits on either slope of its $ATC$ curve'],
        ['Where you meet it', 'Here, and again in Modules 9 and 11', 'Modules 8 to 10'],
      ] },
    { t: 'p', x: "\\$32,000 is the benchmark for the rest of the course. Every later verdict — a ceiling destroys \\$8,000, a monopoly restricts output, a polluting mill overproduces — is a comparison against the total surplus the free market would have produced. Nothing after this page makes sense without that number to measure against." },
  ],

  /* --------------------------------------------------------------- price controls -- */

  'price-controls': [
    { t: 'p', x: "By the end of this page you can look at a legal price and $P*$ together and say in one line whether the control does anything at all — and if it does, name the gap it creates, in the right units, on the right side." },

    { t: 'p', x: "A **price ceiling** is a legal maximum: this price and below is allowed. A **price floor** is a legal minimum: this price and above is allowed. Rent control is the standard ceiling. The minimum wage is the standard floor." },
    { t: 'key', x: "A control only bites when it forbids $P*$. A ceiling has to be set **below** equilibrium to do anything; a floor has to be set **above** it. Anything else is a law against something nobody was going to do." },
    { t: 'p', x: "Test that on the hats market, where $P*$ = \\$10. A ceiling at \\$12 says nothing above \\$12. Ten dollars is below twelve, so \\$10 is still legal, so the market goes to \\$10 exactly as it would have. The control is non-binding and changes nothing — no shortage, no surplus, no deadweight loss. A ceiling at \\$6 forbids \\$10, and now the market cannot reach the price it is trying to reach." },

    { t: 'table', head: ['', 'Price ceiling', 'Price floor'],
      rows: [
        ['What it is', 'Legal **maximum** price', 'Legal **minimum** price'],
        ['Binding only if set', 'Below $P*$', 'Above $P*$'],
        ['What it creates', 'A **shortage**: $QD > QS$', 'A **surplus**: $QS > QD$'],
        ['Which side runs out', 'Sellers — too few units exist', 'Buyers — too few people want them'],
        ['Standard example', 'Rent control', 'The minimum wage'],
      ] },

    { t: 'h', x: 'The short side of the market rules' },
    { t: 'p', x: "A trade needs two things at once: a buyer who wants the unit at that price, and a unit that exists. Whichever of those runs out first sets how much actually changes hands. Quantity traded is the **smaller** of $QD$ and $QS$, every time, under a ceiling or a floor." },
    { t: 'example', title: 'A \\$6 ceiling on hats', x: "At \\$6, quantity demanded is 6,000 hats and quantity supplied is 2,000. Buyers want 6,000; only 2,000 exist. **2,000 hats trade.** The shortage is the gap between the two sides: 6,000 − 2,000 = **4,000 hats**. Note that the shortage and the quantity traded are different numbers answering different questions — one is what did not happen, the other is what did." },

    { t: 'flag', correction: 'X4', x: "The deadweight-loss screencast states the shortage as **\"\\$5,000\"**. Two separate things are wrong with that. The figure is **4,000**, not 5,000. And a shortage is a count of hats, not a sum of money, so there is no dollar sign on it. $QD − QS$ = 6,000 hats − 2,000 hats = 4,000 hats." },
    { t: 'exam', x: "Write the unit. _A shortage of 4,000 hats_ — not \\$4,000, and not a bare 4,000. A shortage or a surplus is always a quantity gap. The course's own screencast slips on exactly this point, which makes it the kind of detail worth being deliberate about rather than lucky about." },

    { t: 'h', x: 'Floors, and where the surplus shows up in a labour market' },
    { t: 'p', x: "A binding floor is the same geometry upside down. At a price held above $P*$, sellers want to sell more than buyers want to buy, and the leftover is a surplus of unsold units." },
    { t: 'p', x: "The minimum wage is the case the course cares about, and it needs a moment of re-orientation, because in a labour market the households are the **sellers** and the firms are the **buyers**. Workers supply labour; employers demand it. A wage floor above the market wage means more people want to work at that wage than employers want to hire. That surplus of labour has an ordinary name: **unemployment**." },
    { t: 'example', title: 'The same hats market, mirrored', x: "The course never works a floor numerically, so run one on the curves you already have. Put a floor at \\$14 — as far above $P*$ as the \\$6 ceiling sat below it. Quantity supplied is 6,000, quantity demanded is 2,000: a **surplus of 4,000 hats**, and only 2,000 trade, because buyers are now the short side. $CS$ = ½ × 2,000 × (\\$18 − \\$14) = \\$4,000. $PS$ works out at \\$20,000 — and that region is a trapezoid rather than a triangle, which is the subject of the next lesson. Total surplus is \\$24,000 and \\$8,000 is destroyed. The ceiling result with the two sides swapped." },

    { t: 'trap', x: "\"A ceiling helps buyers\" is at best a third of the story. At \\$6 there are 6,000 buyers who want a hat and 2,000 hats. The 2,000 who get one pay \\$4 less than they would have. The other 4,000 get nothing at all. A control does not lower the price for everybody — it lowers the price for whoever ends up holding the good, and removes the good from everyone else. The same argument runs in reverse for a floor: the sellers who still sell do better, and the ones squeezed out sell nothing." },
    { t: 'p', x: "Which 2,000 buyers get a hat is no longer settled by price, so it gets settled some other way: queues, waiting lists, who knows the shopkeeper, or a black market above the ceiling. Nothing guarantees the hats reach the buyers who wanted them most, and every consumer-surplus figure computed under a ceiling quietly assumes they do." },

    { t: 'exam', x: "Drawing a control: it is a horizontal line all the way across the graph, labelled _ceiling_ or _floor_ with its price. Drop dotted lines from where that line meets $D_1$ and where it meets $S_1$ down to the quantity axis, and mark **both** quantities — the gap between them is the shortage or the surplus and it has to be visible on the axis, not just asserted in the text. Label both axes, name both curves, attach the flowchart. And note that nothing shifts: no determinant changed, so $D_1$ and $S_1$ stay exactly where they were and you are reading two points off curves you have already drawn." },
    { t: 'key', x: "Binding means the legal price forbids $P*$. Once it binds, the quantity traded is whichever side is short, and the gap between the two sides is a number of hats." },
  ],

  /* -------------------------------------------------------------- deadweight loss -- */

  'deadweight-loss': [
    { t: 'p', x: "By the end of this page you can produce the \\$8,000 two different ways — by subtracting two total surpluses, and by measuring the trades that never happened — say which hats the \\$8,000 actually is, and explain why consumer surplus going up is not good news. Start from the distinction the whole lesson turns on: deadweight loss is value **destroyed**, not value moved. A transfer takes surplus out of one pocket and puts it in another, and the total is unchanged. Deadweight loss takes surplus out of a pocket and puts it nowhere." },

    { t: 'h', x: 'Two routes to the same \\$8,000' },
    { t: 'example', title: 'The \\$6 ceiling on hats', x: "At equilibrium, total surplus is \\$32,000. Under the ceiling, consumer surplus is \\$20,000 and producer surplus is \\$4,000, so total surplus is \\$24,000. $DWL$ = \\$32,000 − \\$24,000 = **\\$8,000**." },
    { t: 'p', x: "That is bookkeeping. It gives you the size of the loss and tells you nothing about what was lost, and it collapses the moment a question asks for the deadweight loss without handing you both totals. So here is the same number obtained by looking at what the ceiling actually stopped. Trade halts at 2,000 hats; the efficient quantity is 4,000. Look at hat number 2,001 through hat number 4,000. At Q = 2,000 the demand curve is at \\$14 — somebody would pay \\$14 for that hat. The supply curve there is at \\$6 — somebody would make it for \\$6. Eight dollars of value is sitting on the table and the ceiling prevents the trade. The gap narrows steadily and reaches zero at Q = 4,000." },
    { t: 'example', title: 'Route two: the hats that never got made', x: "$DWL$ = ½ × (4,000 − 2,000) × (\\$14 − \\$6) = ½ × 2,000 × \\$8 = **\\$8,000**. Same answer, and now you know what the \\$8,000 *is*: 2,000 hats that somebody wanted more than they cost to make, never made." },
    { t: 'key', x: "The deadweight-loss triangle has the quantity that stopped trading as its **base** and the buyer-seller gap at the stopping point as its **height**. It always sits between the demand curve and the supply curve, spanning from the quantity actually traded out to the efficient quantity." },

    { t: 'h', x: 'Check the shape before you pick a formula' },
    { t: 'p', x: "Consumer surplus under the ceiling is \\$20,000, and the formula on your sheet will not produce it. $CS$ = ½ × base × height is not the definition of consumer surplus — it is the area of a triangle, and the region is only a triangle when trade runs all the way to $Q*$, because that is the only case where demand comes down to meet the price line at the edge of the region. Trade stops at 2,000, where demand is still up at \\$14. The top of the region is cut off flat, and what you have is a **trapezoid**." },
    { t: 'table', head: ['Region', 'Working', 'Result'],
      rows: [
        ['$CS$ — trapezoid formula', 'width × (tall side + short side) ÷ 2 = 2,000 × [(\\$18 − \\$6) + (\\$14 − \\$6)] ÷ 2', '**\\$20,000**'],
        ['$CS$ — cut into two shapes', 'rectangle 2,000 × (\\$14 − \\$6) = \\$16,000, plus triangle ½ × 2,000 × (\\$18 − \\$14) = \\$4,000', '**\\$20,000**'],
        ['$PS$ — still a triangle', '½ × 2,000 × (\\$6 − \\$2), because supply reaches the \\$6 price line exactly where trade stops', '**\\$4,000**'],
      ] },
    { t: 'trap', x: "Reaching for ½ × base × height under the ceiling gives ½ × 2,000 × (\\$18 − \\$6) = \\$12,000. That is wrong by exactly \\$8,000, and the error does not stay put — it flows into total surplus and then into the deadweight loss, so one bad shape costs three answers. The habit that fixes it permanently: **decide what shape the region actually is, then use that shape's formula.** Rectangle, triangle, trapezoid. Those three carry every area you will be asked for between here and the end of the course." },

    { t: 'h', x: 'Transfer versus destruction' },
    { t: 'table', head: ['', 'At equilibrium', 'Under the \\$6 ceiling', 'Change'],
      rows: [
        ['Consumer surplus', '\\$16,000', '\\$20,000', '**+\\$4,000**'],
        ['Producer surplus', '\\$16,000', '\\$4,000', '**−\\$12,000**'],
        ['Total surplus', '\\$32,000', '\\$24,000', '**−\\$8,000**'],
      ] },
    { t: 'key', x: "Producers lost \\$12,000. Consumers gained \\$4,000. So \\$4,000 was **transferred** and \\$8,000 **evaporated**. That is \"destroyed, not transferred\" in two numbers, and it is the same \\$8,000 as the triangle." },
    { t: 'trap', x: "Consumer surplus went up, so consumers won and the market improved. The screencast makes this point twice, which is how you know students keep missing it. Consumer surplus genuinely rose, \\$16,000 to \\$20,000 — and the market got **less** efficient, because efficiency is the total and the total fell by \\$8,000. Producers paid three times what consumers received. And the \\$20,000 is itself optimistic: it assumes the 2,000 hats reach the buyers who value them most, which price is no longer sorting. If they are rationed by queue or luck, some go to \\$7 buyers while \\$17 buyers go home, consumer surplus is lower than \\$20,000, and the real deadweight loss is bigger than \\$8,000." },

    { t: 'p', x: "The course teaches deadweight loss exactly once, through a price ceiling, and then expects you to recognize it in three other places. It is not a fact about ceilings. **Deadweight loss appears whenever trades that both sides wanted do not happen.** The cause changes; the triangle does not. It is bounded by the demand curve and the true cost curve, and it spans from the quantity actually traded to the efficient quantity." },
    { t: 'list', ordered: false, x: [
      'A **ceiling or floor** stops trade at the short side — the case worked above.',
      'A **monopoly** holds output back to hold its price up, so the same units go unmade (Module 9).',
      'An **externality** means the cost the seller pays is not the true cost, so the market trades the wrong quantity (Module 11).',
      'A **tax** drives a wedge between what buyers pay and what sellers keep; quantity falls until the gap equals the tax, and $DWL$ = ½ × tax × the fall in quantity. _This one is beyond the material you were assigned — it is here because the shape is identical._',
    ] },

    { t: 'exam', x: "On a deadweight-loss graph the triangle has to be shaded and named, not implied. Label both axes. Name $D_1$ and $S_1$. Draw the control as a labelled horizontal line. Mark **both** the quantity actually traded and $Q*$ on the quantity axis, because the base of the triangle is the distance between them. Shade the triangle and label it $DWL$ with its value. Then the written explanation: which trades stopped happening, and why they were worth doing." },
    { t: 'widget', id: 'surplus-lab' },
  ],

};
