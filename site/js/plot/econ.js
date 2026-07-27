/**
 * The economics models.
 *
 * No DOM here — this file is plain maths and is tested in Node. Widgets are the only place
 * this and the plot engine meet.
 *
 * The models are chosen so the course's own worked examples come out exactly, not
 * approximately. The hats market below reproduces every figure McGlasson states:
 * P* = $10, Q* = 4,000, CS = PS = $16,000, TS = $32,000, and under the $6 ceiling
 * QS = 2,000, QD = 6,000, shortage = 4,000, CS = $20,000, PS = $4,000, DWL = $8,000.
 */

/* ============================================================== markets == */

/**
 * A linear market.
 *
 *   Demand:  P = aD - bD*Q
 *   Supply:  P = aS + bS*Q
 *
 * Price-as-a-function-of-quantity, because that is how the course reads a graph — and
 * because it makes the "read the curve backwards" move (willingness to pay at a quantity)
 * the natural one rather than the clever one.
 */
export function market({ aD, bD, aS, bS }) {
  const qStar = (aD - aS) / (bD + bS);
  const pStar = aD - bD * qStar;

  // Named in full rather than as pd/ps: `ps` would collide with producer surplus below,
  // and a silent collision there hands a widget a dollar figure where it asked for a price.
  const pDemand = (q) => aD - bD * q;
  const pSupply = (q) => aS + bS * q;
  const qd = (p) => Math.max(0, (aD - p) / bD);
  const qs = (p) => Math.max(0, (p - aS) / bS);

  /** Area between the demand curve and a horizontal price, from 0 to q. */
  const csTo = (p, q) => (aD - p) * q - (bD * q * q) / 2;
  /** Area between a horizontal price and the supply curve, from 0 to q. */
  const psTo = (p, q) => (p - aS) * q - (bS * q * q) / 2;

  const model = {
    aD, bD, aS, bS, qStar, pStar,
    pDemand, pSupply, qd, qs,

    /** Total revenue and marginal revenue along the demand curve. */
    tr: (q) => pDemand(q) * q,
    mr: (q) => aD - 2 * bD * q,
    /** MR hits zero exactly where TR peaks and where |Ed| = 1 — the half-way rule. */
    qAtMrZero: aD / (2 * bD),

    /**
     * Point elasticity of demand at a price. Negative by convention; the course
     * classifies on the absolute value.
     */
    ed(p) {
      const q = qd(p);
      if (q === 0) return -Infinity;
      return -p / (bD * q);
    },
    es(p) {
      const q = qs(p);
      if (q === 0) return Infinity;
      return p / (bS * q);
    },
    /** Where demand is unit elastic: p = aD/2. */
    pAtUnitElastic: aD / 2,

    cs: () => csTo(pStar, qStar),
    ps: () => psTo(pStar, qStar),
    ts: () => csTo(pStar, qStar) + psTo(pStar, qStar),

    /**
     * A binding price ceiling. Trade is set by the short side of the market, which is the
     * step students most often skip — they compute surplus out to quantity *demanded*.
     */
    withCeiling(pc) {
      const binds = pc < pStar;
      const traded = binds ? qs(pc) : qStar;
      const shortage = binds ? qd(pc) - qs(pc) : 0;
      const cs = binds ? csTo(pc, traded) : csTo(pStar, qStar);
      const ps = binds ? psTo(pc, traded) : psTo(pStar, qStar);
      return {
        kind: 'ceiling', at: pc, binds, traded, shortage,
        qd: qd(pc), qs: qs(pc),
        cs, ps, ts: cs + ps,
        dwl: model.ts() - (cs + ps),
      };
    },

    withFloor(pf) {
      const binds = pf > pStar;
      const traded = binds ? qd(pf) : qStar;
      const surplus = binds ? qs(pf) - qd(pf) : 0;
      const cs = binds ? csTo(pf, traded) : csTo(pStar, qStar);
      const ps = binds ? psTo(pf, traded) : psTo(pStar, qStar);
      return {
        kind: 'floor', at: pf, binds, traded, surplus,
        qd: qd(pf), qs: qs(pf),
        cs, ps, ts: cs + ps,
        dwl: model.ts() - (cs + ps),
      };
    },

    /**
     * A per-unit tax on sellers: the supply curve shifts up by exactly t at every quantity,
     * which is the parallel shift the course insists on.
     */
    withTax(t) {
      const qT = (aD - aS - t) / (bD + bS);
      const traded = Math.max(0, qT);
      const pBuyer = pDemand(traded);
      const pSeller = pBuyer - t;
      const cs = csTo(pBuyer, traded);
      const ps = psTo(pSeller, traded);
      const revenue = t * traded;
      return {
        kind: 'tax', t, traded, pBuyer, pSeller, cs, ps, revenue,
        ts: cs + ps + revenue,
        dwl: model.ts() - (cs + ps + revenue),
        // Incidence follows relative slopes: the less responsive side pays more.
        buyerShare: bD / (bD + bS),
        sellerShare: bS / (bD + bS),
      };
    },

    /** Return a new market with either curve shifted horizontally by a quantity. */
    shift({ dD = 0, dS = 0 } = {}) {
      return market({
        aD: aD + bD * dD, bD,
        aS: aS - bS * dS, bS,
      });
    },
  };

  return model;
}

