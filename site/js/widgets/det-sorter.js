/**
 * Determinant sorter.
 *
 * Every scenario below is one the course itself uses. Naming the determinant is half the
 * marks on these questions and the direction is the other half, so the widget asks for both
 * and scores them separately — a student who reliably picks the right determinant and
 * reliably gets the direction backwards has a specific, fixable problem, and a single
 * right-or-wrong verdict would hide it.
 *
 * Two of the scenarios are own-price changes. They are the point of the exercise: the
 * determinant list has no entry for the good's own price, so the honest answer is that
 * nothing shifts. A student who forces one of the six onto them has the exact misconception
 * the module is built to remove.
 *
 * Buttons rather than drag-and-drop. Drag needs a keyboard path that would have to be
 * invented and explained, and buttons need none.
 */

import { h, mount, announce } from '../lib/dom.js';
import { emk } from '../lib/emk.js';
import { mulberry32, shuffle } from '../lib/rng.js';

const DEMAND_BINS = [
  'Tastes and preferences',
  'Number of consumers',
  'Income',
  'Price of a related good',
  'Expectations',
  'None — this is a movement',
];

/**
 * Her six, plus one. `Natural conditions` is not on her list — it is on the reading's list of
 * four, and the reading's own examples (a drought, a good fishing season) have nowhere to go
 * without it. The lesson tells the student to learn the union of the two lists, so the drill
 * has to accept the union too.
 */
const SUPPLY_BINS = [
  'Price of resources',
  'Number of producers',
  'Technology',
  'Taxes',
  'Subsidies',
  'Expectations',
  'Natural conditions',
  'None — this is a movement',
];

/**
 * Scenarios drawn from the notes and the course's worked examples. `dir` is +1 for a
 * rightward shift, -1 for leftward, and 0 where nothing shifts at all.
 */
