/**
 * Surplus lab — consumer surplus, producer surplus, price controls, deadweight loss.
 *
 * Built on the hats market, so at the default settings every figure on screen is the one
 * McGlasson states: P* = $10, Q* = 4,000, CS = PS = $16,000, TS = $32,000. Drag the
 * ceiling to $6 and it reproduces the deadweight-loss screencast exactly — CS $20,000,
 * PS $4,000, DWL $8,000.
 *
 * The teaching move is the trapezoid. Under a binding ceiling, consumer surplus stops
 * being a triangle: trade halts at 2,000 hats, before demand reaches the price line, so
 * the top of the region is cut off flat. Students who reach for 1/2 x base x height get
 * $12,000 and are confidently wrong. Because the shaded area reports its own value from
 * its own vertices, the widget cannot make that mistake while the student still can —
 * which is the whole point of building the exercise on top of it.
 */

import { createPlot } from '../plot/engine.js';
import { HATS } from '../plot/econ.js';

const money = (n) => `$${Math.round(n).toLocaleString()}`;
const qty = (n) => Math.round(n).toLocaleString();

export function mountSurplusLab(mount, options = {}) {
  const m = options.market ?? HATS;
  const state = {
    mode: options.mode ?? 'none',    // none | ceiling | floor
    control: options.control ?? 6,
  };

  const plot = createPlot(mount, {
    id: options.id ?? 'w-surplus-lab',
    title: 'The market for hats',
    size: [520, 340],
    pad: { l: 58, r: 34, t: 24, b: 48 },
    x: {
      min: 0, max: 9000,
      label: 'Quantity of hats',
      ticks: [0, 2000, 4000, 6000, 8000],
      ticksCompact: [0, 4000, 8000],
      fmt: (v) => (v ? `${v / 1000}k` : '0'),
    },
    y: {
      min: 0, max: 20,
      label: 'Price per hat',
      ticks: [0, 4, 8, 12, 16, 20],
      ticksCompact: [0, 10, 20],
      fmt: (v) => `$${v}`,
    },
    emphasize: { y: [10], x: [4000] },
    a11y: { role: 'application' },
    caption: options.caption
      ?? 'Drag the price line, or use the slider. Every figure below is measured off the shaded areas.',
  });

  plot.line({
    id: 'D', kind: 'linear', a: m.aD, b: m.bD, sign: '-',
    role: 'demand', label: 'D', labelAt: 'end',
  });
  plot.line({
    id: 'S', kind: 'linear', a: m.aS, b: m.bS, sign: '+',
    role: 'supply', label: 'S', labelAt: 'end',
  });

  const csRegion = plot.region({
    id: 'cs', kind: 'between', upper: 'D', lower: m.pStar,
    from: 0, to: m.qStar, role: 'demand', label: { text: 'CS' },
  });
  const psRegion = plot.region({
    id: 'ps', kind: 'between', upper: m.pStar, lower: 'S',
    from: 0, to: m.qStar, role: 'supply', label: { text: 'PS' },
  });
  const dwlRegion = plot.region({
    id: 'dwl', kind: 'polygon', points: [], role: 'loss', label: { text: 'DWL' },
  });

  // The equilibrium marker stays put. When a control binds, a second marker shows where
  // the market actually lands — seeing both at once is what makes "the short side decides"
  // legible rather than a slogan.
  plot.point({ x: m.qStar, y: m.pStar, label: 'E' });
  const tradeGuide = plot.guide({ x: m.qStar, y: m.pStar });
  const tradePoint = plot.point({ x: m.qStar, y: m.pStar, r: 3.4, tone: 'flag' });
  tradePoint.el.style.display = 'none';

  const priceHandle = plot.handle({
    id: 'control', axis: 'y',
    value: state.control, min: 2, max: 18, step: 0.5,
    snap: [6, 10, 14], snapPx: 8,
    role: 'flag',
    readout: (v) => `$${v.toFixed(2)}`,
    nativeInput: { mount: '.wg-ctl', label: 'Control price' },
    onInput(v) { state.control = v; render(); },
  });

  // Mode switch. A segmented control rather than a dropdown: three options, all worth
  // seeing at once, and it keeps the comparison between them one tap away.
  const modes = document.createElement('div');
  modes.className = 'wg-seg';
  modes.setAttribute('role', 'radiogroup');
  modes.setAttribute('aria-label', 'Price control');
  for (const [value, label] of [['none', 'No control'], ['ceiling', 'Price ceiling'], ['floor', 'Price floor']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wg-seg-btn';
    button.textContent = label;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(state.mode === value));
    button.addEventListener('click', () => {
      state.mode = value;
      for (const sib of modes.children) sib.setAttribute('aria-checked', String(sib === button));
      render();
    });
    modes.appendChild(button);
  }
  plot.controls.prepend(modes);

  function render() {
    const active = state.mode !== 'none';
    const result = state.mode === 'ceiling' ? m.withCeiling(state.control)
      : state.mode === 'floor' ? m.withFloor(state.control)
        : null;

    priceHandle.spec.role = state.mode === 'none' ? 'neutral' : 'flag';
    plot.svg.querySelector('[data-handle="control"]').style.display = active ? '' : 'none';

    if (!active || !result.binds) {
      csRegion.update({ upper: 'D', lower: m.pStar, from: 0, to: m.qStar });
      psRegion.update({ upper: m.pStar, lower: 'S', from: 0, to: m.qStar });
      dwlRegion.update({ points: [] });
      tradeGuide.update({ x: m.qStar, y: m.pStar });
      tradePoint.el.style.display = 'none';

      plot.setReadout({
        'Price': money(m.pStar),
        'Quantity': qty(m.qStar),
        'Consumer surplus': { text: money(csRegion.value), tone: 'demand' },
        'Producer surplus': { text: money(psRegion.value), tone: 'supply' },
        'Total surplus': money(csRegion.value + psRegion.value),
        'Deadweight loss': { text: '$0', tone: 'muted' },
      });

      const why = active
        ? `A ${state.mode} at ${money(state.control)} does not bind — it is on the wrong side of the ${money(m.pStar)} market price, so nothing changes.`
        : 'At the free-market equilibrium, total surplus is as large as it can be.';
      plot.describe(`Equilibrium at ${money(m.pStar)} and ${qty(m.qStar)} hats. Consumer surplus ${money(csRegion.value)}, producer surplus ${money(psRegion.value)}. ${why}`);
      plot.announce(why);
      return;
    }

    const p = state.control;
    const traded = result.traded;

    // Under a binding control the surplus regions are trapezoids, not triangles: they are
    // cut off vertically at the quantity that actually trades.
    csRegion.update({ upper: 'D', lower: p, from: 0, to: traded });
    psRegion.update({ upper: p, lower: 'S', from: 0, to: traded });

    // The loss is the wedge between demand and supply over the units that no longer trade.
    dwlRegion.update({
      points: [
        [traded, m.pDemand(traded)],
        [m.qStar, m.pStar],
        [traded, m.pSupply(traded)],
      ],
    });

    tradeGuide.update({ x: traded, y: p });
    tradePoint.update({ x: traded, y: p });
    tradePoint.el.style.display = '';

    const gapLabel = state.mode === 'ceiling' ? 'Shortage' : 'Surplus';
    const gapValue = state.mode === 'ceiling' ? result.shortage : result.surplus;

    plot.setReadout({
      'Price': money(p),
      'Quantity traded': qty(traded),
      [gapLabel]: { text: `${qty(gapValue)} hats`, tone: 'flag' },
      'Consumer surplus': { text: money(csRegion.value), tone: 'demand' },
      'Producer surplus': { text: money(psRegion.value), tone: 'supply' },
      'Deadweight loss': { text: money(dwlRegion.value), tone: 'flag' },
    });

    const csDirection = csRegion.value > m.cs() ? 'rose' : 'fell';
    plot.describe(
      `A ${state.mode} at ${money(p)}. Quantity demanded ${qty(result.qd)}, quantity supplied ${qty(result.qs)}, `
      + `so ${qty(traded)} hats actually trade — the short side of the market decides. `
      + `Consumer surplus ${money(csRegion.value)}, producer surplus ${money(psRegion.value)}, `
      + `deadweight loss ${money(dwlRegion.value)}.`,
    );
    plot.announce(
      `${gapLabel} of ${qty(gapValue)} hats. Consumer surplus ${csDirection} to ${money(csRegion.value)}, `
      + `but total surplus fell by ${money(dwlRegion.value)}.`,
    );
  }

  render();

  return {
    plot,
    get state() { return { ...state }; },
    setMode(mode) { state.mode = mode; render(); },
    setControl(v) { priceHandle.set(v); },
    /** Live values, for an exercise built on top of this widget. */
    values() {
      return { cs: csRegion.value, ps: psRegion.value, dwl: dwlRegion.value };
    },
  };
}