/** The canonical market of the course, used as the default seed everywhere. */
export const HATS = market({ aD: 18, bD: 0.002, aS: 2, bS: 0.002 });

/** McGlasson's chocolate-bar market, from the Module 4 screencasts. */
export const CHOCOLATE = market({ aD: 2.4, bD: 0.004, aS: 0, bS: 0.004 });

/* ================================================================ firms == */

/**
 * The smooth firm.
 *
 *   VC(q) = alpha*q^3 - beta*q^2 + gamma*q
 *
 * A cubic variable cost is the standard choice because it produces exactly the shapes the
 * course asks students to draw and justify: MC falls then rises, AVC and ATC are U-shaped,
 * and MC cuts each of them at its minimum. Those crossings are analytic here, not
 * eyeballed, which matters because "MC crosses AVC at its minimum" is a graded claim.
 *
 * Requires beta^2 < 3*alpha*gamma so MC stays positive everywhere.
 */
export function cubicFirm({ alpha, beta, gamma, fc }) {
  if (beta * beta >= 3 * alpha * gamma) {
    throw new Error('cubicFirm: beta^2 must be < 3*alpha*gamma or MC dips below zero');
  }

  const vc = (q) => alpha * q ** 3 - beta * q ** 2 + gamma * q;
  const tc = (q) => vc(q) + fc;
  const mc = (q) => 3 * alpha * q ** 2 - 2 * beta * q + gamma;
  const avc = (q) => alpha * q ** 2 - beta * q + gamma;
  const afc = (q) => fc / q;
  const atc = (q) => avc(q) + fc / q;

  const qAtMinAVC = beta / (2 * alpha);
  const minAVC = gamma - beta ** 2 / (4 * alpha);
  const qAtMinMC = beta / (3 * alpha);
  const minMC = gamma - beta ** 2 / (3 * alpha);

  // ATC'(q) = 2*alpha*q - beta - fc/q^2. Newton converges in a handful of steps from
  // qAtMinAVC, which is always to the left of the ATC minimum.
  let q = Math.max(qAtMinAVC, 0.5);
  for (let i = 0; i < 24; i++) {
    const f = 2 * alpha * q - beta - fc / q ** 2;
    const df = 2 * alpha + (2 * fc) / q ** 3;
    const step = f / df;
    q -= step;
    if (Math.abs(step) < 1e-10) break;
  }
  const qAtMinATC = q;
  const minATC = atc(qAtMinATC);

  return {
    isDiscrete: false,
    fc, vc, tc, mc, avc, afc, atc,
    qAtMinAVC, minAVC, qAtMinMC, minMC, qAtMinATC, minATC,

    /**
     * The firm's short-run supply: the upper branch of MC above minimum AVC. Below that
     * price the firm shuts down and supplies nothing — which is the shutdown rule stated
     * as a curve rather than as a sentence.
     */
    supply(p) {
      if (p < minAVC) return 0;
      // Upper root of 3aq^2 - 2bq + g = p
      const A = 3 * alpha;
      const B = -2 * beta;
      const C = gamma - p;
      const disc = B * B - 4 * A * C;
      if (disc < 0) return 0;
      return (-B + Math.sqrt(disc)) / (2 * A);
    },

    /** Profit at a price, assuming the firm produces its profit-maximising quantity. */
    profitAt(p) {
      const q = this.supply(p);
      if (q === 0) return { q: 0, profit: -fc, shutdown: true };
      return { q, profit: p * q - tc(q), shutdown: false };
    },
  };
}

/**
 * The discrete firm, built from a table.
 *
 * Marginal cost is reported on the row of the *new* quantity, which is Clifford's
 * convention and the one the course's tables use. There is deliberately no MC at q = 0.
 */
export function tableFirm({ fc, rows }) {
  const sorted = [...rows].sort((a, b) => a.q - b.q);
  const byQ = new Map(sorted.map((r) => [r.q, r]));

  const vc = (q) => byQ.get(q)?.vc ?? null;
  const tc = (q) => { const v = vc(q); return v == null ? null : v + fc; };

  const mc = (q) => {
    const i = sorted.findIndex((r) => r.q === q);
    if (i <= 0) return null;                       // no marginal cost at the first row
    const prev = sorted[i - 1];
    const cur = sorted[i];
    return (cur.vc - prev.vc) / (cur.q - prev.q);  // dTC = dVC, since FC is constant
  };

  const div = (n, q) => (n == null || q === 0 ? null : n / q);

  return {
    isDiscrete: true, mcAt: 'upper',
    fc, rows: sorted,
    quantities: sorted.map((r) => r.q),
    vc, tc, mc,
    afc: (q) => div(fc, q),
    avc: (q) => div(vc(q), q),
    atc: (q) => div(tc(q), q),

    /** Every column, for rendering or checking a completed table. */
    table() {
      return sorted.map((r) => ({
        q: r.q,
        fc,
        vc: r.vc,
        tc: r.vc + fc,
        mc: mc(r.q),
        afc: div(fc, r.q),
        avc: div(r.vc, r.q),
        atc: div(r.vc + fc, r.q),
      }));
    },
  };
}

