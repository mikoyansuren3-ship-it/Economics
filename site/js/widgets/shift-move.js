/**
 * Shift versus movement.
 *
 * The chapter names this as a common mistake in applying the whole model, and the course
 * tests it in every module that follows. The rule is one sentence — a change in the good's own price
 * moves you along the curve, a change in anything else moves the whole curve — and students
 * still get it wrong, because reading the sentence never makes you *watch* the difference.
 *
 * So the widget separates the two causes into two controls and refuses to let either do the
 * other's job. Drag the own-price slider and the curve visibly does not move, however far
 * you drag. Press a determinant and the price line visibly does not move while the whole
 * curve slides underneath it. After a few goes the distinction stops being a rule to recall
 * and becomes a thing you have seen.
 *
 * The vocabulary is carried in the verdict line, because the course grades the words:
 * quantity demanded changed, or demand changed.
 */

import { createPlot } from '../plot/engine.js';
import { HATS } from '../plot/econ.js';
import { price, qty } from '../lib/format.js';

/**
 * Determinants, in the instructor's own lists and her order. The supply list is hers
 * verbatim — she expects it back in that order — and each entry carries the direction the
 * course assigns it.
 */
const DETERMINANTS = {
  demand: [
    { label: 'Tastes turn favourable', dir: +1, name: 'Tastes and preferences' },
    { label: 'A salmonella scare', dir: -1, name: 'Tastes and preferences' },
    { label: 'More buyers in the market', dir: +1, name: 'Number of consumers' },
    { label: 'Income rises (normal good)', dir: +1, name: 'Income' },
    { label: 'Income rises (inferior good)', dir: -1, name: 'Income' },
    { label: "A substitute's price rises", dir: +1, name: 'Price of a related good' },
    { label: "A complement's price rises", dir: -1, name: 'Price of a related good' },
    { label: 'Buyers expect prices to rise', dir: +1, name: 'Expectations' },
  ],
  supply: [
    { label: 'Input prices fall', dir: +1, name: 'Price of resources' },
    { label: 'More producers enter', dir: +1, name: 'Number of producers' },
    { label: 'A technology breakthrough', dir: +1, name: 'Technology' },
    { label: 'A new tax on the good', dir: -1, name: 'Taxes' },
    { label: 'A subsidy to producers', dir: +1, name: 'Subsidies' },
    { label: 'Sellers expect a higher price later', dir: -1, name: 'Expectations' },
  ],
};

const SHIFT_STEP = 1400;

