/**
 * Two-market tracer.
 *
 * The method the instructor grades: start in the market where the own price actually
 * changed and show it there as a **movement along** the curve; then trace the consequence
 * into the connected market, where it lands as a **shift**.
 *
 * Students lose marks by drawing a shift in both panels. Putting the two markets side by
 * side with one shared control makes that hard to do by accident — the left panel physically
 * cannot shift, because the only thing being changed there is the good's own price.
 *
 * Every scenario is one the course uses, and each names the relationship that carries the
 * effect across, because that relationship is what the four-step explanation has to say
 * out loud.
 */

import { h } from '../lib/dom.js';
import { emk } from '../lib/emk.js';
import { createPlot } from '../plot/engine.js';
import { market } from '../plot/econ.js';
import { price, qty } from '../lib/format.js';

/**
 * `link` is how a price rise in the source market moves the target curve:
 *   substitute  — source dearer, buyers switch in, target demand right
 *   complement  — source dearer, the pair is less attractive, target demand left
 *   input       — source dearer, target production costs rise, target supply left
 */
const MARKET_PAIRS = [
  {
    id: 'cars',
    source: { name: 'New cars', unit: 'cars' },
    target: { name: 'Used cars', unit: 'cars' },
    link: 'substitute',
    blurb: 'New car prices rise. Used cars are a substitute.',
  },
  {
    id: 'solar',
    source: { name: 'Grid electricity', unit: 'kWh' },
    target: { name: 'Home solar panels', unit: 'systems' },
    link: 'substitute',
    blurb: 'The utility raises electricity rates. Home solar is a substitute.',
  },
  {
    id: 'tuition',
    source: { name: 'College tuition', unit: 'enrolments' },
    target: { name: 'Textbooks', unit: 'books' },
    link: 'complement',
    blurb: 'Tuition changes. Textbooks are bought alongside it — a complement.',
  },
  {
    id: 'cooling',
    source: { name: 'Liquid-cooling systems', unit: 'units' },
    target: { name: 'AI cloud computing', unit: 'compute-hours' },
    link: 'input',
    blurb: 'Cooling systems are an input to running a data centre.',
  },
];

const LINK_TEXT = {
  substitute: {
    curve: 'demand',
    up: 'right', down: 'left',
    say: (s, t, dir) => `${s} got ${dir > 0 ? 'dearer' : 'cheaper'}, and ${t.toLowerCase()} are a `
      + `substitute, so buyers switch ${dir > 0 ? 'toward' : 'away from'} them. Demand shifts `
      + `${dir > 0 ? 'right' : 'left'}.`,
  },
  complement: {
    curve: 'demand',
    up: 'left', down: 'right',
    say: (s, t, dir) => `${s} got ${dir > 0 ? 'dearer' : 'cheaper'}, and ${t.toLowerCase()} are a `
      + `complement — the two are bought together — so demand for them shifts `
      + `${dir > 0 ? 'left' : 'right'}.`,
  },
  input: {
    curve: 'supply',
    up: 'left', down: 'right',
    say: (s, t, dir) => `${s} is an input, so a ${dir > 0 ? 'higher' : 'lower'} price ${dir > 0 ? 'raises' : 'lowers'} `
      + `the cost of producing ${t.toLowerCase()}. Profit at every price ${dir > 0 ? 'falls' : 'rises'}, `
      + `so supply shifts ${dir > 0 ? 'left' : 'right'}.`,
  },
};

const SOURCE = market({ aD: 18, bD: 0.002, aS: 2, bS: 0.002 });
const TARGET = market({ aD: 16, bD: 0.002, aS: 4, bS: 0.002 });
const SHIFT = 1600;