const DRILL_SCENARIOS = [
  // --- demand, from McGlasson's worked cases ---
  { side: 'demand', good: 'chicken', text: 'A salmonella scare hits the news.', bin: 'Tastes and preferences', dir: -1,
    why: 'Buyers want less chicken at every price, so the whole curve moves left.' },
  { side: 'demand', good: 'chicken', text: 'The price of beef, a substitute, rises.', bin: 'Price of a related good', dir: +1,
    why: 'Beef got dearer, so buyers switch toward chicken. Demand for chicken shifts right.' },
  { side: 'demand', good: 'chicken', text: 'The price of a complement to chicken rises.', bin: 'Price of a related good', dir: -1,
    why: 'The two are bought together, so a dearer complement drags chicken demand left.' },
  { side: 'demand', good: 'chicken', text: 'Consumer income rises, and chicken is a normal good.', bin: 'Income', dir: +1,
    why: 'For a normal good, higher income means more bought at every price.' },
  { side: 'demand', good: 'chicken', text: 'The price of chicken itself falls.', bin: 'None — this is a movement', dir: 0,
    why: 'Own price is not on the determinant list. You slide down the curve: quantity demanded rises, demand does not change.' },
  { side: 'demand', good: 'home solar panels', text: 'The electricity utility raises its rates sharply.', bin: 'Price of a related good', dir: +1,
    why: 'Grid electricity is a substitute for home solar. It got dearer, so demand for solar shifts right.' },
  { side: 'demand', good: 'home exercise equipment', text: 'A pandemic closes the gyms.', bin: 'Tastes and preferences', dir: +1,
    why: 'Buyers now want home equipment at every price.' },
  { side: 'demand', good: 'textbooks', text: 'Community college tuition is made free.', bin: 'Price of a related good', dir: +1,
    why: 'Tuition and textbooks are complements. A cheaper complement pulls textbook demand right.' },
  { side: 'demand', good: 'generic store-brand groceries', text: 'Household incomes rise across the board.', bin: 'Income', dir: -1,
    why: 'This is an inferior good, so higher income moves its demand left. Income is still the determinant — only the direction flips.' },
  { side: 'demand', good: 'bottled water', text: 'A hurricane is forecast for next week.', bin: 'Expectations', dir: +1,
    why: 'Buyers expect scarcity and higher prices, so they buy now. Demand rises today.' },

  // --- supply, from McGlasson's six and her examples ---
  { side: 'supply', good: 'AI cloud computing', text: 'The price of liquid-cooling systems, a key input, drops 30%.', bin: 'Price of resources', dir: +1,
    why: 'Costs fall, so profit at every price rises, so producers offer more. The curve shifts right.' },
  { side: 'supply', good: 'electric vehicles', text: 'GM and Ford both enter the market.', bin: 'Number of producers', dir: +1,
    why: 'More producers means more offered at every price.' },
  { side: 'supply', good: 'laptop computers', text: 'A new process doubles output per hour at the same cost.', bin: 'Technology', dir: +1,
    why: 'Technology cuts the cost per unit, so supply shifts right.' },
  { side: 'supply', good: 'oil', text: 'The government imposes a new per-barrel tax.', bin: 'Taxes', dir: -1,
    why: 'A tax raises the per-unit cost, so supply shifts left. Taxes and subsidies are mirror images and both shifts are parallel.' },
  { side: 'supply', good: 'wind energy', text: 'A production subsidy is introduced.', bin: 'Subsidies', dir: +1,
    why: 'A subsidy lowers the per-unit cost, so supply shifts right — the mirror image of a tax.' },
  { side: 'supply', good: 'petrol cars', text: 'Makers expect the price to fall next quarter.', bin: 'Expectations', dir: +1,
    why: 'Expecting a lower price later, producers push output into the market now, so supply rises today.' },
  { side: 'supply', good: 'wheat', text: 'The market price of wheat rises.', bin: 'None — this is a movement', dir: 0,
    why: 'Own price again. You slide up the curve: quantity supplied rises, supply does not change.' },
  { side: 'supply', good: 'steel', text: 'Electricity prices rise at every mill.', bin: 'Price of resources', dir: -1,
    why: 'Any production-cost factor counts. Costs up means supply left.' },

  // --- supply, from the reading's own examples ---
  { side: 'supply', good: 'wheat', text: 'The region growing most of the crop has its worst drought in 50 years.', bin: 'Natural conditions', dir: -1,
    why: 'The reading names natural conditions as a shifter; her list of six has no entry for weather. Either way, less is supplied at every price.' },
  { side: 'supply', good: 'salmon', text: 'Rain raises the rivers, cooler seas grow more plankton, and calm weather costs the boats fewer fishing days.', bin: 'Natural conditions', dir: +1,
    why: 'Good conditions raise what can be caught at any price, so supply shifts right — and the equilibrium price falls as a result.' },
];

const DIRECTIONS = [
  { id: 'right', label: 'Shifts right', dir: +1 },
  { id: 'left', label: 'Shifts left', dir: -1 },
  { id: 'none', label: 'Neither — it moves along', dir: 0 },
];

