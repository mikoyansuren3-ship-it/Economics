/**
 * Unit 1 — The economic way of thinking (Module 1).
 *
 * Built from the Module 1 course reading alone. The student's notes begin at Module 2 and
 * say so explicitly, so there is no second source to cross-check against and nothing here
 * is carried over from the old site.
 *
 * The thing this unit has to do that the reading does not: say what the assumptions are FOR.
 * The reading lists them — rational, self-interested, maximising, aware of opportunity cost,
 * facing scarcity — as though they were claims about people. They are better understood as
 * the minimum needed to draw a demand curve, and every later module leans on one of them.
 * Stated that way they stop being a creed to accept and become machinery to inspect.
 *
 * Every literal currency sign is written `\$` so emk emits it as text rather than opening
 * math mode.
 */

export const LESSONS = {

  /* ====================================================== what micro studies == */

  'what-micro-studies': [
    { t: 'p', x: 'By the end of this page you can look at a question and say whether microeconomics is the field that answers it, name the kind of actor it is about, and name the two tools the rest of this course uses on every single problem.' },

    { t: 'p', x: '**Microeconomics** studies the behaviour and interactions of **individual economic actors** — an individual person, an individual household, an individual firm. The word doing the work is *individual*. Not the economy, not the unemployment rate, not inflation. One buyer, one seller, one market.' },

    { t: 'list', ordered: false, x: [
      '**Individual people** — you, deciding whether the coffee is worth \\$5.',
      '**Individual households** — a family deciding how much of its income goes to rent.',
      '**Individual firms** — one business deciding how much to produce and what to charge.',
    ] },

    { t: 'p', x: 'Those actors interact mainly by **buying and selling** goods, services and resources, and those exchanges happen in **markets**. A market is a place — physical or virtual — where buyers and sellers meet to trade. So microeconomics studies individual markets inside the economy: the market for cars, the market for smoothies, the labour market.' },

    { t: 'key', x: 'The two questions the whole field reduces to: **what determines how much an individual buyer will buy**, and **what determines how much an individual firm will produce and sell**. Demand answers the first. Supply answers the second. Every module after this one is those two curves, or the two of them together.' },

    { t: 'table', head: ['A microeconomic question', 'Not a microeconomic question'], rows: [
      ['Why did the price of eggs rise?', 'Why did the overall price level rise?'],
      ['How much should this firm produce?', 'How fast is the national economy growing?'],
      ['What happens to petrol sales if the price goes up?', 'What is the unemployment rate?'],
    ] },

    { t: 'p', x: 'The right-hand column is macroeconomics — the economy in aggregate. This course is the left-hand column throughout. When a question mentions *the* price, *a* firm, or *a* market, you are in scope.' },

    { t: 'trap', x: '"Micro means small" is close enough to be useful and wrong often enough to cost marks. The labour market for the whole country is enormous, and it is still microeconomics, because it is **one market** with buyers and sellers in it. The distinction is individual actors and individual markets against economy-wide aggregates, not small against large.' },

    { t: 'key', x: 'Microeconomics uses **demand and supply as its tools of analysis**. That sentence sounds like an aside on a first read. It is a promise about the rest of the course: the same two curves will be asked to explain price controls, taxes, monopoly and pollution, and they will manage it.' },
  ],

  /* ======================================================= scarcity and choice == */

  'scarcity-and-choice': [
    { t: 'p', x: 'By the end of this page you can say why economics exists at all — why there is a subject here rather than just a list of things people happen to want.' },

    { t: 'p', x: 'The reading puts it in one clause: individuals make decisions in the context of **scarce or limited resources and unlimited wants**, and *that is why individuals are forced to make choices*. Read the last part again. Choice is not presented as an opportunity. It is presented as something forced on you.' },

    { t: 'chain', x: ['wants are unlimited', 'resources are limited', 'you cannot have everything', 'you must choose', 'choosing means giving something up'] },

    { t: 'key', x: '**Scarcity** is the gap between unlimited wants and limited resources. It is not the same as poverty or shortage. A billionaire faces scarcity — there are only 24 hours in their day too. Scarcity is a permanent condition of the situation, not a temporary problem to be solved.' },

    { t: 'trap', x: 'Scarcity gets read as "there is not much of it", which makes it sound like something that could be fixed by producing more. If that were true, economics would end as soon as a society got rich enough. It does not, because wants expand as well. Scarcity is the *relationship* between wants and resources, not a fact about quantity.' },

    { t: 'p', x: 'This is the foundation for everything that follows, and it is worth being clear about why. A demand curve slopes down because you cannot have everything and must therefore weigh this against that. A firm has a cost curve because its resources are limited too. A production decision is a choice about where to point scarce inputs. Take scarcity away and the entire subject collapses — with unlimited resources nothing would have a price, because nothing would have to be given up to get it.' },

    { t: 'key', x: 'Scarcity forces choice. Choice creates cost. That cost is the next page.' },
  ],

  /* ========================================================== opportunity cost == */

  'opportunity-cost': [
    { t: 'p', x: 'By the end of this page you can take any decision — including one with no money in it — and name what it actually cost.' },

    { t: 'p', x: '**Every choice has a cost**, and the cost economists mean is not the price tag. It is the **opportunity cost**: the value of the best alternative you gave up in order to do what you did. Some are small and short-term. Some are enormous. The reading’s point is that recognising them makes for better decisions, and the reason is that the alternative is invisible unless you go looking for it. The thing you bought is in your hand. The thing you did not buy is nowhere.' },

    { t: 'key', x: 'Opportunity cost is the **best** alternative given up — not the sum of everything given up. If you skip a shift to go to a concert, the cost is the wages, not the wages plus the film you also did not see plus the sleep you also did not get. You could only have done one other thing.' },

    { t: 'example', title: 'An hour of your evening', x: 'You spend an evening studying. The money cost is zero — nothing was bought. The opportunity cost is whatever that evening would otherwise have been worth to you: a shift at work, at \\$18 an hour; or three hours with friends. Whichever of those you would actually have chosen is the cost of studying. That is a real cost, and no accountant will ever record it.' },

    { t: 'table', head: ['Decision', 'Money cost', 'Opportunity cost'], rows: [
      ['Going to university', 'Tuition and books', 'Tuition and books **plus** the salary you would have earned working those years'],
      ['Watching a free concert', 'Nothing', 'Whatever else that evening was worth'],
      ['A firm using a building it owns', 'Nothing — it already owns it', 'The rent it could have charged someone else'],
    ] },

    { t: 'trap', x: 'The free concert looks like it costs nothing, which is exactly why the concept is worth having. Free of charge is not free of cost. Anything that consumes time consumes the best thing you could have done with that time, and time is the resource nobody has more of.' },

    { t: 'key', x: 'That third row is the one that comes back. A firm using its own building pays no rent and records no expense, but it gives up the rent it could have collected — a real cost that never appears in its accounts. That gap between costs paid and costs incurred is exactly what separates **accounting profit** from **economic profit** in Module 8, and it is why a firm can look profitable on paper and be losing in economic terms.' },

    { t: 'p', x: 'The reading also builds opportunity cost into its account of how people decide: individuals are assumed to be **aware of the opportunities they sacrifice** and to **weigh the costs and benefits of each decision**. So opportunity cost is not only a tool you use on the exam. In this theory it is something the people being modelled are themselves doing, every time they choose.' },
  ],

  /* ============================================================ the assumptions == */

  'the-assumptions': [
    { t: 'p', x: 'By the end of this page you can state the assumptions the models rest on, say what each one is for, and say honestly where each one is weakest.' },

    { t: 'p', x: 'The reading is careful to attribute these: they belong to **neoclassical economics**, described as *a dominant school of thought* rather than the only one. That hedge is worth keeping. These are not laws of nature. They are simplifying assumptions, adopted because they make behaviour predictable enough to draw.' },

    { t: 'table', head: ['The assumption', 'What it says', 'What it buys the model'], rows: [
      ['**Self-interest**', 'People act to further their own interests.', 'Behaviour becomes predictable. Without it, no demand curve — a buyer might respond to a price cut any way at all.'],
      ['**Maximising**', 'People seek to maximise gains and minimise losses.', 'Gives a single best answer instead of a range of acceptable ones. This is where $MR = MC$ comes from.'],
      ['**Rationality**', 'People use full information about past and present to work out gains and losses.', 'Lets you assume nobody is confused, so any change in behaviour must come from a change in circumstances.'],
      ['**Opportunity-cost awareness**', 'People know what they are giving up and weigh costs against benefits.', 'Makes trade-offs explicit, which is what a curve with a slope represents.'],
      ['**Scarcity**', 'Limited resources against unlimited wants.', 'Makes choosing unavoidable, which is what gives the model anything to explain.'],
    ] },

    { t: 'key', x: 'Take any one of these away and a specific piece of machinery stops working. That is the honest reason they are here — not that they describe people accurately, but that the models cannot be drawn without them.' },

    { t: 'p', x: 'The rationality assumption is the one that draws the most fire, and it is worth seeing why rather than either swallowing or dismissing it. **Full information about the past and present** is a strong claim. Real buyers do not know every price in every shop, and they misjudge what will make them happy. The defence is not that the assumption is true; it is that it is close enough that the predictions hold up on average across many people, even where they fail for any one person.' },

    { t: 'trap', x: '"Self-interested" gets read as selfish, greedy, or indifferent to others. The reading blocks that reading directly: **many acts of selfless behaviour may be self-interested**. Giving to charity, helping a neighbour, and volunteering all fit, if the person doing them values the outcome. Self-interest means acting on your own preferences. It says nothing at all about what those preferences are.' },

    { t: 'key', x: 'The theory also calls the thing being maximised **utility** — the wealth or pleasure an actor seeks to gain. It is deliberately vague, and the vagueness is load-bearing: utility can be money, time, comfort, someone else’s wellbeing, or the satisfaction of having done the right thing. Adam Smith’s phrase for the same idea is that individuals are engaged in **bettering their condition**.' },

    { t: 'p', x: 'The reading adds a limit on that phrase that is easy to skim past. Individuals as maximisers is *behaviour we find in a market society*. In a **traditional society**, people may be perfectly content with their condition and entertain no thought of bettering it, least of all by pursuing wealth. So maximising is not being claimed as a universal human trait. It is being claimed as a description of how people behave in the kind of economy this course is about — which is a much more modest claim, and a more defensible one.' },
  ],

  /* ============================================================== self-interest == */

  'self-interest': [
    { t: 'p', x: 'By the end of this page you can answer the four questions the reading opens with: what self-interest is, why it matters to economics, how it differs from enlightened self-interest, and how that differs from altruism.' },

    { t: 'p', x: 'First the setting. A **market economy** is one where individuals own most of the resources — land, labour and capital — and control their use through **voluntary decisions in the marketplace**, with government playing a small role. Two forces run it: **self-interest** and **competition**. Adam Smith described both over 200 years ago and the description still holds.' },

    { t: 'h', x: 'What self-interest is' },

    { t: 'p', x: 'To be self-interested is simply to seek your own gain. The reading makes it concrete by actor:' },

    { t: 'list', ordered: false, x: [
      'To a **worker** — pursuing a higher-paying job, or better working conditions.',
      'To a **consumer** — getting more satisfaction from limited income and time, or the best quality at the lowest price.',
    ] },

    { t: 'p', x: 'The argument for the assumption is not philosophical, it is evidential, and the reading makes it by pointing at what never happens. We seldom see employees asking their employer to cut their wages and increase their workload to raise company profits. Customers do not walk into a supermarket demanding to pay more. Assume self-interest and you predict that correctly. Assume anything else and you do not.' },

    { t: 'key', x: 'Self-interest is not a moral claim about people. It is a **prediction that works**. That is the whole basis on which the reading asks you to accept it.' },

    { t: 'h', x: 'Why it matters: the baker' },

    { t: 'example', title: 'Adam Smith, The Wealth of Nations', x: '"It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest. We address ourselves not to their humanity, but to their self-love, and never talk to them of our necessities, but of their advantages."' },

    { t: 'p', x: 'So why does the baker bake? Not out of concern for whether you have eaten. He wants to earn enough to feed his family and buy what he wants, and baking bread for you is the most effective way he has found to do it. But notice the condition attached: his bread has to be **good enough**, and his service friendly enough, that you hand over your money **freely**. He cannot make you.' },

    { t: 'key', x: 'The miracle of a market system is that **self-interest produces behaviour that benefits others**. The baker aims at his own gain and hits your dinner, because in a voluntary exchange the only way to get what he wants is to give you something you want more than your money.' },

    { t: 'p', x: 'That last clause is the whole mechanism, and it is worth stating separately: the exchange is **voluntary**. You can walk away. Because you can walk away, the baker’s self-interest is only served by producing something you would choose. Smith’s claim is that as each of us pursues our own gain, our actions are guided — by **competition** and the **invisible hand** — toward the wellbeing of others and the wealth of the nation.' },

    { t: 'h', x: 'What stops it going wrong' },

    { t: 'p', x: 'The reading raises the obvious objection itself rather than waiting for you to: how does a market society stop self-interested, profit-hungry individuals from holding their fellow citizens to ransom? How does a workable arrangement come out of such a dangerous set of motivations?' },

    { t: 'key', x: 'The answer is **competition**. A baker who charges too much or bakes badly loses you to the baker down the road. Self-interest is what motivates; competition is what disciplines. Neither works alone — self-interest without competition is just a monopolist, which is Module 9.' },

    { t: 'h', x: 'Three things that are not the same' },

    { t: 'table', head: ['', 'You act because', 'Do you expect a return?'], rows: [
      ['**Self-interest**', 'the act benefits you directly', 'Yes — immediately and directly'],
      ['**Enlightened self-interest**', 'helping others benefits you in the long run', 'Yes — indirectly, and later'],
      ['**Altruism**', 'you value the other person’s wellbeing', 'No'],
    ] },

    { t: 'p', x: '**Enlightened self-interest** is the middle row: being kind to others in the hope that the behaviour comes back to you. Helping a colleague who may help you later; a firm treating its workers well because turnover is expensive. It looks generous from outside and is still, on this account, self-interested — the return is real, just deferred and indirect.' },

    { t: 'trap', x: 'Enlightened self-interest and altruism look identical from the outside, because the *action* is the same. The difference is entirely in why. Enlightened self-interest expects a return eventually; altruism does not. A question asking you to tell them apart is asking about the motive, and no description of the behaviour alone can settle it.' },

    { t: 'key', x: 'The four answers, in one place. **Self-interest** is seeking your own gain. It matters to economics because it makes behaviour predictable enough to model, and because in voluntary exchange it produces goods other people want. **Enlightened self-interest** is helping others because it pays you back later. **Altruism** expects nothing back.' },

    { t: 'p', x: 'One forward pointer, because this argument returns twice. Smith’s invisible hand is the mechanism behind the self-correcting market in Module 4 — nobody coordinates a shortage away, yet the price rises anyway. And the claim that voluntary exchange benefits both sides is what Module 6 turns into a measurable number, when consumer and producer surplus put a figure on how much each side gained.' },
  ],
};
