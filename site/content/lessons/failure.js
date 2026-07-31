/**
 * Unit 7 — When markets fail (Module 11).
 *
 * Source order: the Module 11 course reading first, the student's notes second, the pedagogy
 * report third. The reading confirms disclosure theory, the regulation weakness and the two
 * reasons economists prefer the corrective tax — all of which the notes had omitted, and which
 * were briefly mis-filed as outside the course.
 *
 * Three things this unit builds that neither source builds:
 *   - the corrective-tax geometry (recon-pedagogy-gaps §3.16), including the mirrored subsidy
 *     and the result that the efficient quantity of pollution is not zero (trap T18);
 *   - the missing-property-right unification of five scattered remedies (§3.15);
 *   - the fourth cell of the rival-by-excludable grid, badged as outside the course (§3.17).
 *
 * Every literal currency sign is written `\$` so emk emits it as text instead of opening math
 * mode. Curve names use McGlasson's graded S_1 / S_2 / D_1 / D_2 notation.
 */

export const LESSONS = {

  /* ============================================================ externalities == */

  externalities: [
    { t: 'p', x: 'By the end of this you can take any cost of an activity, split it into the part the firm pays and the part somebody else pays, add the two to get what it really costs society, and say from that split alone whether the market makes too much of the thing or too little.' },

    { t: 'p', x: 'Every efficiency result so far rested on one quiet assumption: the only people affected by a transaction are the buyer and the seller. **Market failure** is what happens when that assumption breaks. It is not one firm going bankrupt. The market still clears — it clears at the wrong quantity.' },

    { t: 'p', x: 'The course names **four sources of market failure**: externalities, public goods, asymmetric information, and the free rider problem. Externalities is the one the reading develops in full — the four videos it points at were never submitted, so everything in this unit comes from the reading and from your notes on it. An **externality**, also called a **spillover**, is a cost or benefit that lands on someone outside the transaction. Not the buyer, not the seller. A third party who never agreed to anything. Once one exists, the cost of an activity splits three ways.' },

    { t: 'list', x: [
      '**Private cost** — what the transacting firm actually pays. Labor, capital, energy, raw materials.',
      '**External cost** — what third parties bear, and the firm avoids paying.',
      '**Social cost** — private plus external. The true cost of the activity to everybody.',
    ], ordered: false },

    { t: 'key', x: '**Social cost = private cost + external cost.** When the external cost is zero, private and social cost are the same number and the market gets it right. Externalities are the case where that term is not zero.' },

    { t: 'table', head: ['Driving a car: private costs — you pay', 'External costs — someone else pays'], rows: [
      ['Purchase price', 'Smog and emissions'],
      ['Maintenance', 'Congestion'],
      ['Insurance', 'Highway wear'],
      ['Fuel', 'Climate effects'],
    ] },

    { t: 'example', title: 'The steel mill', x: 'The mill pays for labor, capital, energy and raw materials, and it pays those bills in full. It does not pay for the air, because **no one owns the air** and so no one sends it an invoice. Neighbors get disease, dirty houses, property damage and falling property values — a real loss of wealth, borne by people who were never part of the transaction. Because the mill avoids those costs, its private cost is **lower than the true cost to society**.' },

    { t: 'key', x: 'No one owns the air. That single fact is the whole mechanism — the mill is not cheating, it is responding correctly to a price of zero for something that is not free.' },

    { t: 'h', x: 'What that does to the graph' },

    { t: 'p', x: 'Draw the market as usual, then draw a second cost curve above supply. Call the firm’s own supply $S_1$ and the true social cost curve $S_2$. The **vertical gap between them is the external cost per unit** — read straight up from one quantity and the distance between the two curves is how much more that unit costs society than it costs the mill. That is the vertical read of a curve, the same move Unit 3 used to pull willingness to pay out of demand. Read horizontally you learn how much is traded; read vertically you learn what a unit is worth or what it costs. This diagram is unreadable without it.' },

    { t: 'chain', x: ['no one owns the air', 'the mill avoids the external cost', 'private cost sits below social cost', '$S_1$ sits below $S_2$', 'the price signal is too low', 'the market trades $Q_1$, past the efficient $Q_2$'] },

    { t: 'p', x: 'The market lands where $D_1$ crosses $S_1$. Efficiency is where $D_1$ crosses $S_2$. Between those two quantities sit units that cost society more than buyers value them — every one of them destroys value, and together they form a deadweight-loss triangle bounded by $D_1$ above and $S_2$ below. Unit 3’s \\$6 hats ceiling made the same triangle by stopping trade short of $Q*$; here trade runs past the efficient point instead. Same shape, opposite side, same reason.' },

    { t: 'p', x: 'When the spillover is a benefit instead of a cost, everything flips. Your flu shot protects the person behind you in line, and nobody pays you for that, so the benefit never enters your decision. The market **underproduces**. The course’s examples are education, inoculations, and Silicon Valley clustering — firms that gain from each other’s proximity and knowledge without paying for it.' },

    { t: 'table', head: ['', 'Negative externality', 'Positive externality'], rows: [
      ['Third party gets', 'A cost', 'A benefit'],
      ['Which signal is wrong', 'Private cost is below social cost', 'Private benefit is below social benefit'],
      ['Market quantity', 'Too much', 'Too little'],
      ['Course examples', 'Pollution, driving, a 2am stereo, a barking dog, a 7am leaf blower', 'Education, inoculations, Silicon Valley clustering'],
      ['Remedy', 'Corrective tax', 'Subsidy — or a patent, for technology spillovers'],
    ] },

    { t: 'key', x: 'Both cases have one root cause: **producers and consumers receive the wrong signals**. Prices fail to reflect the full cost or the full benefit, so people optimize correctly against a number that is wrong.' },

    { t: 'trap', x: '"Positive externality" sounds like good news, so it is tempting to read it as the market doing well and supplying plenty. It is the opposite. The spillover benefit is one nobody pays for, so it never reaches the buyer’s decision, and the market stops short. **Good spillover means too little. Bad spillover means too much.**' },

    { t: 'trap', x: 'It feels as though an externality means someone is breaking a rule, so the fix must be to catch them. The mill is paying every bill it is sent. There is no bill for the air. The failure is in what is priced, not in who is behaving badly — which is why the remedy is a price, not a prosecution.' },

    { t: 'exam', x: 'This diagram carries two curves that look alike, so labeling is the whole grade. Both axes named. Every curve named — $D_1$, $S_1$ for private cost, $S_2$ for social cost — so the reader knows which is which without arrows. Both quantities marked, $Q_1$ for the market and $Q_2$ for the efficient level. Then the cause-and-effect flowchart underneath, in words. A graph on its own is a gray area and loses marks even when the picture is right.' },
  ],

  /* ================================================================= remedies == */

  remedies: [
    { t: 'p', x: 'By the end of this you can name the remedy for any market failure the course puts in front of you, say what it costs the regulator to use it, and explain why technology spillovers get a different treatment from every other positive externality.' },

    { t: 'p', x: 'The negative externality exists because the mill faces a price of zero for the air. So set a price. Estimate the external cost per unit and tax the firm exactly that much. The word for what this does is **internalize** — make a firm bear a cost it was previously pushing onto others. That is the entire point of a corrective tax: not punishment, not revenue, but putting the missing number back into the firm’s own cost calculation. Unit 1 taught that a per-unit tax raises cost per unit and shifts supply up in a **parallel** shift. Here that shift finally does some work.' },

    { t: 'h', x: 'Watch the tax do the work' },

    { t: 'list', x: [
      'Start with $S_1$, what the mill pays, and $S_2$, private plus external cost. The vertical gap between them is the external cost per unit.',
      'The untaxed market lands where $D_1$ meets $S_1$, at $Q_1$ — too much.',
      'The efficient quantity is where $D_1$ meets $S_2$, at $Q_2$.',
      'Set the tax equal to the external cost per unit. $S_1$ shifts up in parallel by exactly that gap and lands on top of $S_2$.',
      'The mill now maximizes profit against the true cost and **chooses** $Q_2$ on its own. Nobody ordered it to.',
      'The deadweight-loss triangle between $Q_2$ and $Q_1$ disappears, because the units that destroyed value are no longer worth making.',
    ], ordered: true },

    { t: 'key', x: 'The efficient quantity of pollution is **not zero**. The tax does not ban steel. It makes the mill pay the real price of steel and then lets it choose. Some pollution is worth tolerating, because the steel is worth more than the harm it does.' },

    { t: 'trap', x: 'If pollution is a cost to society, zero pollution looks like the efficient answer. It is not. Zero output has zero external cost and also zero surplus. The graph says the target is $Q_2$, which is lower than the market’s $Q_1$ and still comfortably above zero. The remedy moves the quantity to the right level, it does not drive it to nothing.' },

    { t: 'table', head: ['Tool', 'How it works', 'Weakness'], rows: [
      ['**Corrective tax** (pollution tax)', 'Estimate the external cost, tax the firm that amount, and it internalizes the cost.', 'You have to know the exact size of the external cost.'],
      ['**Regulation**', 'Prohibit the activity outright, or mandate a specific abatement technology.', 'The regulator must know the best available technology **for every industry**.'],
      ['**Tolls**', 'Charge for use of a shared resource so each user faces the cost they impose.', 'Needs a way to meter and bill use.'],
    ] },

    { t: 'p', x: 'The source states two reasons most economists prefer the tax to a technology mandate. First, it moves society toward the **efficient level of output** rather than toward some engineering target. Second, it leaves an **ongoing incentive to innovate** — every unit of pollution avoided is tax saved, forever, whereas a firm that has installed the mandated equipment has no reason to do better.' },

    { t: 'h', x: 'Positive externalities and the one exception' },

    { t: 'p', x: 'The mirror of a tax is a **subsidy**. A subsidy lowers cost per unit and shifts supply **down** in a parallel shift, by the size of the external benefit, raising output to the efficient quantity. Same geometry as the corrective tax, opposite direction. That is what the Unit 1 claim that taxes and subsidies are mirror images actually looks like.' },

    { t: 'p', x: 'Technology spillovers break the pattern. A subsidy has to be sized, and sizing it means **measuring** the spillover — and technology spillovers are notoriously hard to measure. So instead the breakthrough firm gets a **patent**, which lets it capture most of the profits from its own discovery. The externality is internalized without anybody having to price it, and the incentive to invest in R and D survives. The reading calls patent protection "one of the most effective ways" to handle spillovers.' },

    { t: 'key', x: 'Negative externality → corrective tax. Standard positive externality → subsidy. Technology spillover → patent, not subsidy.' },

    { t: 'trap', x: 'The rule "positive externality gets a subsidy" was correct two paragraphs earlier for education and vaccination, so it feels safe to carry it to technology. It is the one place it does not hold. A subsidy requires measuring the spillover; technology spillovers cannot be measured reliably, so the remedy is a property right instead — a patent, which lets the inventor collect the benefit directly.' },

    { t: 'exam', x: 'The reading explicitly asks you to distinguish the subsidy case from the patent case, which means it is tested. Do not answer "subsidy" to a technology-spillover question on the grounds that the externality is positive.' },

    { t: 'p', x: 'One idea sits under all of them. The remedies look like a scattered list — tax, regulation, tolls, subsidies, patents, property rights. They are one move performed five ways. Almost every failure in this unit is a **missing property right**: nobody owns the air, the fish, the road, or the idea, so nobody has a reason to protect it and nobody gets a bill for using it.' },

    { t: 'table', head: ['What is unowned', 'So nobody pays for', 'The remedy invents an owner by'], rows: [
      ['The air over the mill', 'the damage the smoke does', 'charging for it — the corrective tax'],
      ['The fish in the ocean', 'the fish the next boat now cannot catch', 'assigning catch rights'],
      ['The road at rush hour', 'the delay you add to everyone behind you', 'charging a toll'],
      ['A new idea', 'the value copied by rivals', 'granting a patent'],
    ] },

    { t: 'key', x: 'Create the missing owner and the price appears. Once the price appears, the market does the rest by itself.' },

    { t: 'exam', x: 'If the answer is a graph, the tax or subsidy shift must be drawn **parallel** — same slope, different intercept — and the two supply curves named $S_1$ and $S_2$ so the direction is unambiguous without arrows. Both axes labeled. Cause-and-effect flowchart attached underneath, always.' },
  ],

  /* ============================================================= public-goods == */

  'public-goods': [
    { t: 'p', x: 'By the end of this you can take a good you have never seen classified before, ask two yes-or-no questions about it, and put it in the right box — and explain why the box marked "public good" is one the private market cannot supply.' },

    { t: 'p', x: 'Everything turns on two properties, and the course defines both.' },

    { t: 'list', x: [
      '**Rival** — one person’s consumption prevents another’s. Your cheeseburger cannot also be my cheeseburger.',
      '**Excludable** — it is easy or cheap to keep non-payers from consuming. A cinema can check tickets at the door.',
    ], ordered: false },

    { t: 'key', x: 'Classify by asking the two questions in order — rival? excludable? — never by trying to recall which list the item was on. The questions transfer to a good you have never seen. The list does not.' },

    { t: 'table', head: ['', 'Excludable', 'Non-excludable'], rows: [
      ['**Rival**', '**Private good** — cheeseburger, food, clothing, cars, houses', '**Common resource** — ocean fish, congested freeways, the Internet'],
      ['**Non-rival**', '**Club good** — Netflix, a toll bridge, cable TV', '**Public good** — national defense'],
    ] },

    { t: 'p', x: 'Three of those cells are the course’s own, with the course’s own examples. The **club good** cell is not in the reading — it is here because a grid with an empty corner is harder to hold in your head than a full one. Do not expect the term on the exam; do expect to be handed an unfamiliar good and asked to place it.' },

    { t: 'p', x: 'The source’s working definition of a **public good**: something you can consume at the same time as everybody else, even if you did not pay. A **free rider** is a person who benefits from something without expending effort or paying for it.' },

    { t: 'example', title: 'National defense', x: 'Private protection is worth \\$100 to your household. There are 100 million households, each willing to contribute \\$100, so the defense the country wants is worth \\$10 billion. Now reason the way an individual household reasons: if I keep my \\$100 and everyone else pays, I am exactly as well protected as before, and I am \\$100 richer. That logic is correct, it is available to every household, and every household can see it.' },

    { t: 'key', x: 'If everyone attempts to take a free ride, the ride will not exist.' },

    { t: 'chain', x: ['the good is non-excludable', 'non-payers cannot be shut out', 'paying is irrational for each household', 'contributions collapse', 'no private firm can cover its costs', 'government supplies it instead'] },

    { t: 'p', x: 'So the free-rider problem is not a claim about selfishness. Each household is doing the arithmetic correctly. The problem is structural: **non-excludability removes the seller’s ability to charge**, and a firm that cannot charge cannot supply. That is why the course lands on government provision — not because government is better at it, but because the private market has no mechanism at all.' },

    { t: 'p', x: 'This is the positive externality from the last two lessons taken to its limit. With education, most of the benefit lands on the student and a little spills over, so the market supplies too little. With national defense, essentially **all** of the benefit spills over, so the market supplies almost none.' },

    { t: 'key', x: 'Public goods are not a fifth idea. They are the underproduction case with the spillover turned all the way up.' },

    { t: 'trap', x: '"Public good" sounds like it means "provided by the government," so students classify by who supplies the thing. It is a property of the good, not of the supplier. A toll bridge is government-built and perfectly excludable. Public transport is government-run, rival at rush hour, and excludable by fare gate. Ask rival and excludable, never ask who runs it.' },

    { t: 'trap', x: 'Non-rival gets read as unlimited. It is not a claim about supply — it is a claim that **your** use does not reduce **mine**. A country has a finite amount of defense; protecting one more household happens to cost nothing extra once the system exists.' },

    { t: 'exam', x: 'The course lists the free rider problem as one of the four sources of market failure, on the same line as public goods. Reproduce the list as the course states it. Understand it as one mechanism: the free rider problem is how public goods fail.' },
  ],

  /* =================================================================== commons == */

  commons: [
    { t: 'p', x: 'By the end of this you can explain why a resource everybody owns gets used up, say why every individual doing it is behaving rationally, and name the two fixes the course gives.' },

    { t: 'p', x: 'A **common resource** is rival and non-excludable. The course’s phrasing is the one to keep: goods **owned by everyone and therefore owned by no one**. With no ownership there is little incentive to conserve or to use the thing efficiently.' },

    { t: 'key', x: '**Tragedy of the commons** — private incentives failing to provide adequate maintenance of a shared resource.' },

    { t: 'table', head: ['Resource', 'Rival?', 'Excludable?', 'What goes wrong'], rows: [
      ['Ocean fish', 'Yes — a fish you take is not there for anyone else', 'No — anyone with a boat and a rod can catch one', 'The stock is fished down'],
      ['A congested freeway', 'Yes — your car occupies space no one else can use', 'No — no property rights, so no one can be kept off', 'Congestion'],
      ['The Internet', 'Yes — simultaneous access competes for the same capacity', 'No — everyone can hit the site at once', 'Overcrowding, and the site slows down'],
    ] },

    { t: 'p', x: '"Freeway" is a misnomer. There are no property rights in the road, so drivers cannot be excluded, so they compete for limited space — and the congestion each driver creates for everybody behind them is a **negative externality**, the same third-party cost the steel mill imposed on its neighbors.' },

    { t: 'h', x: 'Why a rational person empties the pond' },

    { t: 'p', x: 'Take one more fish and you get the whole value of that fish. The cost — a slightly thinner stock next season — is spread across every boat on the water, and you bear only your share of it. So your private cost of taking the fish is far below the social cost of taking it, and it is worth your while to take it. Every boat faces the same arithmetic, and every boat is right.' },

    { t: 'chain', x: ['no owner', 'no one can be excluded', 'the user gets the full benefit', 'the cost is split across everyone', 'private cost sits below social cost', 'everyone overuses', 'the resource is depleted'] },

    { t: 'key', x: 'The commons is the negative externality from the first lesson with the polluters swapped for a crowd. Private cost below social cost, so too much of the activity — exactly the same failure, and exactly the same missing owner.' },

    { t: 'p', x: 'That is why the two fixes look familiar.' },

    { t: 'list', x: [
      '**Assign property rights** — give the resource an owner who loses money when it is depleted. Fishing quotas, catch shares, grazing rights.',
      '**Charge for use** — a toll, so each user faces some of the cost they impose on the others.',
    ], ordered: false },

    { t: 'trap', x: 'Common resources and public goods get merged, because both are non-excludable and both end badly. The difference is rivalry, and it is the whole difference. Ocean fish are **rival** — the fish you land is gone from the sea. National defense is **non-rival** — protecting your household takes nothing away from mine. Non-excludable plus rival means depletion; non-excludable plus non-rival means it never gets built.' },

    { t: 'trap', x: 'The tragedy reads like a story about greed, which suggests the fix is to persuade people to behave better. Nobody in the story is misbehaving. Each user is responding correctly to a cost signal that leaves out everyone else’s losses. Change the signal — an owner, or a charge — and the behavior changes without anyone becoming a better person.' },

    { t: 'key', x: 'A charge only fixes congestion if it falls on the thing that causes it. The reading contrasts two: a **toll**, higher at rush hour, and a **gasoline tax**. The gasoline tax is the **inferior** policy — it would reduce driving in general, but it does not reduce driving *at the peak*, which is when the congestion actually happens. The same logic sets peak-period fees in National Parks.' },

    { t: 'exam', x: 'Two fixes, and the course wants both named: assigning property rights, and charging for use. "Regulation" is the remedy list for externalities, not the phrasing used here.' },
  ],

  /* ========================================================== asymmetric-info == */

  'asymmetric-info': [
    { t: 'p', x: 'By the end of this you can explain how a market can be destroyed by nothing worse than one side knowing more than the other, walk the lemons argument through step by step, and say precisely what adverse selection selects.' },

    { t: 'p', x: '**Asymmetric information** is the case where one party to a transaction knows more than the other. **George Akerlof** won the Nobel Prize for analyzing it in the used car market — the **lemons problem**.' },

    { t: 'h', x: 'The lemons argument, one step at a time' },

    { t: 'example', title: 'A car that loses \\$5,000 in a month', x: 'You buy a new car for \\$25,000. A month later you want your old car and the money back, so you ask what yours is worth: about \\$20,000. It is in perfect condition with under 1,000 miles on it, and it has lost **\\$5,000** in a month. Nothing happened to the car. What changed is who knows what — a buyer now has to ask why a month-old car is for sale, and cannot rule out that it is a lemon. That \\$5,000 is the price of the buyer’s doubt.' },

    { t: 'p', x: 'The course names the lemons problem without walking it. It is worth walking, because the conclusion is stronger than it first looks: the market can unravel even when every single seller is honest.' },

    { t: 'chain', x: ['the seller knows whether the car is good', 'the buyer cannot tell them apart', 'the buyer will only pay a price for average quality', 'that price is below what a good car is worth', 'owners of good cars stop selling', 'average quality on the lot falls', 'buyers lower what they will pay again'] },

    { t: 'p', x: 'Each round pushes the best remaining cars out, which lowers the average, which lowers the price, which pushes out the next tier. Good cars leave the market not because anybody lied about them but because their owners cannot get paid what they are worth. What is left is lemons.' },

    { t: 'key', x: '**Adverse selection** — the market problem Akerlof analyzed. The informed party’s private knowledge skews **who participates** in the market and **on what terms**.' },

    { t: 'p', x: 'That definition rewards a slow read. Selection means the composition of the market changes: sellers sort themselves in or out on the basis of what only they know. Adverse means they sort the wrong way — the participants you would most want to trade with are the ones with the strongest reason to walk away.' },

    { t: 'trap', x: 'Adverse selection gets heard as "the seller lies about the car," so the fix looks like honesty. Nobody has to lie. Every seller can be completely truthful and merely silent, and the unravelling happens anyway, because the buyer still cannot verify which car is which. The failure is in what can be **proved**, not in what is said.' },

    { t: 'h', x: 'Why disclosure does not rescue it' },

    { t: 'list', x: [
      '**Disclosure theory** holds that sellers voluntarily reveal their superior information.',
      'The problem: truthful disclosure is **not individually rational** — a seller with a bad car gains nothing by saying so.',
      'And the buyer knows that, which undermines the disclosure **even when it is honest**. A good seller’s reassurance sounds exactly like a bad seller’s.',
      'Disclosure is only perceived as truthful if the seller is **punished** for failing to reveal exchange-relevant information.',
    ], ordered: false },

    { t: 'key', x: 'A claim is only believed when the person making it would suffer for making it falsely. Warranties, inspections, licensing and lemon laws all work by attaching that penalty.' },

    { t: 'p', x: 'Notice where this failure sits among the other three. An externality makes the market trade the wrong **quantity** at a price that is wrong by a measurable amount. Asymmetric information does something different: it drives the good side of the market out, and in the limit leaves no trade at all. The market does not overshoot. It shrinks.' },


    { t: 'exam', x: 'Four facts travel together here and the course states all four: Akerlof, the Nobel Prize, the used car market, and the term adverse selection. A question can ask for any one of them given the other three.' },

    { t: 'trap', x: 'Asymmetric information gets read as "the buyer knows nothing." The buyer usually knows the market well — average prices, common faults, what a fair deal looks like. What the buyer cannot know is the one thing that matters here: which specific car is in front of them. Asymmetric means unevenly distributed, not absent on one side.' },
  ],
};
