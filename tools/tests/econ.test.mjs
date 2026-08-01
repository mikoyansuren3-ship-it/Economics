import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  market, HATS, CHOCOLATE, cubicFirm, tableFirm, CLIFFORD, PIZZA_SHOP, BARBERSHOP,
  monopoly, areaOf, classifyElasticity, midpointElasticity,
} from '../../site/js/plot/econ.js';

const close = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} !== ${b}`);

/* ---------------------------------------------------------- hats market -- */
/* These are McGlasson's stated figures. If any of them drift, a widget is lying to the
   student about the course's own worked example. */

test('the hats market reproduces every figure the screencast states', () => {
  assert.equal(HATS.qStar, 4000);
  assert.equal(HATS.pStar, 10);
  assert.equal(HATS.cs(), 16000);
  assert.equal(HATS.ps(), 16000);
  assert.equal(HATS.ts(), 32000);
});

test('the $6 ceiling on hats reproduces the deadweight-loss worked example', () => {
  const c = HATS.withCeiling(6);
  assert.equal(c.binds, true);
  assert.equal(c.qd, 6000);
  assert.equal(c.qs, 2000);
  assert.equal(c.traded, 2000, 'the short side determines what trades');
  assert.equal(c.shortage, 4000, 'a shortage is a quantity, not the $5,000 the screencast says');
  assert.equal(c.cs, 20000);
  assert.equal(c.ps, 4000);
  assert.equal(c.dwl, 8000);
});

test('curve prices and surplus areas are distinct accessors', () => {
  // These were once both called `ps`, and the surplus definition silently won. A widget
  // asking for "the supply price at 2,000 hats" got $16,000 back and drew a triangle with
  // a vertex 200,000 pixels off-screen.
  assert.equal(HATS.pDemand(2000), 14, 'willingness to pay at 2,000 hats');
  assert.equal(HATS.pSupply(2000), 6, 'lowest acceptable price at 2,000 hats');
  assert.equal(HATS.ps(), 16000, 'producer surplus at equilibrium');
  assert.equal(typeof HATS.pSupply, 'function');
  assert.equal(HATS.pDemand(HATS.qStar), HATS.pStar);
  assert.equal(HATS.pSupply(HATS.qStar), HATS.pStar);
});

test('the deadweight-loss wedge is the area between the curves over the lost units', () => {
  const c = HATS.withCeiling(6);
  const verts = [
    [c.traded, HATS.pDemand(c.traded)],
    [HATS.qStar, HATS.pStar],
    [c.traded, HATS.pSupply(c.traded)],
  ];
  assert.deepEqual(verts, [[2000, 14], [4000, 10], [2000, 6]]);
  assert.equal(areaOf(verts), 8000, 'and it agrees with the subtraction method');
  assert.equal(areaOf(verts), c.dwl);
});

test('consumer surplus under the ceiling is a trapezoid, not a triangle', () => {
  // The seductive wrong answer is 1/2 * 2000 * 12 = $12,000. The region's top is cut off
  // flat because trade stops before demand reaches the price line.
  const c = HATS.withCeiling(6);
  assert.equal(c.cs, 20000);
  assert.notEqual(c.cs, 12000);
});

test('a ceiling above the market price does nothing', () => {
  const c = HATS.withCeiling(14);
  assert.equal(c.binds, false);
  assert.equal(c.traded, 4000);
  assert.equal(c.dwl, 0);
});

test('a binding floor creates a surplus and destroys the same kind of value', () => {
  const f = HATS.withFloor(14);
  assert.equal(f.binds, true);
  assert.equal(f.qd, 2000);
  assert.equal(f.qs, 6000);
  assert.equal(f.traded, 2000);
  assert.equal(f.surplus, 4000);
  assert.equal(f.dwl, 8000);
});

test('hats demand does triple duty for elasticity and monopoly', () => {
  close(HATS.ed(10), -1.25);
  assert.equal(classifyElasticity(HATS.ed(10)), 'elastic');

  // |Ed| = 1 exactly at the midpoint of the demand curve.
  assert.equal(HATS.pAtUnitElastic, 9);
  close(HATS.ed(9), -1);
  assert.equal(classifyElasticity(HATS.ed(9)), 'unit elastic');

  // Where MR hits zero is where TR peaks and where elasticity is unit — the half-way rule.
  assert.equal(HATS.qAtMrZero, 4500);
  close(HATS.mr(4500), 0);
  assert.equal(HATS.tr(4500), 40500);
  assert.ok(HATS.tr(4400) < 40500 && HATS.tr(4600) < 40500, 'TR peaks at the midpoint');
});

test('elasticity varies along one straight demand curve', () => {
  // Same line, same slope, three very different elasticities.
  assert.equal(classifyElasticity(HATS.ed(15)), 'elastic');
  assert.equal(classifyElasticity(HATS.ed(9)), 'unit elastic');
  assert.equal(classifyElasticity(HATS.ed(4)), 'inelastic');
});

test('the chocolate-bar market reproduces the Module 4 screencast', () => {
  // The 0.004 slope is not exactly representable, so these land within a rounding error
  // of the screencast's figures rather than on them. Display code rounds; graders use
  // tolerances. Asserting exactness here would be asserting a property of IEEE 754.
  const eps = 1e-9;
  close(CHOCOLATE.qStar, 300, eps);
  close(CHOCOLATE.pStar, 1.2, eps);
  close(CHOCOLATE.qd(1.6), 200, eps);
  close(CHOCOLATE.qs(1.6), 400, eps);
  close(CHOCOLATE.qd(0.8), 400, eps);
  close(CHOCOLATE.qs(0.8), 200, eps);
});

/* ------------------------------------------------------------------ tax -- */

test('a per-unit tax splits by relative slope and destroys surplus', () => {
  const t = HATS.withTax(4);
  assert.equal(t.traded, 3000);
  assert.equal(t.pBuyer, 12);
  assert.equal(t.pSeller, 8);
  assert.equal(t.revenue, 12000);
  // Equal slopes here, so buyers and sellers split the tax evenly.
  assert.equal(t.buyerShare, 0.5);
  assert.equal(t.dwl, 2000);
});

test('the less responsive side of the market bears more of a tax', () => {
  // Steep (inelastic) demand, flat supply.
  const m = market({ aD: 30, bD: 0.01, aS: 2, bS: 0.001 });
  const t = m.withTax(2);
  assert.ok(t.buyerShare > t.sellerShare);
  close(t.buyerShare + t.sellerShare, 1);
});

/* --------------------------------------------------------- shifts ------- */

test('shifting demand right raises both price and quantity', () => {
  const shifted = HATS.shift({ dD: 1000 });
  assert.ok(shifted.qStar > HATS.qStar);
  assert.ok(shifted.pStar > HATS.pStar);
});

test('when both curves shift right, quantity is definite and price is ambiguous', () => {
  const bigDemand = HATS.shift({ dD: 2000, dS: 500 });
  const bigSupply = HATS.shift({ dD: 500, dS: 2000 });
  assert.ok(bigDemand.qStar > HATS.qStar && bigSupply.qStar > HATS.qStar, 'quantity rises either way');
  assert.ok(bigDemand.pStar > HATS.pStar, 'demand-led: price up');
  assert.ok(bigSupply.pStar < HATS.pStar, 'supply-led: price down');
});

/* ----------------------------------------------------------- cost curves -- */

test('MC cuts AVC and ATC at their minimums, analytically', () => {
  const f = cubicFirm({ alpha: 0.04, beta: 0.9, gamma: 10, fc: 30 });

  close(f.mc(f.qAtMinAVC), f.minAVC, 1e-9);
  close(f.avc(f.qAtMinAVC), f.minAVC, 1e-9);
  close(f.mc(f.qAtMinATC), f.minATC, 1e-6);
  close(f.atc(f.qAtMinATC), f.minATC, 1e-9);

  // AVC's minimum is to the left of ATC's, because AFC is still falling.
  assert.ok(f.qAtMinAVC < f.qAtMinATC);
  // And MC bottoms out before either.
  assert.ok(f.qAtMinMC < f.qAtMinAVC);
});

test('the identity AFC + AVC = ATC holds at every quantity', () => {
  const f = cubicFirm({ alpha: 0.04, beta: 0.9, gamma: 10, fc: 30 });
  for (const q of [1, 3, 7, 12, 20]) close(f.afc(q) + f.avc(q), f.atc(q), 1e-9);
});

test('a cost model that would put MC below zero is rejected outright', () => {
  assert.throws(() => cubicFirm({ alpha: 0.01, beta: 2, gamma: 1, fc: 10 }), /beta\^2/);
});

test('firm supply is MC above minimum AVC, and zero below it', () => {
  const f = cubicFirm({ alpha: 0.04, beta: 0.9, gamma: 10, fc: 30 });
  assert.equal(f.supply(f.minAVC - 0.01), 0, 'below min AVC the firm shuts down');
  const q = f.supply(f.minAVC + 5);
  assert.ok(q > 0);
  close(f.mc(q), f.minAVC + 5, 1e-6);
});

test("shutting down still costs the fixed cost — that is why the rule uses AVC", () => {
  const f = cubicFirm({ alpha: 0.04, beta: 0.9, gamma: 10, fc: 30 });
  const shut = f.profitAt(f.minAVC - 1);
  assert.equal(shut.shutdown, true);
  assert.equal(shut.profit, -30, 'loss equals the whole fixed cost');
});

/* ------------------------------------------------------------ the tables -- */

test("Clifford's FC = $10 table reproduces every average he states", () => {
  const t = CLIFFORD.table();
  const at = (q) => t.find((r) => r.q === q);

  assert.deepEqual(t.map((r) => r.tc), [10, 20, 27, 35, 50, 70, 120]);
  assert.deepEqual(t.map((r) => r.mc), [null, 10, 7, 8, 15, 20, 50]);

  assert.equal(at(6).atc, 20);
  assert.equal(at(2).afc, 5);
  assert.equal(at(4).avc, 10);
  assert.equal(at(1).atc, 20);

  const five = at(5);
  assert.equal(five.avc, 12);
  assert.equal(five.afc, 2);
  assert.equal(five.atc, 14);
  assert.equal(five.afc + five.avc, five.atc);
});

test('there is no marginal cost at the first row', () => {
  assert.equal(CLIFFORD.mc(0), null);
  assert.equal(CLIFFORD.table()[0].mc, null);
});

test('the pizza shop is a separate firm and must not be mixed with Clifford', () => {
  assert.equal(PIZZA_SHOP.fc, 20);
  assert.equal(CLIFFORD.fc, 10);
  assert.deepEqual(PIZZA_SHOP.table().map((r) => r.tc), [20, 40, 54, 70, 100]);
  assert.deepEqual(PIZZA_SHOP.table().map((r) => r.mc), [null, 20, 14, 16, 30]);
});

test("the barbershop carries the reading's arithmetic error as data", () => {
  const [twoBarbers, fiveBarbers] = BARBERSHOP.rows;

  assert.equal(twoBarbers.tc, 320);
  assert.equal(twoBarbers.atc, 8);
  assert.equal(twoBarbers.correct, true, 'the reading gets this one right');

  assert.equal(fiveBarbers.vc, 400);
  assert.equal(fiveBarbers.atc, 7, '400/80 + 160/80 = 5 + 2');
  assert.equal(fiveBarbers.statedAtc, 8, 'what the reading prints');
  assert.equal(fiveBarbers.correct, false);

  // And it quietly encodes diminishing average returns.
  assert.equal(BARBERSHOP.ap(2, 40), 20);
  assert.equal(BARBERSHOP.ap(5, 80), 16);
});

/* -------------------------------------------------------------- monopoly -- */

test('a monopolist restricts output and charges above marginal cost', () => {
  const firm = cubicFirm({ alpha: 0.02, beta: 0.6, gamma: 8, fc: 40 });
  const m = monopoly({ aD: 40, bD: 0.5, firm });

  assert.ok(m.pStar > m.mcStar, 'price sits above marginal cost');
  close(m.mr(m.qStar), firm.mc(m.qStar), 1e-6);
  assert.ok(m.qStar < m.competitive.q, 'less output than the competitive benchmark');
  assert.ok(m.pStar > m.competitive.p, 'at a higher price');
});

test('price comes from demand, never from MC or ATC', () => {
  const firm = cubicFirm({ alpha: 0.02, beta: 0.6, gamma: 8, fc: 40 });
  const m = monopoly({ aD: 40, bD: 0.5, firm });
  close(m.pStar, m.demandPrice(m.qStar), 1e-9);
  assert.notEqual(Math.round(m.pStar), Math.round(m.mcStar));
});

/* --------------------------------------------------------------- helpers -- */

test('shoelace area matches the triangle formula', () => {
  assert.equal(areaOf([[0, 0], [4000, 0], [0, 8]]), 16000);
});

test('midpoint elasticity is the same in both directions', () => {
  const up = midpointElasticity(100, 80, 10, 12);
  const down = midpointElasticity(80, 100, 12, 10);
  close(up, down);
  assert.equal(classifyElasticity(up), 'elastic');
});
