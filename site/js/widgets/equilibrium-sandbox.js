/**
 * Equilibrium sandbox — one curve shifts, or both.
 *
 * The thing this is built to teach is the simultaneous-shift result, which the course states
 * as a fact and never derives: when demand and supply both move the same way, the change in
 * quantity is definite and the change in price is ambiguous.
 *
 * Stating that is not convincing. What convinces is dragging the two shifts against each
 * other and watching price cross back over its starting value while quantity refuses to.
 * So the widget names the ambiguity explicitly, and says which shift is currently winning —
 * because "ambiguous" does not mean "unknowable", it means "depends on the relative sizes",
 * and a student who has seen it flip understands the difference.
 */

import { createPlot } from '../plot/engine.js';
import { HATS } from '../plot/econ.js';
import { price, qty } from '../lib/format.js';


/** Direction word plus the arrow, so the readout never relies on the glyph alone. */
function direction(now, before, epsilon = 0.005) {
  const delta = now - before;
  if (Math.abs(delta) < epsilon) return { word: 'unchanged', arrow: '=', tone: 'muted' };
  return delta > 0 ? { word: 'up', arrow: '↑', tone: 'flag' } : { word: 'down', arrow: '↓', tone: 'flag' };
}

export function mountEquilibriumSandbox(mount, options = {}) {
  const base = options.market ?? HATS;
  const state = { dD: 0, dS: 0 };

  const plot = createPlot(mount, {
    id: options.id ?? 'w-eq-sandbox',
    title: 'Shifting demand and supply',
    size: [520, 340],
    pad: { l: 58, r: 34, t: 24, b: 48 },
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
    caption: 'Move one curve, then move both. Watch which of price and quantity you can still call.',
  });

  // The original curves stay on the diagram as ghosts. The instructor grades shift direction
  // off curve *names*, not arrows, so both positions are labelled rather than annotated.
  plot.line({ id: 'D1', kind: 'linear', a: base.aD, b: base.bD, sign: '-', role: 'demand', variant: 'ghost', label: 'D₁', labelAt: 'end' });
  plot.line({ id: 'S1', kind: 'linear', a: base.aS, b: base.bS, sign: '+', role: 'supply', variant: 'ghost', label: 'S₁', labelAt: 'end' });
  const d2 = plot.line({ id: 'D2', kind: 'linear', a: base.aD, b: base.bD, sign: '-', role: 'demand', label: 'D₂', labelAt: 'end' });
  const s2 = plot.line({ id: 'S2', kind: 'linear', a: base.aS, b: base.bS, sign: '+', role: 'supply', label: 'S₂', labelAt: 'end' });

  plot.point({ x: base.qStar, y: base.pStar, r: 3.2, label: 'E₁' });
  const guide = plot.guide({ x: base.qStar, y: base.pStar });
  const point = plot.point({ x: base.qStar, y: base.pStar, label: 'E₂', tone: 'flag' });

  plot.handle({
    id: 'dD', axis: 'x', value: 0, min: -2500, max: 2500, step: 250,
    snap: [0], snapPx: 10, role: 'demand',
    readout: (v) => (v === 0 ? 'no shift' : `${v > 0 ? 'right' : 'left'} ${qty(Math.abs(v))}`),
    nativeInput: { mount: '.wg-ctl', label: 'Shift demand' },
    onInput(v) { state.dD = v; render(); },
  });
  plot.handle({
    id: 'dS', axis: 'x', value: 0, min: -2500, max: 2500, step: 250,
    snap: [0], snapPx: 10, role: 'supply',
    readout: (v) => (v === 0 ? 'no shift' : `${v > 0 ? 'right' : 'left'} ${qty(Math.abs(v))}`),
    nativeInput: { mount: '.wg-ctl', label: 'Shift supply' },
    onInput(v) { state.dS = v; render(); },
  });

  // The handles are sliders; their pills would sit on top of the curves and mean nothing
  // here, since what they move is a whole curve rather than a line on the chart.
  for (const id of ['dD', 'dS']) {
    plot.svg.querySelector(`[data-handle="${id}"]`).style.display = 'none';
  }

  const verdict = document.createElement('p');
  verdict.className = 'wg-verdict';
  verdict.setAttribute('role', 'status');
  plot.root.insertBefore(verdict, plot.readout);

  function render() {
    const next = base.shift({ dD: state.dD, dS: state.dS });

    d2.update({ a: next.aD });
    s2.update({ a: next.aS });
    guide.update({ x: next.qStar, y: next.pStar });
    point.update({ x: next.qStar, y: next.pStar });

    const dp = direction(next.pStar, base.pStar);
    const dq = direction(next.qStar, base.qStar);

    plot.setReadout({
      'Price': { text: `${price(next.pStar)} ${dp.arrow}`, tone: dp.tone },
      'Quantity': { text: `${qty(next.qStar)} ${dq.arrow}`, tone: dq.tone },
      'Was': { text: `${price(base.pStar)} · ${qty(base.qStar)}`, tone: 'muted' },
    });

    verdict.textContent = explain(state.dD, state.dS, dp, dq);
    verdict.dataset.tone = /ambiguous/.test(verdict.textContent) ? 'flag' : 'plain';

    plot.describe(
      `Demand shifted ${state.dD === 0 ? 'not at all' : `${state.dD > 0 ? 'right' : 'left'} by ${qty(Math.abs(state.dD))}`}, `
      + `supply shifted ${state.dS === 0 ? 'not at all' : `${state.dS > 0 ? 'right' : 'left'} by ${qty(Math.abs(state.dS))}`}. `
      + `Equilibrium moved from ${price(base.pStar)} and ${qty(base.qStar)} to ${price(next.pStar)} and ${qty(next.qStar)}.`,
    );
    plot.announce(verdict.textContent);
  }

  /**
   * The point of the whole widget. When the two shifts pull the same variable in opposite
   * directions, that variable's change depends on which shift is larger — so the honest
   * answer on an exam is "ambiguous", and the honest next sentence names what it depends on.
   */
  function explain(dD, dS, dp, dq) {
    if (dD === 0 && dS === 0) return 'Nothing has moved yet. Shift one curve, then try both at once.';

    if (dD === 0 || dS === 0) {
      const which = dD !== 0 ? 'Demand' : 'Supply';
      const way = (dD !== 0 ? dD : dS) > 0 ? 'right' : 'left';
      return `${which} alone shifted ${way}. One curve moving means both price and quantity are `
        + `definite: price ${dp.word}, quantity ${dq.word}.`;
    }

    const sameWay = (dD > 0) === (dS > 0);
    const bigger = Math.abs(dD) === Math.abs(dS) ? 'neither'
      : Math.abs(dD) > Math.abs(dS) ? 'demand' : 'supply';

    if (sameWay) {
      const settled = dD > 0 ? 'rises' : 'falls';
      if (bigger === 'neither') {
        return `Both curves shifted ${dD > 0 ? 'right' : 'left'} by the same amount, so quantity `
          + `${settled} and price lands exactly back where it started. Price is ambiguous: make `
          + 'one shift bigger and watch it move either way.';
      }
      return `Both shifted ${dD > 0 ? 'right' : 'left'}, so quantity definitely ${settled}. `
        + `Price is ambiguous — here the ${bigger} shift is larger, so price ${dp.word}. `
        + 'Make the other one larger and price reverses.';
    }

    if (bigger === 'neither') {
      return 'The curves shifted opposite ways by the same amount, so quantity lands back where '
        + `it started and price ${dp.word}. Quantity is the ambiguous one this time.`;
    }
    return `The curves shifted opposite ways, so price definitely ${dp.word}. Quantity is `
      + `ambiguous — the ${bigger} shift is larger, so quantity ${dq.word}.`;
  }

  render();

  return {
    plot,
    get state() { return { ...state }; },
    set(dD, dS) { state.dD = dD; state.dS = dS; render(); },
    values() {
      const next = base.shift({ dD: state.dD, dS: state.dS });
      return { pStar: next.pStar, qStar: next.qStar };
    },
  };
}