export function mountShiftMove(mount, options = {}) {
  const m = options.market ?? HATS;
  const state = {
    side: options.side ?? 'demand',
    price: 13,
    shift: 0,
    last: null,          // { kind: 'movement' | 'shift', ... }
  };

  const plot = createPlot(mount, {
    id: options.id ?? 'w-shift-move',
    title: 'Movement along a curve, and a shift of the curve',
    size: [520, 330],
    pad: { l: 58, r: 40, t: 24, b: 46 },
    x: {
      min: 0, max: 9000,
      label: 'Quantity', ticks: [0, 2000, 4000, 6000, 8000], ticksCompact: [0, 4000, 8000],
      fmt: (v) => (v ? `${v / 1000}k` : '0'),
    },
    y: {
      min: 0, max: 20,
      label: 'Price', ticks: [0, 4, 8, 12, 16, 20], ticksCompact: [0, 10, 20],
      fmt: (v) => `$${v}`,
    },
    a11y: { role: 'application' },
    caption: 'Two controls, two different things. Only one of them can move the curve.',
  });

  const ghost = plot.line({ id: 'C1', kind: 'linear', a: m.aD, b: m.bD, sign: '-', role: 'demand', variant: 'ghost', label: 'D₁', labelAt: 'end' });
  const live = plot.line({ id: 'C2', kind: 'linear', a: m.aD, b: m.bD, sign: '-', role: 'demand', label: 'D₁', labelAt: 'end' });
  const guide = plot.guide({ x: 0, y: state.price });
  const dot = plot.point({ x: 0, y: state.price, r: 4.5, label: 'A' });

  /* ------------------------------------------------------------- controls -- */

  const sides = document.createElement('div');
  sides.className = 'wg-seg';
  sides.setAttribute('role', 'radiogroup');
  sides.setAttribute('aria-label', 'Which curve');
  for (const [value, label] of [['demand', 'Demand'], ['supply', 'Supply']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wg-seg-btn';
    button.textContent = label;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(state.side === value));
    button.addEventListener('click', () => {
      state.side = value;
      state.shift = 0;
      state.last = null;
      for (const sib of sides.children) sib.setAttribute('aria-checked', String(sib === button));
      buildDeterminants();
      render();
    });
    sides.appendChild(button);
  }
  plot.controls.appendChild(sides);

  const priceHandle = plot.handle({
    id: 'price', axis: 'y', value: state.price, min: 3, max: 17, step: 0.5,
    role: 'neutral',
    readout: (v) => `$${v.toFixed(2)}`,
    nativeInput: { mount: '.wg-ctl', label: "The good's own price" },
    onInput(v) {
      state.price = v;
      state.last = { kind: 'movement' };
      render();
    },
  });
  plot.svg.querySelector('[data-handle="price"]').style.display = 'none';

  const detWrap = document.createElement('div');
  detWrap.className = 'wg-dets';
  plot.controls.appendChild(detWrap);

  function buildDeterminants() {
    detWrap.replaceChildren();

    const heading = document.createElement('p');
    heading.className = 'wg-dets-head';
    heading.textContent = 'Or change something that is not the price:';
    detWrap.appendChild(heading);

    const row = document.createElement('div');
    row.className = 'wg-dets-row';
    for (const det of DETERMINANTS[state.side]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wg-det-btn';
      button.textContent = det.label;
      button.addEventListener('click', () => {
        // Clamp so repeated presses in one direction cannot slide the curve off the plot.
        state.shift = Math.max(-SHIFT_STEP, Math.min(SHIFT_STEP, state.shift + det.dir * SHIFT_STEP));
        state.last = { kind: 'shift', det };
        render();
      });
      row.appendChild(button);
    }
    detWrap.appendChild(row);

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'btn ghost small';
    reset.textContent = 'Put the curve back';
    reset.addEventListener('click', () => {
      state.shift = 0;
      state.last = null;
      render();
    });
    detWrap.appendChild(reset);
  }

  const verdict = document.createElement('p');
  verdict.className = 'wg-verdict';
  verdict.setAttribute('role', 'status');
  plot.root.insertBefore(verdict, plot.readout);

  /* --------------------------------------------------------------- render -- */

  function render() {
    const demand = state.side === 'demand';
    const shifted = state.shift !== 0;

    // Rebuild the market with the shift applied, then read the moved curve's intercept off it.
    const next = m.shift(demand ? { dD: state.shift } : { dS: state.shift });
    const a = demand ? next.aD : next.aS;
    const b = demand ? m.bD : m.bS;
    const sign = demand ? '-' : '+';
    const role = demand ? 'demand' : 'supply';
    const letter = demand ? 'D' : 'S';

    ghost.update({ a: demand ? m.aD : m.aS, b, sign, role, label: `${letter}₁` });
    ghost.el.style.display = shifted ? '' : 'none';
    live.update({ a, b, sign, role, label: shifted ? `${letter}₂` : `${letter}₁` });

    const q = demand ? Math.max(0, (a - state.price) / b) : Math.max(0, (state.price - a) / b);
    guide.update({ x: q, y: state.price });
    dot.update({ x: q, y: state.price });

    const word = demand ? 'demanded' : 'supplied';
    plot.setReadout({
      'Price': price(state.price),
      [`Quantity ${word}`]: { text: qty(q), tone: role },
      'The curve': { text: shifted ? `${letter}₁ → ${letter}₂` : 'has not moved', tone: shifted ? 'flag' : 'muted' },
    });

    verdict.textContent = explain();
    verdict.dataset.tone = state.last?.kind === 'shift' ? 'flag' : 'plain';

    plot.describe(
      `A ${state.side} curve. At ${price(state.price)} the quantity ${word} is ${qty(q)}. `
      + (shifted ? `The curve has shifted from ${letter}1 to ${letter}2.` : 'The curve is in its original position.'),
    );
    plot.announce(verdict.textContent);
  }

  function explain() {
    const demand = state.side === 'demand';
    const noun = demand ? 'demand' : 'supply';
    const qNoun = demand ? 'quantity demanded' : 'quantity supplied';

    if (!state.last) {
      return `Move the price slider, then press one of the buttons. Watch which one moves the `
        + `curve and which one only moves the dot.`;
    }

    if (state.last.kind === 'movement') {
      return `You changed the good's own price. The dot slid **along** the curve and the curve `
        + `itself did not move. That is a change in ${qNoun} — not a change in ${noun}. `
        + `Own price is the one thing that is never on the determinant list.`;
    }

    const { det } = state.last;
    const way = det.dir > 0 ? 'right' : 'left';
    const change = det.dir > 0 ? 'an increase' : 'a decrease';
    return `${det.name} is a determinant, so the **whole curve** moved ${way} — ${change} in `
      + `${noun}. The price line never moved. Direction is judged on the quantity axis: `
      + `right is an increase, left is a decrease, for both curves.`;
  }

  buildDeterminants();
  render();

  return {
    plot,
    get state() { return { ...state }; },
    setSide(side) { state.side = side; state.shift = 0; state.last = null; buildDeterminants(); render(); },
    setPrice(p) { priceHandle.set(p); },
    values() {
      const demand = state.side === 'demand';
      const next = m.shift(demand ? { dD: state.shift } : { dS: state.shift });
      const a = demand ? next.aD : next.aS;
      const b = demand ? m.bD : m.bS;
      return {
        q: demand ? (a - state.price) / b : (state.price - a) / b,
        shifted: state.shift !== 0,
        kind: state.last?.kind ?? null,
      };
    },
  };
}
