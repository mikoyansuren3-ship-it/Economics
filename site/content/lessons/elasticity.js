/**
 * Unit 2 — Elasticity (Module 5).
 *
 * The notes for this module are unusually thin (68 lines, no formula at all), so the legacy
 * prose carries most of the load here: the Ed formula, the cigarettes worked example, the
 * total-revenue rule, and the four determinants with their video examples.
 *
 * Four things the sources state but never build are built here:
 *   - the midpoint formula and why the base matters      (elasticity-calc)
 *   - the two endpoints of the scale, 0 and infinity     (elasticity-extremes)
 *   - elasticity varying along one straight line         (elasticity-extremes)
 *   - the sign convention for cross and income           (other-elasticities)
 *
 * All numeric work uses the course's own hats curve (P = 18 - 0.002Q) or the videos' own
 * figures. The two-panel practice figure is labelled as a construction, not course material.
 *
 * Dollar signs are escaped (\$) because a bare $ opens math mode in emk.
 */

export const LESSONS = {

  /* ============================================================ meaning == */

  'elasticity-meaning': [
    { t: 'p', x: 'Give this page two percentage changes — one in price, one in quantity demanded — and you will be able to say whether demand is elastic, inelastic, or unit elastic, and say why in the course\'s own words.' },

    { t: 'p', x: 'The law of demand already told you the direction: price up, quantity demanded down. Elasticity asks the follow-up question, and it is the only question a business actually cares about. **By how much?**' },

    { t: 'key', x: 'Whenever you see the word elasticity, think **responsiveness**. Price elasticity of demand is how responsive quantity demanded is to a change in the good\'s **own** price.' },

    { t: 'trap', x: 'The videos open with a rubber band: elastic goods stretch, inelastic goods barely move. It is **only an analogy**, and the video\'s own point in raising it was to warn you off taking it literally. Elasticity is not stretchiness, and it is not a firm\'s flexibility about what it makes. It is a measured ratio of two percentage changes.' },

    { t: 'p', x: 'One more thing to fix in place now. Price elasticity is about the good\'s **own** price, so it lives entirely on **one** demand curve — it is a **movement along** the curve, never a shift. Income and cross elasticity are the shift questions, and they get their own lesson.' },

    { t: 'h', x: 'The three classifications' },

    { t: 'table', head: ['Classification', 'Condition', 'Plain reading'],
      rows: [
        ['**Elastic**', '%ΔQD **>** %ΔP', 'Quantity moves proportionately _more_ than price'],
        ['**Inelastic**', '%ΔQD **<** %ΔP', 'Quantity moves proportionately _less_ than price'],
        ['**Unit elastic**', '%ΔQD **=** %ΔP', 'The two changes match exactly'],
      ] },

    { t: 'p', x: 'Notice what is being compared: two **percentages**, against each other. Not two dollar amounts, not price against quantity. The whole classification is one comparison, and the word "proportionately" is doing all the work.' },

    { t: 'h', x: 'The videos\' own numbers' },

    { t: 'table', head: ['Good', 'Price change', 'Quantity change', 'Verdict'],
      rows: [
        ['Basketball shoes', 'up 10%', 'down 20%', '**Elastic** — 20 beats 10'],
        ['Natural gas', 'up 10%', 'down 5%', '**Inelastic** — 5 loses to 10'],
        ['The unit case', 'up 20%', 'down 20%', '**Unit elastic** — they offset'],
      ] },

    { t: 'p', x: 'Read the middle row carefully. Natural gas demand is inelastic and quantity demanded **still fell**. Inelastic does not mean "no reaction". It means the reaction is the smaller of the two percentages.' },

    { t: 'h', x: 'Flat and steep, and what that picture is good for' },

    { t: 'p', x: 'Draw two demand curves through the same point and drop the price the same amount on both. The **flatter** curve gives up more quantity, so it is the more elastic one. The **steeper** curve barely moves, so it is the more inelastic one. That comparison is legitimate and it is what the quiz figures test.' },

    { t: 'trap', x: 'What is _not_ legitimate is turning that into a property of a single curve. "Steep means inelastic" is a statement about **two curves compared at the same point**. One straight demand curve is elastic at the top, unit elastic in the middle, and inelastic at the bottom, with the same slope throughout. The lesson on the extremes builds this out — do not carry the flat/steep card any further than the comparison it was made for.' },

    { t: 'exam', x: 'The quiz asks these definitions straight back in words, and the marks are lost on direction. **Elastic = quantity is the bigger percentage.** If you can only hold one of the three, hold that one and derive the other two from it.' },

    { t: 'key', x: 'Elastic, inelastic, unit elastic is a comparison of %ΔQD against %ΔP. Everything else in this unit — the formula, the extremes, the revenue rule — is that one comparison in a different costume.' },
  ],

  /* =============================================================== calc == */

  'elasticity-calc': [
    { t: 'p', x: 'By the end of this page you can put a number on responsiveness, classify on its absolute value, and handle the case the videos skipped: two price-quantity **points** rather than two ready-made percentages.' },

    { t: 'h', x: 'The formula' },

    { t: 'key', x: '$Ed = frac(pct Delta QD, pct Delta P)$ — quantity on top, price underneath. Reverse it and every answer you give is upside down.' },

    { t: 'p', x: 'Why percentages instead of dollars: a \\$1 change means something completely different depending on where you start. Gum going from \\$1 to \\$2 is a 100 percent jump. A textbook going from \\$100 to \\$101 is a 1 percent jump. Dollars cannot compare those two markets; percentages can.' },

    { t: 'h', x: 'The sign' },

    { t: 'p', x: '$Ed$ is technically **negative**, always, because of the inverse relationship built into the law of demand. Price up, quantity down — a positive over a negative. For price elasticity the minus sign is a byproduct, so you classify on the **absolute value** and move on.' },

    { t: 'trap', x: 'Do not generalise "take the absolute value" to the other two elasticities. It is a throwaway for $Ed$ only because $Ed$ has just one possible sign. For **cross and income elasticity the sign is the entire answer** — it is what tells substitutes from complements and normal from inferior. Stripping it there destroys the question. That lesson is at the end of this unit.' },

    { t: 'key', x: 'The threshold is $|Ed| = 1$. Above 1, elastic. Below 1, inelastic. Exactly 1, unit elastic.' },

    { t: 'example', title: 'Cigarettes', x: 'A cigarette price rise of 10 percent cuts smoking by 7 percent. Divide the quantity change by the price change — −7% over +10% — and $Ed = −0.7$. Take the absolute value: 0.7, less than 1, so cigarette demand is **inelastic**. Buyers cut back, but by proportionately less than the price rose.' },

    { t: 'chain', x: ['price up 10%', 'smoking down 7%', '$Ed = −0.7$', '$|Ed| = 0.7$', 'less than 1', '**inelastic**'] },

    { t: 'p', x: 'The videos push one step further on this example. **Youth smokers are more price-sensitive than adults**, because adults have more disposable income and a longer, stronger addiction. So adult demand is even **more** inelastic than youth demand — which is exactly why a cigarette tax bites hardest on the group it was least aimed at.' },

    { t: 'h', x: 'When you are handed two points instead of two percentages' },

    { t: 'p', x: 'The moment a question gives you a before and an after — price \\$10 to \\$12, quantity 100 to 80 — you have to pick a base to divide by, and the answer changes depending on which end you started from. This is the part the assigned videos never raised.' },

    { t: 'table', head: ['Base you divide by', '%ΔP', '%ΔQD', '$Ed$', 'Verdict'],
      rows: [
        ['Start at \\$10, price rising', '+20%', '−20%', '**−1.00**', 'unit elastic'],
        ['Start at \\$12, price falling', '−16.7%', '+25%', '**−1.50**', 'elastic'],
        ['Midpoint: average \\$11 and 90', '+18.2%', '−22.2%', '**−1.22**', 'elastic either way'],
      ] },

    { t: 'p', x: 'Same two points. Two different numbers, and the **classification flips**. That is the whole motivation for the midpoint formula: divide by the **average** of the two values and the result stops depending on which direction you walked.' },

    { t: 'key', x: 'Midpoint (arc) elasticity: $Ed = frac(Delta QD div avg QD, Delta P div avg P)$ — each percentage change is measured against the average of the two values, not against the starting one.' },

    { t: 'exam', x: 'The assigned videos used **simple percentage change from the starting point** — the cigarettes case is worked that way. Use that unless a question hands you two points and asks for "the" elasticity, or says arc or midpoint. Know both, and know which one the course used, so you do not "correct" a course-style answer into a mismatch.' },

    { t: 'trap', x: 'A very cheap wrong answer is $Delta Q div Delta P$ in raw units — 20 hats over 2 dollars, "10". That is a slope, not an elasticity, and it changes if you switch from dollars to cents. Elasticity is unit-free precisely because both halves are percentages.' },
  ],

  /* =========================================================== extremes == */

  'elasticity-extremes': [
    { t: 'p', x: 'This page does two things the sources never did: it draws the two ends of the elasticity scale, and it shows you that one straight demand curve has a different elasticity at every point on it.' },

    { t: 'h', x: 'The whole scale, end to end' },

    { t: 'table', head: ['$|Ed|$', 'Curve', 'What buyers do'],
      rows: [
        ['**0** — perfectly inelastic', '**vertical**', 'The same quantity at _any_ price'],
        ['between 0 and 1', 'steeper', 'Quantity reacts, by proportionately less'],
        ['**1** — unit elastic', '—', 'Quantity reacts proportionately'],
        ['greater than 1', 'flatter', 'Quantity reacts by proportionately more'],
        ['**∞** — perfectly elastic', '**horizontal**', 'Everything at the going price, **nothing** a penny above'],
      ] },

    { t: 'p', x: 'A **perfectly inelastic** demand curve is vertical: quantity demanded is the same number whatever the price. Insulin this week is the standard picture — the quantity is set by the illness, not by the price tag.' },

    { t: 'p', x: 'A **perfectly elastic** demand curve is horizontal: buyers will take every unit you can produce at the going price, and zero units one cent above it. That sounds like a curiosity. It is not.' },

    { t: 'key', x: 'The perfectly elastic case **is the demand curve facing every firm in perfect competition**. One wheat farmer who raises price by a cent sells nothing, because buyers have thousands of identical alternatives. That is what "price taker" means, drawn. You meet it again in Module 8 as a brand new fact — it is not new, it is $Ed = inf$.' },
    { t: 'widget', id: 'elasticity-explorer' },

    { t: 'exam', x: 'If you are asked to draw one of these, the graphing rules still apply and they are graded separately from the economics. **Label both axes** — price vertical, quantity horizontal. **Name every curve** ($D_1$, $D_2$) so a shift reads unambiguously without arrows. **Attach the cause-and-effect flowchart.** A graph on its own is marked as a gray area no matter how correct the line is.' },

    { t: 'h', x: 'Why one straight line has many elasticities' },

    { t: 'p', x: 'Slope is $frac(Delta P, Delta Q)$ in raw units, and on a straight line it never changes. Elasticity is a ratio of **percentages**, and a percentage depends on the base you divide by — which changes continuously as you slide along the line. Same line, same slope, different elasticity at every point.' },

    { t: 'list', x: [
      '**Upper left** — high price, low quantity. A dollar is a small percentage of a high price; one unit is a large percentage of a small quantity. Big %ΔQD over small %ΔP, so **elastic**.',
      '**Lower right** — low price, high quantity. Exactly the reverse, so **inelastic**.',
      '**The midpoint** — **unit elastic**, and the point where total revenue is at its maximum.',
    ], ordered: false },

    { t: 'example', title: 'The hats demand curve', x: 'The hats market curve runs from a price intercept of \\$18 down to a quantity intercept of 9,000, so $P = 18 - 0.002Q$. Walk down it and elasticity falls from 3.5 to 0.5 while the slope never moves.' },

    { t: 'table', head: ['Where', 'P', 'Q', '$|Ed|$', 'Region'],
      rows: [
        ['Upper part', '\\$14', '2,000', '3.50', 'elastic'],
        ['Market equilibrium', '\\$10', '4,000', '1.25', 'elastic'],
        ['Midpoint', '\\$9', '4,500', '1.00', 'unit elastic'],
        ['Lower part', '\\$6', '6,000', '0.50', 'inelastic'],
      ] },

    { t: 'trap', x: 'Asked to compare the \\$14 point with the \\$6 point on this line, the tempting answer is "equally elastic, it is the same curve, the slope is the same". It is wrong. Slope is constant along a straight line; **elasticity is not**, because elasticity is a ratio of percentages and the base changes as you move. Elastic up top, unit elastic at the midpoint, inelastic down below.' },

    { t: 'p', x: 'A free cross-module observation from that table: the hats market\'s own equilibrium at \\$10 sits in the **elastic** region, and the \\$6 price ceiling from Module 6 pushes buyers down into the **inelastic** region of the same curve.' },

    { t: 'h', x: 'Reading two curves side by side' },

    { t: 'p', x: 'The two-panel practice figure gives both markets the same price fall, \\$10 to \\$8, a drop of 20 percent. **Market A** quantity goes 100 to 180, up 80 percent, so $Ed = -4$ — elastic, and drawn flatter. **Market B** quantity goes 100 to 115, up 15 percent, so $Ed = -0.75$ — inelastic, and drawn steeper. Those figures are a practice construction, not one of the course\'s worked examples; the course\'s own numbers are the ones in the hats table above.' },

    { t: 'exam', x: 'A steep-versus-flat comparison is only meaningful when both curves face the **same price change from the same point**, which is why the practice figure fixes \\$10 to \\$8 in both panels. If a question compares two curves without holding that fixed, the comparison is not answerable from the shapes alone.' },
  ],

  /* ======================================================= determinants == */

  'elasticity-determinants': [
    { t: 'p', x: 'By the end of this page you can look at a good you have never seen in a question before and predict whether its demand is elastic, and you can spot the two options that are put in front of you to make you pick them.' },

    { t: 'key', x: 'Every determinant is a version of one idea: **how easy is it to walk away?** The easier it is to walk away when the price rises, the more elastic demand is.' },

    { t: 'h', x: 'The four determinants' },

    { t: 'table', head: ['#', 'Determinant', 'How it runs'],
      rows: [
        ['1', '**Necessity vs. luxury**', 'Necessities are **inelastic** — natural gas for heating: price up, quantity demanded barely moves. Luxuries are **elastic** — cowboy boots, luxury cars: price up, quantity demanded drops a lot.'],
        ['2', '**Share of income or budget**', 'A **larger** share of your budget means **more** elastic — steak, rent. A **smaller** share means more inelastic — after-dinner mints, toothpicks, even when both feel essential to the meal.'],
        ['3', '**Availability of close substitutes**', 'More substitutes means **more** elastic. Fewer substitutes means more inelastic.'],
        ['4', '**Time**', 'Every good is more elastic in the **long run**, because time lets people find substitutes and change their habits.'],
      ] },

    { t: 'p', x: 'Two of those four need their examples spelled out, because the examples are where the quiz lives. **Substitutes — category versus product.** A broad **category** is inelastic: there is no substitute for "shoes". A **specific product inside** that category is elastic: black high-top basketball shoes have dozens of near-identical rivals one shelf over. Same goods, opposite answers, and the only thing that changed is how narrowly the question drew the boundary.' },

    { t: 'p', x: '**Time — gasoline.** In the short run demand barely budges: you are stuck with the commute you have and the car you own. In the long run it is far more responsive, because people carpool, move, or buy something fuel-efficient. Nothing about the good changed; the adjustment window did.' },

    { t: 'p', x: 'The classifications the quiz has already used: **luxury cars — elastic.** **Prescription medication, electricity, basic food items — inelastic**, all three as necessities with few substitutes.' },

    { t: 'h', x: 'The two distractors' },

    { t: 'p', x: '**Availability of close complements** is not a determinant. **Government regulations** is not a determinant. Both are written to look like they belong on the list. Regulation can move a price or restrict supply, and it can do so dramatically, but it is not itself a statement about how much quantity demanded reacts to price.' },

    { t: 'trap', x: 'Substitutes and complements are always taught as a matched pair, so when an option reads "availability of close complements" the brain completes the pattern and ticks it. Only **substitutes** are a determinant. Complements move the **position** of the demand curve — a shift, the Module 2 material — not its responsiveness to the good\'s own price. The notes record this exact distractor being caught mid-quiz.' },

    { t: 'p', x: '**A fifth factor the course reading adds: competitive dynamics.** A sole supplier faces inelastic demand; a competitive market faces elastic demand. The videos and the notes say there are exactly **four**, and four is the answer to give. Treat competitive dynamics as the reading\'s addition, and note it is really determinant 3 wearing a different hat — a sole supplier is a market with no substitutes.' },

    { t: 'exam', x: 'The graded form of this is "which is **NOT** one of the four determinants". Read for the negation, then look for complements or regulations. The **order** of the four is not graded — the notes list substitutes first, the reading lists necessity first, and no question turns on it.' },

    { t: 'h', x: 'Two answer keys that contradict the videos\' own rules' },

    { t: 'flag', x: 'An official key labelled **Diet Frizzy Cola price-inelastic**, and justified it with "many substitutes". By the video\'s own determinant 3, many substitutes means **more elastic**. The correct answer is **elastic**. This was later confirmed as an error by the quiz content itself.', correction: 'X3' },

    { t: 'flag', x: 'The same key labelled **an expensive restaurant meal inelastic**, and justified it with "a large portion of your food budget". By determinant 2, a larger budget share also means **more elastic**. The correct answer is **elastic**. Also later confirmed as an error.', correction: 'X4' },

    { t: 'p', x: 'A third item in the same set — **auto repairs on your only car**, labelled inelastic because it is a necessity — is **correct and internally consistent**. Keep it beside the other two. It is the control case that shows the pattern is learnable rather than something you have to memorise item by item.' },

    { t: 'trap', x: 'Because the wrong key put "inelastic" and "many substitutes" next to each other in your memory, that pairing can come back as an instinct. Substitutes are escape routes. The more of them there are, the more quantity runs away when price rises, so **more substitutes always means more elastic**.' },

    { t: 'trap', x: 'The budget-share error is seductive for a second reason: expensive feels like important, and important feels like you will pay anything. It runs the other way. The bigger the bite a good takes out of your budget, the harder you shop and the more you cut when its price rises — **a larger budget share means more elastic**.' },
  ],

  /* ============================================== total revenue test ===== */

  'total-revenue-test': [
    { t: 'p', x: 'This is the reason anyone outside a classroom measures elasticity. By the end of this page you can say whether a firm should raise or cut price to bring in more revenue, and — the version that actually gets tested — run the inference backwards from what happened to revenue. Start from $TR = P times Q$. Raise the price and you make the first term bigger and the second term smaller. Which effect wins is not a matter of opinion; it is exactly what elasticity measures.' },

    { t: 'key', x: '**Inelastic demand -> raise price** to raise total revenue: quantity barely falls, so the price gain wins. **Elastic demand -> lower price** to raise total revenue: quantity rises more than proportionally, so volume wins.' },

    { t: 'table', head: ['Demand is', 'To raise $TR$', 'Because'],
      rows: [
        ['**Inelastic** ($|Ed| < 1$)', '**raise** price', 'The price effect beats the quantity effect'],
        ['**Elastic** ($|Ed| > 1$)', '**lower** price', 'The quantity effect beats the price effect'],
        ['**Unit elastic** ($|Ed| = 1$)', 'neither', 'The two effects cancel — $TR$ does not move'],
      ] },

    { t: 'p', x: 'This is the electric company versus the airlines. The electric company faces inelastic demand and raises rates. An airline faces elastic demand and runs a fare sale. **Both are behaving correctly.** The honest answer to "should we raise or lower price to boost revenue" is "it depends" — and elasticity is the thing it depends on.' },

    { t: 'h', x: 'Where total revenue is highest' },

    { t: 'p', x: 'The unit-elastic case is not just the boring middle option. It is the peak. Walk down the hats demand curve, $P = 18 - 0.002Q$, and watch total revenue.' },

    { t: 'table', head: ['P', 'Q', '$TR$', '$|Ed|$', 'Region'],
      rows: [
        ['\\$12', '3,000', '\\$36,000', '2.00', 'elastic'],
        ['\\$10', '4,000', '\\$40,000', '1.25', 'elastic'],
        ['**\\$9**', '**4,500**', '**\\$40,500**', '**1.00**', '**unit elastic — the maximum**'],
        ['\\$6', '6,000', '\\$36,000', '0.50', 'inelastic'],
      ] },

    { t: 'p', x: 'From \\$12 down to \\$9, cutting price **raises** revenue, because demand is elastic up there. From \\$9 down to \\$6, cutting price **lowers** it, because demand has gone inelastic. The \\$12 and \\$6 rows both land on \\$36,000 — the curve rises to the midpoint and falls away symmetrically.' },

    { t: 'key', x: 'Total revenue is maximised where demand is **unit elastic**, at the midpoint of a linear demand curve. Every price move away from that point, in either direction, brings in less.' },

    { t: 'p', x: 'One more thing that peak is worth: $TR$ is at its maximum exactly where $MR = 0$. That is the same midpoint. When Module 9 tells you a monopolist never operates on the inelastic half of its demand curve, this table is the reason — on the inelastic half $MR$ is negative, so selling another unit brings in less money in total.' },

    { t: 'h', x: 'Running it backwards' },

    { t: 'p', x: 'The forward direction is a recommendation. The backward direction is a deduction, and exams prefer deductions: you are told what a firm did and what happened to revenue, and asked what demand must have been.' },

    { t: 'table', head: ['The firm', '$TR$', 'So demand was'],
      rows: [
        ['raised price', 'rose', '**inelastic**'],
        ['raised price', 'fell', '**elastic**'],
        ['cut price', 'rose', '**elastic**'],
        ['cut price', 'fell', '**inelastic**'],
        ['moved price either way', 'did not change', '**unit elastic**'],
      ] },

    { t: 'chain', x: ['price raised', 'total revenue fell', 'the quantity loss outweighed the price gain', '%ΔQD > %ΔP', '**elastic**'] },
    { t: 'widget', id: 'elasticity-explorer' },

    { t: 'exam', x: 'Do not memorise that table as four separate facts. Read every row off one sentence: **price and total revenue move in the same direction when demand is inelastic, and in opposite directions when demand is elastic.** That one line reconstructs all five rows and cannot be mixed up under time pressure.' },

    { t: 'trap', x: '"Raising the price raises revenue" feels like arithmetic — the price went up, so the money went up. It is only true on the inelastic half. On the elastic half raising price loses revenue, which is why airlines discount rather than surcharge. The mirror-image trap is just as common: "cutting price always wins on volume" is only true while demand is elastic.' },

    { t: 'h', x: 'The cigarette tax, and the tension it creates' },

    { t: 'p', x: 'A cigarette tax is asked to do two jobs at once: raise revenue **and** discourage smoking. An elastic response is a big health win and weak revenue. An inelastic response is strong revenue and weak health impact. **You cannot fully get both**, and cigarette demand is inelastic ($|Ed| = 0.7$), so this tax is much better at collecting money than at stopping smoking. That is not a paradox, it is the general rule stated backwards: **a tax raises the most revenue exactly where it changes behaviour least.** The same tension shows up whenever a firm sets a price or runs a sale, and Unit 3 finishes the argument on a graph, where the elasticity of each side decides who actually pays.' },
  ],

  /* ==================================================== other elasticities */

  'other-elasticities': [
    { t: 'p', x: 'Two more elasticities, and one rule that governs both: here the **sign is the answer**. By the end of this page you can read a positive or negative number and name the kind of good.' },

    { t: 'h', x: 'Three elasticities, one idea' },

    { t: 'p', x: 'These are not three unrelated formulas bolted onto the end of the module. Each one measures how buyers respond to one of the demand determinants you already learned in Module 2, and they sort exactly along the shift-versus-movement line the whole course is built on.' },

    { t: 'table', head: ['Elasticity', 'Responds to a change in', 'In Module 2 terms'],
      rows: [
        ['**Price elasticity of demand** ($Ed$)', 'the good\'s **own** price', 'a **movement along** the curve'],
        ['**Cross elasticity** ($Exy$)', 'the price of a **related** good', 'a **shift** of the curve'],
        ['**Income elasticity** ($Ei$)', 'consumer **income**', 'a **shift** of the curve'],
      ] },

    { t: 'key', x: 'Module 5 is not a detour. It is Module 2 with numbers attached: the determinants told you which way the curve moves, and the elasticities tell you how far.' },

    { t: 'h', x: 'Income elasticity' },

    { t: 'p', x: '$Ei = frac(pct Delta QD, pct Delta Income)$ — how sensitive purchases are to a change in **income**. The video illustrates it with pizza and wine: as income rises you buy more of both, but not by the same proportion, and that difference is the whole measurement.' },

    { t: 'table', head: ['$Ei$', 'Kind of good', 'What it means'],
      rows: [
        ['**negative**', '**Inferior**', 'Income rises, you buy _less_ of it'],
        ['**between 0 and 1**', '**Normal**', 'You buy more, but a shrinking share of your income'],
        ['**greater than 1**', '**Superior** (luxury)', 'You buy more, and a growing share of your income'],
      ] },

    { t: 'p', x: 'The notes give the classification as "superior / normal / inferior" and never say what separates superior from normal. It is the number **1**. Both are positive — both are goods you buy more of as you get richer — but a superior good\'s quantity grows **faster** than your income does.' },

    { t: 'h', x: 'Cross elasticity' },

    { t: 'p', x: '$Exy$ measures how purchases of one good respond to a price change in **another** good: the percentage change in quantity demanded of X divided by the percentage change in the price of Y.' },

    { t: 'table', head: ['$Exy$', 'Relationship', 'The course\'s example'],
      rows: [
        ['**positive**', '**Substitutes**', 'Pizza and spaghetti — spaghetti gets dearer, pizza sales rise'],
        ['**negative**', '**Complements**', 'Hot dogs and ketchup — hot dogs get dearer, ketchup sales fall'],
        ['**about zero**', 'Unrelated', 'A price change in one says nothing about the other'],
      ] },

    { t: 'chain', x: ['hot dog price rises', 'fewer hot dogs bought', 'less ketchup wanted', 'ketchup demand shifts left', '$Exy$ is **negative**', '**complements**'] },

    { t: 'p', x: 'Complements are used together, so a price change in one moves demand for the other in the **opposite** direction. Substitutes replace each other, so it moves in the **same** direction. That is all the sign is recording.' },

    { t: 'trap', x: 'The absolute-value habit from price elasticity is the single most expensive mistake in this lesson. For $Ed$ the sign is throwaway because it is always negative. For $Exy$ and $Ei$ **the sign is the answer** — strip it and "substitutes" becomes indistinguishable from "complements", and "normal" from "inferior". There is nothing left to classify on.' },

    { t: 'exam', x: 'Given a bare number, check what it is an elasticity **of** before you touch it. $Ed = −0.7$: take the absolute value, 0.7, inelastic. $Exy = −0.7$: keep the sign, negative, **complements**. $Ei = −0.7$: keep the sign, negative, **inferior good**. Same digits, three different reading rules.' },

    { t: 'p', x: 'The closing point the module ends on: economists use elasticities to **describe** consumer behaviour; businesses use them to **predict** how consumers will react to changes in price and income. The description and the prediction are the same number, pointed in different directions.' },
  ],

};