export function mountDetSorter(host, options = {}) {
  const root = h('div.wg.wg-sorter');
  host.appendChild(root);

  const state = {
    side: options.side ?? 'demand',
    queue: [],
    i: 0,
    picked: { bin: null, dir: null },
    checked: null,
    score: { right: 0, asked: 0, binOnly: 0, dirOnly: 0 },
  };

  // Seeded so a reload gives the same order — a scenario list that reshuffles under you
  // makes it impossible to tell whether you have seen an item before.
  function refill() {
    const pool = DRILL_SCENARIOS.filter((s) => s.side === state.side);
    state.queue = shuffle(pool, mulberry32(options.seed ?? 20260728));
    state.i = 0;
    state.picked = { bin: null, dir: null };
    state.checked = null;
  }

  function current() {
    return state.queue[state.i];
  }

  function bins() {
    return state.side === 'demand' ? DEMAND_BINS : SUPPLY_BINS;
  }

  function render() {
    const s = current();
    const done = state.checked !== null;

    mount(root,
      h('div.sorter-head',
        h('div.wg-seg', { role: 'radiogroup', 'aria-label': 'Which side of the market' },
          ...[['demand', 'Demand'], ['supply', 'Supply']].map(([value, label]) =>
            h('button.wg-seg-btn', {
              type: 'button', role: 'radio', 'aria-checked': String(state.side === value),
              onClick: () => { state.side = value; state.score = { right: 0, asked: 0, binOnly: 0, dirOnly: 0 }; refill(); render(); },
            }, label))),
        h('span.sorter-score', state.score.asked
          ? `${state.score.right} of ${state.score.asked}`
          : `${state.queue.length} scenarios`)),

      h('p.sorter-good', `The market for ${s.good}`),
      h('p.sorter-text', ...emk(s.text)),

      h('p.sorter-q', 'Which determinant is this?'),
      h('div.sorter-bins', { role: 'radiogroup', 'aria-label': 'Determinant' },
        ...bins().map((bin) => {
          const chosen = state.picked.bin === bin;
          const classes = [];
          if (chosen) classes.push('is-chosen');
          if (done) {
            if (bin === s.bin) classes.push('is-correct');
            else if (chosen) classes.push('is-wrong');
            else classes.push('is-dim');
          }
          return h('button.sorter-bin', {
            type: 'button', role: 'radio', 'aria-checked': String(chosen),
            class: classes.join(' '), disabled: done,
            onClick: () => { state.picked.bin = bin; render(); },
          }, bin);
        })),

      h('p.sorter-q', 'And which way does the curve move?'),
      h('div.sorter-dirs', { role: 'radiogroup', 'aria-label': 'Direction' },
        ...DIRECTIONS.map((d) => {
          const chosen = state.picked.dir === d.id;
          const classes = [];
          if (chosen) classes.push('is-chosen');
          if (done) {
            if (d.dir === s.dir) classes.push('is-correct');
            else if (chosen) classes.push('is-wrong');
            else classes.push('is-dim');
          }
          return h('button.sorter-bin', {
            type: 'button', role: 'radio', 'aria-checked': String(chosen),
            class: classes.join(' '), disabled: done,
            onClick: () => { state.picked.dir = d.id; render(); },
          }, d.label);
        })),

      done ? feedback(s) : null,

      h('div.sorter-actions',
        done
          ? h('button.btn', {
            type: 'button',
            onClick: () => {
              state.i = (state.i + 1) % state.queue.length;
              state.picked = { bin: null, dir: null };
              state.checked = null;
              render();
            },
          }, state.i === state.queue.length - 1 ? 'Start again' : 'Next scenario')
          : h('button.btn', {
            type: 'button',
            disabled: !state.picked.bin || !state.picked.dir,
            onClick: check,
          }, 'Check')),
    );
  }

  function feedback(s) {
    const binOk = state.checked.binOk;
    const dirOk = state.checked.dirOk;
    const both = binOk && dirOk;

    return h('div.sorter-after',
      h('p.sorter-verdict', { class: both ? 'is-ok' : 'is-no' },
        both ? 'Both right'
          : binOk ? 'Right determinant, wrong direction'
            : dirOk ? 'Right direction, wrong determinant'
              : 'Not quite'),
      h('p.sorter-why', ...emk(s.why)),
      !binOk ? h('p.sorter-correct', `The determinant is ${s.bin}.`) : null,
    );
  }

  function check() {
    const s = current();
    const binOk = state.picked.bin === s.bin;
    const chosenDir = DIRECTIONS.find((d) => d.id === state.picked.dir);
    const dirOk = chosenDir.dir === s.dir;

    state.checked = { binOk, dirOk };
    state.score.asked++;
    if (binOk && dirOk) state.score.right++;
    else if (binOk) state.score.binOnly++;
    else if (dirOk) state.score.dirOnly++;

    render();
    announce(binOk && dirOk ? 'Both right.' : `${binOk ? 'Determinant right' : 'Determinant wrong'}, ${dirOk ? 'direction right' : 'direction wrong'}. ${s.why}`);
  }

  refill();
  render();

  return {
    get state() { return { side: state.side, i: state.i, score: { ...state.score } }; },
    /** Answer the current scenario, for testing the scoring path. */
    answer(bin, dirId) { state.picked = { bin, dir: dirId }; check(); },
    current,
  };
}
