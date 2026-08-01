/**
 * The course map: units, lessons, and which skills each lesson teaches.
 *
 * Three conventions, settled once here because the design specs disagreed:
 *
 * 1. Skill ids keep the legacy `m<module>.<slug>` namespace. The 392 existing questions are
 *    already tagged that way, so migration is mechanical rather than a re-authoring job,
 *    and the module number stays visible — which matters, because the student's syllabus
 *    and their exam are both organised by module.
 * 2. Units group modules the way the material actually coheres, and each unit names its
 *    modules explicitly so nothing is renumbered out from under the student.
 * 3. Modules 9 and 10 are joint modules in the course, and perfect competition, monopoly
 *    and monopolistic competition are one method with one input varied. They live in a
 *    single unit for that reason.
 */

export const UNITS = [
  {
    id: 'foundations',
    n: 1,
    title: 'The economic way of thinking',
    modules: [1],
    promise: 'The four assumptions every later model rests on, and why a market of self-interested strangers produces things you actually want.',
    lessons: [
      {
        id: 'what-micro-studies',
        title: 'What microeconomics studies',
        objective: 'Say which questions are microeconomic ones, and name the two tools used to answer them.',
        skills: ['m1.scope'],
      },
      {
        id: 'scarcity-and-choice',
        title: 'Scarcity, and why choice is forced',
        objective: 'Explain why unlimited wants against limited resources makes choosing unavoidable.',
        skills: ['m1.scarcity'],
      },
      {
        id: 'opportunity-cost',
        title: 'Opportunity cost',
        objective: 'Identify what a choice actually costs — the best thing given up, not the money spent.',
        skills: ['m1.oppcost'],
      },
      {
        id: 'the-assumptions',
        title: 'What the theory assumes about people',
        objective: 'State the neoclassical assumptions, and say what each one buys and what it costs.',
        skills: ['m1.assume'],
      },
      {
        id: 'self-interest',
        title: 'Self-interest and the invisible hand',
        objective: 'Explain how self-interested behaviour ends up benefiting strangers, and what keeps it in check.',
        skills: ['m1.selfint'],
      },
    ],
  },
  {
    id: 'markets',
    n: 2,
    title: 'How markets work',
    modules: [2, 3, 4],
    promise: 'Given any headline about a market, say which curve moves, which way, and what happens to price and quantity — and draw it the way it gets graded.',
    lessons: [
      {
        id: 'demand-language',
        title: 'Demand, and quantity demanded',
        objective: 'Tell whether a sentence is about the whole curve or one point on it.',
        skills: ['m2.dq', 'm2.eff'],
      },
      {
        id: 'demand-shifts',
        title: 'What moves demand',
        objective: 'Ask "whose price changed?" and get shift-versus-movement right every time.',
        skills: ['m2.sm', 'm2.det', 'm2.read'],
      },
      {
        id: 'two-market',
        title: 'Tracing a change into a second market',
        objective: 'Show a price change as a movement in one market and a shift in the connected one.',
        skills: ['m2.two'],
      },
      {
        id: 'supply-basics',
        title: 'Supply and the profit chain',
        objective: 'State the law of supply causally and write out the chain from price to quantity supplied.',
        skills: ['m3.sq', 'm3.chain'],
      },
      {
        id: 'supply-shifts',
        title: 'The six supply determinants',
        objective: 'Name the determinants in the instructor’s order and run any scenario through the chain.',
        skills: ['m3.det', 'm3.dir'],
      },
      {
        id: 'graphing-rules',
        title: 'Drawing a graph that earns full marks',
        objective: 'Label both axes, name every curve, and attach the cause-and-effect flowchart.',
        skills: ['m3.conv'],
      },
      {
        id: 'equilibrium',
        title: 'Equilibrium',
        objective: 'Define equilibrium as QD = QS, and never say "demand equals supply".',
        skills: ['m4.def'],
      },
      {
        id: 'disequilibrium',
        title: 'Shortage, surplus, and how a market corrects itself',
        objective: 'Size the gap, say which way price moves, and know why the correction is a movement rather than a shift.',
        skills: ['m4.dis', 'm4.adj'],
      },
      {
        id: 'four-step',
        title: 'The four-step analysis',
        objective: 'Run the four steps on any one-curve shift and state the conclusion in a sentence.',
        skills: ['m4.four', 'm4.read'],
      },
      {
        id: 'both-shift',
        title: 'When both curves move',
        objective: 'Say which of price and quantity is definite and which is ambiguous.',
        skills: ['m4.both'],
      },
    ],
  },
  {
    id: 'elasticity',
    n: 3,
    title: 'Elasticity',
    modules: [5],
    promise: 'Put a number on how responsive buyers are, and use it to decide whether raising a price raises revenue.',
    lessons: [
      {
        id: 'elasticity-meaning',
        title: 'Elastic, inelastic, unit elastic',
        objective: 'Classify demand by comparing two percentage changes.',
        skills: ['m5.cls'],
      },
      {
        id: 'elasticity-calc',
        title: 'Computing elasticity',
        objective: 'Compute Ed, classify on the absolute value, and use the midpoint formula when the base matters.',
        skills: ['m5.calc'],
      },
      {
        id: 'elasticity-extremes',
        title: 'The extremes, and why slope is not elasticity',
        objective: 'Draw the perfectly elastic and perfectly inelastic cases, and see elasticity vary along one straight line.',
        skills: ['m5.read'],
      },
      {
        id: 'elasticity-determinants',
        title: 'What makes demand elastic',
        objective: 'Apply the four determinants, and reject complements and regulation as distractors.',
        skills: ['m5.det'],
      },
      {
        id: 'total-revenue-test',
        title: 'Elasticity and total revenue',
        objective: 'Say whether to raise or cut price for more revenue, and run the inference backwards.',
        skills: ['m5.rev'],
      },
      {
        id: 'other-elasticities',
        title: 'Income and cross elasticity',
        objective: 'Read the sign of an income or cross elasticity and name the kind of good.',
        skills: ['m5.other'],
      },
    ],
  },
  {
    id: 'surplus',
    n: 4,
    title: 'Surplus, efficiency, and intervention',
    modules: [6],
    promise: 'Measure what a market is worth to the people in it, and measure what a price control destroys.',
    lessons: [
      {
        id: 'consumer-surplus',
        title: 'Reading the demand curve backwards',
        objective: 'Read a demand curve as "the most a buyer will pay for this quantity", and compute the surplus.',
        skills: ['m6.cs', 'm6.ps'],
      },
      {
        id: 'total-surplus',
        title: 'Total surplus and efficiency',
        objective: 'Explain why total surplus is largest at the free-market equilibrium.',
        skills: ['m6.soc'],
      },
      {
        id: 'price-controls',
        title: 'Ceilings and floors',
        objective: 'Tell whether a control binds, and what shortage or surplus it creates.',
        skills: ['m6.cf'],
      },
      {
        id: 'deadweight-loss',
        title: 'Deadweight loss',
        objective: 'Compute DWL two ways and explain why higher consumer surplus is not the same as efficiency.',
        skills: ['m6.dwl', 'm6.read'],
      },
    ],
  },
  {
    id: 'costs',
    n: 5,
    title: 'Inside the firm: short-run costs',
    modules: [7],
    promise: 'Fill in any cost table, draw all four per-unit curves, and justify every feature of their shape.',
    lessons: [
      {
        id: 'fixed-variable',
        title: 'Fixed, variable, and the short run',
        objective: 'Classify any cost, and say why the short run is what makes a fixed cost fixed.',
        skills: ['m7.fv', 'm7.run'],
      },
      {
        id: 'marginal-cost',
        title: 'Marginal cost',
        objective: 'Compute MC from a table, and know why there is no MC at the first row.',
        skills: ['m7.mc'],
      },
      {
        id: 'the-averages',
        title: 'AFC, AVC, ATC',
        objective: 'Compute all three averages and check them against AFC + AVC = ATC.',
        skills: ['m7.avg'],
      },
      {
        id: 'curve-shapes',
        title: 'The shapes, and the pull effect',
        objective: 'Use MC against an average to say whether that average is rising or falling.',
        skills: ['m7.shape'],
      },
      {
        id: 'box-method',
        title: 'Reading totals off a per-unit graph',
        objective: 'Recover TC, VC and FC from the per-unit curves, and go the other way.',
        skills: ['m7.box', 'm7.read'],
      },
    ],
  },
  {
    id: 'structures',
    n: 6,
    title: 'Market structures',
    modules: [8, 9, 10],
    promise: 'One method — MR = MC for quantity, demand for price, ATC for cost — applied to three market structures that differ in exactly one thing.',
    lessons: [
      {
        id: 'pc-characteristics',
        title: 'Perfect competition',
        objective: 'List the characteristics and explain why they force price-taking.',
        skills: ['m8.char'],
      },
      {
        id: 'firm-vs-market',
        title: 'Market demand against firm demand',
        objective: 'Draw the downward market curve beside the firm’s horizontal one and explain the difference.',
        skills: ['m8.rev'],
      },
      {
        id: 'golden-rule',
        title: 'MR = MC',
        objective: 'Find the profit-maximising quantity, and say why every other quantity is worse.',
        skills: ['m8.max'],
      },
      {
        id: 'profit-loss-breakeven',
        title: 'Profit, loss, breakeven',
        objective: 'Compare P to ATC at q*, compute the rectangle, and explain why zero economic profit is not failure.',
        skills: ['m8.plb', 'm8.read'],
      },
      {
        id: 'shutdown',
        title: 'Operate at a loss, or shut down?',
        objective: 'Apply the P against AVC test, including the case where the firm loses money and keeps going.',
        skills: ['m8.shut'],
      },
      {
        id: 'pc-long-run',
        title: 'Entry, exit, and zero profit',
        objective: 'Trace how profit attracts entry until economic profit reaches zero.',
        skills: ['m8.lr', 'm8.grad'],
      },
      {
        id: 'monopoly-basics',
        title: 'Monopoly and barriers to entry',
        objective: 'Define pure monopoly, classify a barrier, and say why profit can persist.',
        skills: ['m9.def', 'm9.bar'],
      },
      {
        id: 'mr-below-price',
        title: 'Why marginal revenue sits below price',
        objective: 'Explain MR < P using the output effect and the price effect.',
        skills: ['m9.mr'],
      },
      {
        id: 'three-step',
        title: 'The three-step method',
        objective: 'Quantity from MR = MC, price from demand, cost from ATC — in that order.',
        skills: ['m9.step', 'm9.read'],
      },
      {
        id: 'monopoly-assessed',
        title: 'Is monopoly bad?',
        objective: 'Give both objections, shade the deadweight loss, and argue both sides of the innovation debate.',
        skills: ['m9.eff', 'm9.pd', 'm9.tax'],
      },
      {
        id: 'mon-comp',
        title: 'Monopolistic competition',
        objective: 'Place the firm’s demand curve on the contrast chain and graph its short run.',
        skills: ['m10.def', 'm10.dem', 'm10.sr'],
      },
      {
        id: 'mon-comp-long-run',
        title: 'Long run and excess capacity',
        objective: 'Show why entry drives profit to zero at a tangency, not at minimum ATC.',
        skills: ['m10.lr', 'm10.cap', 'm10.read'],
      },
      {
        id: 'compare-structures',
        title: 'The three structures side by side',
        objective: 'Reproduce the comparison table and explain which single difference generates the rest.',
        skills: ['m10.cmp'],
      },
    ],
  },
  {
    id: 'failure',
    n: 7,
    title: 'When markets fail',
    modules: [11],
    promise: 'Four ways a market gets the signal wrong, and the remedy that matches each one.',
    lessons: [
      {
        id: 'externalities',
        title: 'Externalities',
        objective: 'Split a cost into private, external and social, and say which way the market misses.',
        skills: ['m11.def', 'm11.neg'],
      },
      {
        id: 'remedies',
        title: 'Taxes, subsidies and patents',
        objective: 'Match the right remedy to the failure, including the technology-spillover exception.',
        skills: ['m11.rem'],
      },
      {
        id: 'public-goods',
        title: 'Public goods and free riders',
        objective: 'Place any good on the rival-by-excludable grid and explain the free-rider problem.',
        skills: ['m11.pub'],
      },
      {
        id: 'commons',
        title: 'Common resources',
        objective: 'Explain the tragedy of the commons and name the two fixes.',
        skills: ['m11.cr'],
      },
      {
        id: 'asymmetric-info',
        title: 'Asymmetric information',
        objective: 'Explain adverse selection through the lemons problem.',
        skills: ['m11.info'],
      },
    ],
  },
];