/**
 * Clifford's table from the AC/DC Econ video, FC = $10.
 *
 * This is the course's actual practice problem — the notes point out that the "ABC LLC"
 * exercise is this exact table — so it is the canonical seed for every cost-table widget.
 */
export const CLIFFORD = tableFirm({
  fc: 10,
  rows: [
    { q: 0, vc: 0 }, { q: 1, vc: 10 }, { q: 2, vc: 17 }, { q: 3, vc: 25 },
    { q: 4, vc: 40 }, { q: 5, vc: 60 }, { q: 6, vc: 110 },
  ],
});

/**
 * The pizza shop from the Module 7 screencast, FC = $20.
 *
 * Kept deliberately separate from Clifford's firm. The notes' standing principle is never
 * to cross-contaminate worked examples, and Module 7 has four incompatible parameter sets
 * — this one and Clifford's are the pair most often confused.
 */
export const PIZZA_SHOP = tableFirm({
  fc: 20,
  rows: [
    { q: 0, vc: 0 }, { q: 1, vc: 20 }, { q: 2, vc: 34 }, { q: 3, vc: 50 }, { q: 4, vc: 80 },
  ],
});

/**
 * The barbershop from the course reading. FC = $160/day, labour at $80 per barber per day.
 *
 * Two barbers cut 40 haircuts, five cut 80 — so it also carries diminishing average
 * returns (20 per barber, then 16), which is the production story the course never
 * actually shows. The reading states ATC at 80 haircuts as $8; its own parameters give
 * $7 (AVC $5 + AFC $2). That error is preserved here as data rather than silently fixed.
 */
export const BARBERSHOP = {
  fc: 160,
  wage: 80,
  rows: [
    { barbers: 2, q: 40, vc: 160, tc: 320, atc: 8, statedAtc: 8, correct: true },
    { barbers: 5, q: 80, vc: 400, tc: 560, atc: 7, statedAtc: 8, correct: false },
  ],
  /** Average product of labour, which is what drives AVC = wage / AP. */
  ap: (barbers, q) => q / barbers,
};

/* =========================================================== monopoly === */

/**
 * A monopolist facing a linear demand curve with a cubic cost structure.
 *
 * The three-step method is expressed as three separate calls on purpose: quantity comes
 * from MR = MC, price comes from *demand* at that quantity, and only then does ATC give
 * cost per unit. Reading price off MC or ATC is the standard trap and the API shape makes
 * the correct order the easy one.
 */
export function monopoly({ aD, bD, firm }) {
  const demandPrice = (q) => aD - bD * q;
  const mr = (q) => aD - 2 * bD * q;

  // Solve MR(q) = MC(q). For a cubic firm this is a quadratic; bisect for generality.
  let lo = 1e-6;
  let hi = aD / (2 * bD);
  const gap = (q) => mr(q) - firm.mc(q);
  if (gap(lo) < 0) return degenerate();
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (gap(mid) > 0) lo = mid; else hi = mid;
  }
  const qStar = (lo + hi) / 2;

  function degenerate() {
    return { qStar: 0, pStar: aD, profit: -firm.fc, degenerate: true, demandPrice, mr };
  }

  const pStar = demandPrice(qStar);
  const atcStar = firm.atc(qStar);

  return {
    demandPrice, mr,
    qStar, pStar, atcStar,
    mcStar: firm.mc(qStar),
    profit: (pStar - atcStar) * qStar,
    /** The competitive benchmark: price equal to marginal cost. */
    competitive: (() => {
      let a = 1e-6;
      let b = aD / bD;
      const g = (q) => demandPrice(q) - firm.mc(q);
      if (g(a) < 0) return { q: 0, p: aD };
      for (let i = 0; i < 80; i++) {
        const mid = (a + b) / 2;
        if (g(mid) > 0) a = mid; else b = mid;
      }
      const q = (a + b) / 2;
      return { q, p: demandPrice(q) };
    })(),
  };
}

/* ============================================================== helpers == */

/** Shoelace area of a polygon in data space. */
export function areaOf(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

export function classifyElasticity(ed) {
  const a = Math.abs(ed);
  if (!Number.isFinite(a)) return 'perfectly elastic';
  if (a === 0) return 'perfectly inelastic';
  if (a > 1.0000001) return 'elastic';
  if (a < 0.9999999) return 'inelastic';
  return 'unit elastic';
}

/** Midpoint (arc) elasticity — the formula that makes the answer independent of direction. */
export function midpointElasticity(q1, q2, p1, p2) {
  const dq = (q2 - q1) / ((q1 + q2) / 2);
  const dp = (p2 - p1) / ((p1 + p2) / 2);
  return dp === 0 ? -Infinity : dq / dp;
}
