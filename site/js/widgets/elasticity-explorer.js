/**
 * Elasticity explorer — one straight demand curve, every elasticity on it.
 *
 * This closes the biggest hole in the course's elasticity material. The notes classify demand
 * as elastic or inelastic as though it were a property of a good, and never say that a single
 * straight line is elastic at the top, unit elastic in the middle, and inelastic at the
 * bottom. A student who thinks "steep means inelastic" gets the classification questions right
 * by luck and the graph questions wrong.
 *
 * Slide the price down one unchanging line and watch the classification change under you.
 * Total revenue is plotted alongside, so the total-revenue test stops being a rule to memorise
 * and becomes the shape of a hill: revenue climbs while demand is elastic, peaks exactly where
 * elasticity is 1, and falls once demand is inelastic.
 *
 * On the hats demand curve that peak lands at $9 and 4,500 hats, with revenue $40,500 — and
 * that is the same quantity where marginal revenue hits zero in Module 9. One curve, three
 * modules.
 */

import { createPlot } from '../plot/engine.js';
import { HATS, classifyElasticity } from '../plot/econ.js';
import { money } from '../lib/format.js';


export function mountElasticityExplorer(mount, options = {}) {
  const m = options.market ?? HATS;
  const state = { p: 14 };

  const maxTR = m.tr(m.qAtMrZero);

  const plot = createPlot(mount, {
    id: options.id ?? 'w-elasticity',
    title: 'Elasticity along one demand curve',
    size: [520, 340],
    pad: { l: 58, r: 40, t: 24, b: 48 },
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
    emphasize: { y: [m.pAtUnitElastic] },
    a11y: { role: 'application' },
    caption: 'One line, one slope, three classifications. Drag the price and watch the label change.',
  });

  plot.line({ id: 'D', kind: 'linear', a: m.aD, b: m.bD, sign: '-', role: 'demand', label: 'D', labelAt: 'end' });

  // Total revenue rescaled onto the price axis. It is a different unit, so it is drawn as a
  // faint dashed curve and every number for it lives in the readout rather than the graph.
  plot.line({
    id: 'TR', kind: 'fn', role: 'neutral', variant: 'dashed', label: 'TR', labelAt: 'end',
    f: (q) => (m.tr(q) / maxTR) * (m.aD * 0.92),
    samples: 120,
    domain: [0, m.aD / m.bD],
  });

  // The revenue peak, which is also where elasticity is exactly 1.
  plot.guide({ x: m.qAtMrZero });
  plot.axisMark({ axis: 'x', at: m.qAtMrZero, text: '|Ed| = 1' });

  const band = plot.region({ id: 'band', kind: 'polygon', points: [], role: 'demand' });
  const guide = plot.guide({ x: 0, y: state.p });
  const dot = plot.point({ x: 0, y: state.p, r: 4.5, tone: 'demand' });

  plot.handle({
    id: 'price', axis: 'y', value: state.p, min: 1, max: 17, step: 0.5,
    snap: [m.pAtUnitElastic, m.pStar], snapPx: 8, role: 'demand',
    readout: (v) => `$${v.toFixed(2)}`,
    nativeInput: { mount: '.wg-ctl', label: 'Price' },
    onInput(v) { state.p = v; render(); },
  });

  const verdict = document.createElement('p');
  verdict.className = 'wg-verdict';
  verdict.setAttribute('role', 'status');
  plot.root.insertBefore(verdict, plot.readout);

  function render() {
    const p = state.p;
    const q = m.qd(p);
    const ed = m.ed(p);
    const cls = classifyElasticity(ed);
    const tr = m.tr(q);

    guide.update({ x: q, y: p });
    dot.update({ x: q, y: p });

    // Shade the stretch of the curve the student is currently standing in.
    const elastic = p > m.pAtUnitElastic;
    const from = elastic ? m.qd(m.aD) : m.qAtMrZero;
    const to = elastic ? m.qAtMrZero : m.qd(0);
    band.update({
      points: [
        [from, m.pDemand(from)], [to, m.pDemand(to)], [to, m.pAtUnitElastic], [from, m.pAtUnitElastic],
      ],
    });

    plot.setReadout({
      'Price': `$${p.toFixed(2)}`,
      'Quantity': Math.round(q).toLocaleString(),
      'Elasticity': { text: Math.abs(ed).toFixed(2), tone: 'demand' },
      'Demand is': { text: cls, tone: 'demand' },
      'Total revenue': { text: money(tr), tone: tr > maxTR - 1 ? 'flag' : 'muted' },
    });

    verdict.textContent = advice(cls, p);
    plot.describe(
      `At $${p.toFixed(2)} the quantity demanded is ${Math.round(q).toLocaleString()}, `
      + `elasticity is ${Math.abs(ed).toFixed(2)}, demand is ${cls}, and total revenue is ${money(tr)}. `
      + `Revenue peaks at ${money(maxTR)} where elasticity equals one.`,
    );
    plot.announce(`${cls}. Total revenue ${money(tr)}.`);
  }

  function advice(cls, p) {
    if (cls === 'unit elastic') {
      return `This is the top of the revenue hill. A price change either way loses revenue — `
        + `the quantity response exactly cancels the price change. The slope here is the same as `
        + `everywhere else on the line; only the position changed.`;
    }
    if (cls === 'elastic') {
      return `Quantity responds more than price does, so cutting the price raises total revenue. `
        + `Keep sliding down and the classification flips at $${m.pAtUnitElastic.toFixed(2)} — `
        + `same line, same slope.`;
    }
    return `Quantity responds less than price does, so raising the price raises total revenue. `
      + `This is the same curve that was elastic higher up: elasticity is not the slope.`;
  }

  render();

  return {
    plot,
    get state() { return { ...state }; },
    setPrice(p) { state.p = p; render(); },
    values() {
      const q = m.qd(state.p);
      return { ed: m.ed(state.p), tr: m.tr(q), q, classification: classifyElasticity(m.ed(state.p)) };
    },
  };
}