/**
 * Skill titles.
 *
 * The first 55 conceptual ids and 8 graph-reading ids are the legacy taxonomy, kept
 * verbatim so the existing bank re-tags without judgement calls. The additions at the end
 * cover notes content that had no questions at all — most of Module 11's second half.
 */
export const SKILLS = {
  // Module 1. The notes skip it entirely — they begin at Module 2 — so this unit is built
  // from the course reading alone.
  'm1.scope': { title: 'What microeconomics studies', can: 'I can tell a microeconomic question from a macroeconomic one, and name the two tools used to answer it.' },
  'm1.scarcity': { title: 'Scarcity and choice', can: 'I can explain why limited resources against unlimited wants forces every choice.' },
  'm1.oppcost': { title: 'Opportunity cost', can: 'I can name what a decision actually costs — the best alternative given up.' },
  'm1.assume': { title: 'The behavioural assumptions', can: 'I can state what the theory assumes about people and say what each assumption is for.' },
  'm1.selfint': { title: 'Self-interest and the invisible hand', can: 'I can explain how self-interested behaviour benefits strangers, and distinguish it from enlightened self-interest and altruism.' },

  'm2.dq': { title: 'Demand vs. quantity demanded', can: 'I can tell whether a sentence is about the whole curve or one point on it.' },
  'm2.eff': { title: 'Why demand slopes down', can: 'I can explain the substitution and income effects without confusing the income effect with the income determinant.' },
  'm2.sm': { title: 'Shift vs. movement', can: 'I ask whose price changed, and get shift versus movement right every time.' },
  'm2.det': { title: 'Determinants of demand', can: 'I can match any scenario to the determinant it changes.' },
  'm2.two': { title: 'Two-market tracing', can: 'I can show a price change as a movement in one market and a shift in another.' },
  'm2.read': { title: 'Reading movement vs. shift', can: 'I can look at a demand graph and say whether it shows a movement or a shift.' },

  'm3.sq': { title: 'Supply vs. quantity supplied', can: 'I keep the whole supply curve distinct from one quantity on it.' },
  'm3.chain': { title: 'The revenue and profit chain', can: 'I can write out the chain from a cost change to a supply change.' },
  'm3.det': { title: 'Determinants of supply', can: 'I can name the six determinants in the instructor’s order and apply any one.' },
  'm3.dir': { title: 'Reading shift direction', can: 'I judge increase and decrease on the quantity axis, not the price axis.' },
  'm3.conv': { title: 'Graphing conventions', can: 'I can label a graph so it earns full marks.' },

  'm4.def': { title: 'Defining equilibrium', can: 'I define equilibrium as QD = QS and never say demand equals supply.' },
  'm4.dis': { title: 'Surplus and shortage', can: 'I can spot disequilibrium, size the gap, and say which way price moves.' },
  'm4.adj': { title: 'How markets self-correct', can: 'I know the correction is a movement along both curves, because no determinant changed.' },
  'm4.four': { title: 'The four-step process', can: 'I can run the four steps and state the conclusion in a sentence.' },
  'm4.both': { title: 'When both curves shift', can: 'I can say which of price and quantity is definite and which is ambiguous.' },
  'm4.read': { title: 'Reading a shift on the graph', can: 'I can read a new equilibrium off a shifted diagram.' },

  'm5.cls': { title: 'Classifying elasticity', can: 'I can classify demand from a comparison of percentage changes.' },
  'm5.calc': { title: 'Calculating elasticity', can: 'I can compute Ed and classify on the absolute value.' },
  'm5.det': { title: 'Determinants of elasticity', can: 'I can apply the four determinants and reject the usual distractors.' },
  'm5.rev': { title: 'Elasticity and revenue', can: 'I can say whether to raise or cut price to raise total revenue.' },
  'm5.other': { title: 'Income and cross elasticity', can: 'I can read the sign and name the kind of good.' },
  'm5.read': { title: 'Reading elasticity from a graph', can: 'I know elasticity is not slope, and it varies along one straight line.' },

  'm6.cs': { title: 'Consumer surplus', can: 'I can read the demand curve backwards and compute consumer surplus.' },
  'm6.ps': { title: 'Producer surplus', can: 'I can compute producer surplus as the area above supply and below price.' },
  'm6.soc': { title: 'Social surplus and efficiency', can: 'I can explain why total surplus is largest at equilibrium.' },
  'm6.cf': { title: 'Ceilings and floors', can: 'I can tell whether a control binds and what it creates.' },
  'm6.dwl': { title: 'Deadweight loss', can: 'I can explain why higher consumer surplus is not the same as a more efficient market.' },
  'm6.read': { title: 'Reading surplus areas', can: 'I check what shape a surplus region actually is before picking an area formula.' },

  'm7.fv': { title: 'Fixed and variable costs', can: 'I can classify any cost as fixed or variable.' },
  'm7.avg': { title: 'The average costs', can: 'I can compute all three averages and check AFC + AVC = ATC.' },
  'm7.mc': { title: 'Marginal cost', can: 'I can compute MC from a table.' },
  'm7.shape': { title: 'Curve shapes and the pull effect', can: 'I can justify every feature of the four per-unit curves.' },
  'm7.box': { title: 'Reading cost off a graph', can: 'I can recover TC, VC and FC from the per-unit curves.' },
  'm7.run': { title: 'Short run vs. long run', can: 'I can say why the short run is what makes a fixed cost fixed.' },
  'm7.read': { title: 'Reading the cost graph', can: 'I can read any value off a cost diagram.' },

  'm8.char': { title: 'Characteristics of perfect competition', can: 'I can list them and explain why they force price-taking.' },
  'm8.rev': { title: 'Revenue for a price taker', can: 'I can derive P = MR = AR and compute each.' },
  'm8.max': { title: 'Profit maximization', can: 'I can find q* from MR = MC and say why other quantities are worse.' },
  'm8.plb': { title: 'Profit, loss, breakeven', can: 'I can compare P to ATC and compute the rectangle.' },
  'm8.shut': { title: 'The shutdown decision', can: 'I can apply the P against AVC test.' },
  'm8.lr': { title: 'The long run', can: 'I can trace entry driving economic profit to zero.' },
  'm8.grad': { title: 'Graddy and the real world', can: 'I can give two reasons the Fulton Fish Market was not perfectly competitive.' },
  'm8.read': { title: 'Reading the firm graph', can: 'I can read profit, loss and the shutdown case off a firm diagram.' },

  'm9.def': { title: 'What a monopoly is', can: 'I can define pure monopoly and distinguish it from monopoly power.' },
  'm9.mr': { title: 'Why MR is below price', can: 'I can explain it with the output effect and the price effect.' },
  'm9.step': { title: 'The three-step method', can: 'I take quantity from MR = MC, price from demand, cost from ATC.' },
  'm9.bar': { title: 'Barriers to entry', can: 'I can classify a barrier and say why profit persists.' },
  'm9.pd': { title: 'Price discrimination', can: 'I can define it and recognise it.' },
  'm9.eff': { title: 'Efficiency and regulation', can: 'I can show that a monopoly produces too little, and shade the loss.' },
  'm9.read': { title: 'Reading the monopoly graph', can: 'I never read price off MC or ATC.' },
  // Standard theory, but it appears nowhere in the notes for this course. Badged so it
  // never counts against a mastery figure the student is judging their readiness by.
  'm9.tax': { title: 'Taxing a monopoly', can: 'I can say why a per-unit tax changes output and a lump-sum tax does not.', beyond: true },

  'm10.def': { title: 'Defining monopolistic competition', can: 'I can define it and give real examples.' },
  'm10.dem': { title: "The firm's demand curve", can: 'I can place it on the contrast chain between the other two structures.' },
  'm10.sr': { title: 'Short run', can: 'I can graph the short run and read profit or loss off it.' },
  'm10.lr': { title: 'Long run and entry', can: 'I can show why entry drives profit to zero at a tangency.' },
  'm10.cap': { title: 'Excess capacity', can: 'I can explain why the firm operates just shy of minimum ATC.' },
  'm10.cmp': { title: 'Comparing the structures', can: 'I can reproduce the comparison table and explain what generates it.' },
  'm10.read': { title: 'Reading the long-run graph', can: 'I can tell tangency from minimum ATC on a diagram.' },

  'm11.def': { title: 'Market failure and externalities', can: 'I can name the four failures and split a cost three ways.' },
  'm11.neg': { title: 'Negative externalities', can: 'I can explain why unpriced costs make a market overproduce.' },
  'm11.rem': { title: 'Government remedies', can: 'I can match the right remedy to the failure.' },
  'm11.info': { title: 'Asymmetric information', can: 'I can explain adverse selection through the lemons problem.' },

  // Added: notes content with no legacy questions at all.
  'm11.pub': { title: 'Public goods and free riders', can: 'I can place a good on the rival-by-excludable grid and explain the free-rider problem.' },
  'm11.cr': { title: 'Common resources', can: 'I can explain the tragedy of the commons and name the two fixes.' },
};

/* ------------------------------------------------------------- derived -- */

export const UNIT_BY_ID = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export const LESSON_INDEX = UNITS.flatMap((unit) =>
  unit.lessons.map((lesson, i) => ({
    ...lesson,
    unitId: unit.id,
    unitTitle: unit.title,
    unitN: unit.n,
    index: i,
  })));

export const LESSON_BY_ID = Object.fromEntries(LESSON_INDEX.map((l) => [l.id, l]));

export const SKILL_IDS = Object.keys(SKILLS);

/** Which lesson owns a skill. Every skill must appear in exactly one lesson. */
export const LESSON_FOR_SKILL = (() => {
  const map = {};
  for (const lesson of LESSON_INDEX) {
    for (const skill of lesson.skills) map[skill] = lesson.id;
  }
  return map;
})();

export const SKILLS_FOR_UNIT = (unitId) =>
  (UNIT_BY_ID[unitId]?.lessons ?? []).flatMap((l) => l.skills);

/** Module numbers shown as a chip, so the site still matches the syllabus. */
export const moduleLabel = (unit) =>
  unit.modules.length === 1 ? `Module ${unit.modules[0]}` : `Modules ${unit.modules.join('·')}`;