export function mountTwoMarket(host, options = {}) {
  const state = {
    scenario: MARKET_PAIRS.find((s) => s.id === (options.scenario ?? 'cars')),
    price: SOURCE.pStar,
  };

  const root = h('div.wg.wg-twomarket');
  const picker = h('div.wg-seg', { role: 'radiogroup', 'aria-label': 'Scenario' });
  const pair = h('div.wg-pair');
  const left = h('div.wg-panel');
  const right = h('div.wg-panel');
  pair.append(left, right);

  const steps = h('ol.wg-steps');
  root.append(picker, pair, steps);
  host.appendChild(root);

  for (const s of MARKET_PAIRS) {
    picker.appendChild(h('button.wg-seg-btn', {
      type: 'button', role: 'radio', 'aria-checked': String(state.scenario.id === s.id),
      onClick: () => {
        state.scenario = s;
        state.price = SOURCE.pStar;
        for (const sib of picker.children) sib.setAttribute('aria-checked', String(sib.textContent === s.target.name));
        rebuildLabels();
        handle.set(SOURCE.pStar);
        render();
      },
    }, s.target.name));
  }

  /* ------------------------------------------------------------- the plots -- */

  const sourcePlot = createPlot(left, {
    id: 'w-two-source',
    title: 'The market where the price changed',
    size: [420, 300],
    pad: { l: 52, r: 30, t: 34, b: 44 },
    x: { min: 0, max: 9000, label: 'Quantity', ticks: [0, 3000, 6000, 9000], ticksCompact: [0, 9000], fmt: (v) => (v ? `${v / 1000}k` : '0') },
    y: { min: 0, max: 20, label: 'Price', ticks: [0, 5, 10, 15, 20], ticksCompact: [0, 20], fmt: (v) => `$${v}` },
    a11y: { role: 'application' },
  });

  const targetPlot = createPlot(right, {
    id: 'w-two-target',
    title: 'The market it feeds into',
    size: [420, 300],
    pad: { l: 52, r: 30, t: 34, b: 44 },
    x: { min: 0, max: 9000, label: 'Quantity', ticks: [0, 3000, 6000, 9000], ticksCompact: [0, 9000], fmt: (v) => (v ? `${v / 1000}k` : '0') },
    y: { min: 0, max: 20, label: 'Price', ticks: [0, 5, 10, 15, 20], ticksCompact: [0, 20], fmt: (v) => `$${v}` },
    a11y: { role: 'application' },
  });

  sourcePlot.line({ id: 'Ds', kind: 'linear', a: SOURCE.aD, b: SOURCE.bD, sign: '-', role: 'demand', label: 'D', labelAt: 'end' });
  sourcePlot.line({ id: 'Ss', kind: 'linear', a: SOURCE.aS, b: SOURCE.bS, sign: '+', role: 'supply', label: 'S', labelAt: 'end' });
  const sGuide = sourcePlot.guide({ x: SOURCE.qStar, y: SOURCE.pStar });
  const sDot = sourcePlot.point({ x: SOURCE.qStar, y: SOURCE.pStar, r: 4.5, label: 'A' });

  const tGhostD = targetPlot.line({ id: 'Dt1', kind: 'linear', a: TARGET.aD, b: TARGET.bD, sign: '-', role: 'demand', variant: 'ghost', label: 'D₁', labelAt: 'end' });
  const tGhostS = targetPlot.line({ id: 'St1', kind: 'linear', a: TARGET.aS, b: TARGET.bS, sign: '+', role: 'supply', variant: 'ghost', label: 'S₁', labelAt: 'end' });
  const tDemand = targetPlot.line({ id: 'Dt2', kind: 'linear', a: TARGET.aD, b: TARGET.bD, sign: '-', role: 'demand', label: 'D₁', labelAt: 'end' });
  const tSupply = targetPlot.line({ id: 'St2', kind: 'linear', a: TARGET.aS, b: TARGET.bS, sign: '+', role: 'supply', label: 'S₁', labelAt: 'end' });
  const tGuide = targetPlot.guide({ x: TARGET.qStar, y: TARGET.pStar });
  const tDot = targetPlot.point({ x: TARGET.qStar, y: TARGET.pStar, r: 4.5, tone: 'flag', label: 'E' });

  const handle = sourcePlot.handle({
    id: 'srcprice', axis: 'y', value: SOURCE.pStar, min: 4, max: 16, step: 0.5,
    snap: [SOURCE.pStar], snapPx: 8, role: 'neutral',
    readout: (v) => `$${v.toFixed(2)}`,
    nativeInput: { mount: '.wg-ctl', label: 'Price in the first market' },
    onInput(v) { state.price = v; render(); },
  });
  sourcePlot.svg.querySelector('[data-handle="srcprice"]').style.display = 'none';

  function rebuildLabels() {
    left.querySelector('.wg-panel-name')?.remove();
    right.querySelector('.wg-panel-name')?.remove();
    left.prepend(h('p.wg-panel-name', state.scenario.source.name));
    right.prepend(h('p.wg-panel-name', state.scenario.target.name));
  }

  /* --------------------------------------------------------------- render -- */

  function render() {
    const { scenario } = state;
    const p = state.price;
    const link = LINK_TEXT[scenario.link];
    const delta = p - SOURCE.pStar;
    const dir = Math.abs(delta) < 0.01 ? 0 : Math.sign(delta);

    // Left panel: a movement along the existing curves. Nothing here ever shifts.
    const qd = SOURCE.qd(p);
    sGuide.update({ x: qd, y: p });
    sDot.update({ x: qd, y: p });

    // Right panel: whichever curve the relationship acts on, shifted.
    const magnitude = dir === 0 ? 0 : (Math.abs(delta) / 6) * SHIFT;
    const shiftsRight = dir === 0 ? 0 : (link[dir > 0 ? 'up' : 'down'] === 'right' ? 1 : -1);
    const amount = magnitude * shiftsRight;

    const moved = link.curve === 'demand'
      ? TARGET.shift({ dD: amount })
      : TARGET.shift({ dS: amount });

    const shifted = dir !== 0;
    tGhostD.el.style.display = shifted && link.curve === 'demand' ? '' : 'none';
    tGhostS.el.style.display = shifted && link.curve === 'supply' ? '' : 'none';
    tDemand.update({ a: moved.aD, label: shifted && link.curve === 'demand' ? 'D₂' : 'D₁' });
    tSupply.update({ a: moved.aS, label: shifted && link.curve === 'supply' ? 'S₂' : 'S₁' });
    tGuide.update({ x: moved.qStar, y: moved.pStar });
    tDot.update({ x: moved.qStar, y: moved.pStar });

    sourcePlot.setReadout({
      'Price': price(p),
      'Quantity demanded': { text: qty(qd), tone: 'demand' },
      'The curves': { text: 'have not moved', tone: 'muted' },
    });

    targetPlot.setReadout({
      'Price': { text: price(moved.pStar), tone: shifted ? 'flag' : 'muted' },
      'Quantity': { text: qty(moved.qStar), tone: shifted ? 'flag' : 'muted' },
      'The curve': {
        text: shifted ? `${link.curve === 'demand' ? 'D' : 'S'}₁ → ${link.curve === 'demand' ? 'D' : 'S'}₂` : 'has not moved',
        tone: shifted ? 'flag' : 'muted',
      },
    });

    drawSteps(dir, link);

    sourcePlot.describe(`${scenario.source.name}. Its own price is ${price(p)} and quantity demanded is ${qty(qd)}. This is a movement along the curves; neither curve has shifted.`);
    targetPlot.describe(`${scenario.target.name}. ${shifted ? `The ${link.curve} curve has shifted, and equilibrium is now ${price(moved.pStar)} and ${qty(moved.qStar)}.` : 'Nothing has changed yet.'}`);
  }

  /**
   * The written explanation the instructor requires alongside the graph. A graph on its own
   * is marked as incomplete, so the widget always shows the chain it would need.
   */
  function drawSteps(dir, link) {
    const { scenario } = state;
    steps.replaceChildren();

    if (dir === 0) {
      steps.appendChild(h('li.wg-step-idle',
        'Move the price in the first market. Watch which panel gets a movement and which gets a shift.'));
      return;
    }

    const rows = [
      `The price of ${scenario.source.name.toLowerCase()} ${dir > 0 ? 'rises' : 'falls'}. `
        + `That is its **own** price, so in this market it is a **movement along** the curve — `
        + `quantity demanded ${dir > 0 ? 'falls' : 'rises'}, demand itself does not change.`,
      link.say(scenario.source.name, scenario.target.name, dir),
      `So in the second market the **whole ${link.curve} curve shifts** — that is a change in `
        + `${link.curve}, and it gets a new curve name (${link.curve === 'demand' ? 'D₂' : 'S₂'}) rather than an arrow.`,
      `Read the new equilibrium off the second panel and state it in a sentence.`,
    ];

    // Rendered through the article markup so emphasis reads the same here as in the lesson.
    for (const row of rows) steps.appendChild(h('li', ...emk(row)));
  }

  rebuildLabels();
  render();

  return {
    sourcePlot,
    targetPlot,
    get state() { return { scenario: state.scenario.id, price: state.price }; },
    setPrice(p) { handle.set(p); },
    setScenario(id) {
      state.scenario = MARKET_PAIRS.find((s) => s.id === id) ?? state.scenario;
      rebuildLabels();
      render();
    },
    values() {
      const link = LINK_TEXT[state.scenario.link];
      const delta = state.price - SOURCE.pStar;
      const dir = Math.abs(delta) < 0.01 ? 0 : Math.sign(delta);
      const shiftsRight = dir === 0 ? 0 : (link[dir > 0 ? 'up' : 'down'] === 'right' ? 1 : -1);
      const amount = ((Math.abs(delta) / 6) * SHIFT) * shiftsRight;
      const moved = link.curve === 'demand' ? TARGET.shift({ dD: amount }) : TARGET.shift({ dS: amount });
      return {
        sourceQd: SOURCE.qd(state.price),
        curveThatShifts: link.curve,
        shiftsRight: shiftsRight > 0,
        targetP: moved.pStar,
        targetQ: moved.qStar,
      };
    },
  };
}
