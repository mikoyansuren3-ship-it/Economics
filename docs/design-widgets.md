# Design: The Interactive Diagram System

**Scope.** A shared SVG plot engine plus 18 manipulable diagrams, replacing the legacy site's
hand-authored static SVG. Vanilla JS, inline SVG, no chart library, no framework, no build step
required. Touch-first, keyboard-complete, `prefers-reduced-motion`-aware, and visually identical in
language to `/Users/Suro/Economics/site/legacy-reference.html`.

**Companion docs.** `docs/recon-content-inventory.md` (concept ledger, skill IDs),
`docs/recon-pedagogy-gaps.md` (new skill IDs `m0.*`, `m5.along`, `m8.supply`, `m9.dwl`, `m11.pigou`, …).
Skill IDs used below come from those two documents and are not re-invented here.

---

## 0. The single most important finding

Before designing anything, I fitted linear models to the course's own worked numbers. **The course's
numbers are internally consistent and reproducible from two-parameter linear curves.** That means the
widgets can be *numerically course-authentic* rather than approximations of it — a student who drags a
slider back to the default sees McGlasson's exact figures, not something close to them.

| Course artifact | Model | Reproduces |
|---|---|---|
| **Hats market** (McGlasson, M6) | `D: P = 18 − 0.002Q` · `S: P = 2 + 0.002Q` | P\*=$10, Q\*=4,000, CS=$16,000, PS=$16,000, TS=$32,000; at the $6 ceiling QS=2,000, QD=6,000, shortage=4,000, CS=$20,000, PS=$4,000, DWL=$8,000 — **every figure exact** |
| **Chocolate market** (McGlasson, M4) | `D: P = 2.40 − 0.004Q` · `S: P = 0.004Q` | P\*=$1.20, Q\*=300; at $1.60 QD=200/QS=400; at $0.80 QD=400/QS=200 — **exact** |
| **Clifford cost table** (M7, FC=$10) | discrete table, verbatim | ATC(6)=$20, AFC(2)=$5, AVC(4)=$10, ATC(1)=$20; at q=5 AVC=$12, AFC=$2, ATC=$14 — **all of Clifford's stated averages verify** |
| **Barbershop** (M7 reading) | FC=$160; TC(40)=$320, VC(80)=$400 | ATC(40)=$8 ✅ (reading correct) · ATC(80)=**$7** (reading says $8 — the error, `m7.err.1`, reproduced live) |

The hats market additionally does triple duty for elasticity and monopoly, because on `D: P = 18 − 0.002Q`:
`Ed = −1.25` at equilibrium, `|Ed| = 1` exactly at Q=4,500/P=$9, TR peaks there at $40,500, and
`MR = 18 − 0.004Q` hits zero at Q=4,500 — the half-way rule (`m9.mrdraw`) drawn on a curve the student
already knows.

**Design consequence:** there is one canonical market geometry and one canonical firm, reused across
modules. This is the site's own thesis ("two diagrams carry the whole course") made literal. The student
learns one coordinate system in Module 2 and is still reading it in Module 11.

---

## 1. The plot engine

### 1.1 Files

```
/Users/Suro/Economics/site/js/plot.js            ~900 lines · the engine, no economics
/Users/Suro/Economics/site/js/econ.js            ~350 lines · models + closed forms, no DOM
/Users/Suro/Economics/site/js/widgets/index.js   registry + lazy mount
/Users/Suro/Economics/site/js/widgets/w01-demand-explorer.js   (one file per widget)
   … w02 … w18
/Users/Suro/Economics/site/css/widgets.css       extends the legacy <style> block
/Users/Suro/Economics/tools/bundle.sh            cat's everything into a single index.html (optional)
```

`plot.js` knows nothing about economics. `econ.js` knows nothing about the DOM. Widgets are the only
place the two meet. This split is what keeps the numeric readouts testable in plain node without a
browser.

### 1.2 Creating a plot

```js
const plot = Plot.create(mountEl, {
  id:      'w08-main',                 // required, unique; namespaces all aria ids
  title:   'The hats market',          // becomes <title> in the SVG
  size:    [480, 320],                 // viewBox units == CSS px at full width
  pad:     { l:56, r:30, t:22, b:46 }, // inside the viewBox
  x: {
    min: 0, max: 9000,
    label: 'Quantity of hats',
    ticks: [0,2000,4000,6000,8000],
    ticksCompact: [0,4000,8000],       // used below 520 CSS px
    fmt:  v => v.toLocaleString(),
    minor: 2,                          // minor gridlines between majors
    unit: 'hats'                       // for screen-reader value text
  },
  y: {
    min: 0, max: 20,
    label: 'Price per hat',
    ticks: [0,4,8,12,16,20],
    ticksCompact: [0,10,20],
    fmt:  v => '$' + v,
    minor: 1,
    unit: 'dollars'
  },
  grid:    true,
  emphasize: { y:[10], x:[4000] },     // heavier gridline at P*, Q*
  layout:  'single',                   // 'single' | 'pair' | 'stack'
  a11y: {
    role: 'img',                       // 'img' for read-only, 'application' when SVG is interactive
    summary: state => `…`              // regenerated on every state change
  }
});
```

`Plot.create` returns a `plot` object and appends this DOM:

```html
<div class="wg" id="w08">
  <figure class="wg-plot">
    <svg viewBox="0 0 480 320" role="img"
         aria-labelledby="w08-main-t" aria-describedby="w08-main-d">
      <title id="w08-main-t">The hats market</title>
      <desc  id="w08-main-d">…regenerated summary…</desc>
      <defs><clipPath id="w08-main-clip"><rect …/></clipPath>
            <pattern id="w08-main-hatch" …/></defs>
      <g data-layer="grid"/>   <g data-layer="region"/>  <g data-layer="curve"/>
      <g data-layer="guide"/>  <g data-layer="marker"/>  <g data-layer="label"/>
      <g data-layer="handle"/> <g data-layer="hit"/>
    </svg>
    <figcaption>…</figcaption>
  </figure>
  <div class="wg-ctl"  role="group" aria-label="Controls"></div>
  <dl  class="wg-read" aria-label="Readings"></dl>
  <div class="wg-live" aria-live="polite" aria-atomic="true"></div>
  <details class="wg-alt"><summary>Describe this graph in words</summary>…</details>
</div>
```

Layer z-order is fixed: `grid(0) region(10) curve(20) guide(30) marker(40) label(50) handle(60) hit(70)`.
`plot.layer('curve')` returns the `<g>`.

### 1.3 Coordinate transform

```js
function makeScale(dMin, dMax, pMin, pMax){
  const m = (pMax - pMin) / (dMax - dMin);
  const f = v => pMin + (v - dMin) * m;
  f.inv = p => dMin + (p - pMin) / m;
  f.m   = m;                      // px per data unit (negative for y)
  f.dom = [dMin, dMax];
  return f;
}
plot.sx = makeScale(x.min, x.max, pad.l,          W - pad.r);
plot.sy = makeScale(y.min, y.max, H - pad.b,      pad.t);      // reversed → sy.m < 0
```

Pointer → data, correct under any CSS scaling, zoom, or transform:

```js
plot.pointer = evt => {
  const m = plot.svg.getScreenCTM(); if (!m) return null;
  const p = new DOMPoint(evt.clientX, evt.clientY).matrixTransform(m.inverse());
  return { x: plot.sx.inv(p.x), y: plot.sy.inv(p.y), px: p.x, py: p.y };
};
plot.px = n => n / plot.cssScale;   // convert CSS px → viewBox units (for 44px touch targets)
```

`plot.cssScale` is maintained by a `ResizeObserver` on the mount: `svgClientWidth / viewBoxWidth`.
It is what makes a 28 px handle stay 28 px on a 360 px phone.

### 1.4 Curves

Every curve is declared by its **economics**, never by a path string. Three kinds.

**(a) Linear** — the market curves. Written price-as-function-of-quantity, because that is how the
course reads a graph.

```js
plot.line({
  id:'D1', kind:'linear',
  a: 18, b: 0.002,          //  P = a − b·Q   (supply: b negative? no — use sign:'+')
  sign: '-',                //  '-' → P = a − bQ (demand) · '+' → P = a + bQ (supply)
  role: 'demand',           //  demand|supply|social|cost|revenue|neutral
  variant: 'solid',         //  solid | dashed | ghost   (ghost = pre-shift position)
  label: 'D₁', labelAt: 'end',
  domain: null              //  null → auto: the sub-interval visible inside the plot box
});
```

Auto-domain is solved analytically (intersect the line with the four box edges, keep the interior
segment), **not** with a `clipPath`, so the end label lands on the real visible endpoint. Regions still
use the clipPath.

**(b) U-shaped cost curves** — declared from a cost model, not sampled blindly.

```js
plot.line({ id:'MC',  kind:'cost', model: FIRM.pc, of:'mc',  role:'cost', tone:'mc'  });
plot.line({ id:'ATC', kind:'cost', model: FIRM.pc, of:'atc', role:'cost', tone:'atc' });
plot.line({ id:'AVC', kind:'cost', model: FIRM.pc, of:'avc', role:'cost', tone:'avc',
            variant:'dashed' });
```

The cost model is a closed-form object from `econ.js` (§1.9), so `of:'mc'` is a real function, sampled
at 96 points across the model's domain (uniform is sufficient — these are smooth cubics/quadratics).
`ATC` and `AFC` are clipped at the left where they run off the top of the box; the engine finds that
crossing by bisection (12 iterations, ~0.02% error, invisible).

**(c) Free function / polyline**

```js
plot.line({ id:'TR', kind:'fn', f: q => (18 - 0.002*q) * q, samples: 120, role:'revenue' });
plot.line({ id:'stair', kind:'points', pts:[[0,10],[1,10],[1,7],[2,7]], role:'neutral' });
```

`kind:'points'` with `step:true` renders a staircase — used for the discrete MC of a cost **table**,
which is the correct rendering and quietly teaches that table MC is an interval quantity.

Every `plot.line()` returns `{ el, update(patch), remove(), at(q), invert(p) }`. `update()` mutates the
existing `<path>`'s `d` attribute — no node churn, so dragging never allocates.

### 1.5 Shaded regions

```js
plot.region({
  id:'cs',
  kind:'between',           // 'between' | 'polygon' | 'rect' | 'triangle'
  upper:'D1',               // curve id, number (horizontal), or fn
  lower: 10,
  from: 0, to: 4000,
  role:'demand',            // fill: role colour at 15%
  hatch:false,              // true → 45° hatch (used only when two regions overlap)
  label:{ text:'CS', at:'centroid' },
  a11y:'Consumer surplus'
});
```

Vertices are exact when both bounds are linear (4 points); sampled at 48 points otherwise. The engine
then computes the **area in data space by the shoelace formula**:

```js
Plot.areaOf = pts => Math.abs(pts.reduce((s,[x1,y1],i)=>{
  const [x2,y2] = pts[(i+1)%pts.length];  return s + (x1*y2 - x2*y1);
},0)) / 2;
```

`region.value` is that number, live. **Every dollar figure a widget prints is `region.value` — never a
separately-coded formula.** The picture and the number cannot drift apart, and the trapezoid-vs-triangle
error the pedagogy audit flags (§1.9 of that doc: CS under the ceiling is $20,000, not the ½bh answer of
$12,000) becomes structurally impossible for the widget to make — while remaining perfectly possible for
the *student*, which is the point of the exercise built on it.

### 1.6 Draggable handles

```js
plot.handle({
  id:'price',
  axis:'y',                        // 'x' | 'y' | 'xy' | 'along:D1'
  value: 6, min: 2, max: 18, step: 0.25, bigStep: 2,
  snap: [6, 10, 14], snapPx: 7,    // magnetic, in CSS px
  shape:'bar',                     // 'bar' | 'dot' | 'curve' | 'vline'
  role:'flag',
  readout: v => '$' + v.toFixed(2),
  nativeInput: {                   // the canonical control (see §3)
    mount:'.wg-ctl', label:'Price ceiling', unit:'dollars per hat'
  },
  onInput(v){ … }, onCommit(v){ … }
});
```

Rendering of `shape:'bar'`: a full-width line in the handle's role colour plus a **grab pill** at the
right margin, 30×18 viewBox units scaled to stay ≥ 30×18 CSS px, with an invisible `<rect>` hit area
padded to **44×44 CSS px** (`plot.px(44)`). The pill carries three 1px grip lines in the site's mono
grey — visually consistent with the thin-rule language.

Pointer handling:

```js
el.style.touchAction = 'none';                 // ONLY on the handle — page still scrolls elsewhere
el.addEventListener('pointerdown', e => {
  el.setPointerCapture(e.pointerId);
  plot.svg.classList.add('is-dragging');       // suppresses hover styles, disables text selection
  drag.grab = plot.pointer(e);
});
```

Pointer capture means the drag survives leaving the SVG — essential on phones where the finger
overshoots. `touch-action:none` scoped to the handle (not the SVG) is the difference between a widget
that traps the page scroll and one that doesn't; get this wrong and the page becomes unusable on iOS.

### 1.7 Hit-testing and pickable regions

```js
plot.hit({
  id:'r-dwl', from:'region:dwl',      // reuse a region's geometry, or supply pts
  label:'the deadweight loss triangle',
  onPick(id, evt){ … }
});
```

Hit shapes get `role="button" tabindex="0"` with a **roving tabindex** when a widget exposes more than
four of them (one tab stop; ←/→/↑/↓ cycle; Enter/Space pick). Focus style reuses the legacy rule
verbatim: `outline:2.5px solid var(--demand); outline-offset:2px`. Small targets are padded by an
invisible stroke of `plot.px(24)` with `stroke:transparent; pointer-events:stroke` — this makes a thin
triangle tappable without changing what it looks like.

### 1.8 Everything else on the engine

| API | Purpose |
|---|---|
| `plot.guide({x,y,to:'axis'\|'curve',dash:true})` | the legacy `.cq` dashed drop-lines |
| `plot.point({x,y,label,r,tone})` | `.pt` circles: E₁, A/B/C, q\* |
| `plot.axisMark({axis:'y',at:10,text:'P*'})` | a label hung outside the axis |
| `plot.brace({x1,x2,y,text})` | the surplus/shortage span brace |
| `plot.arrow({from,to,tone,curved})` | shift arrows (drawn only when `showArrows`, since McGlasson grades curve *names*, not arrows) |
| `plot.setReadout({cs:16000,…})` | writes the HTML `<dl>`, never SVG text |
| `plot.announce(str)` | debounced 350 ms write to the `aria-live` div |
| `plot.tween(from,to,ms,cb)` | honours reduced motion (§1.11) |
| `plot.replay(steps)` | worked-solution stepper (§4.4) |
| `plot.getState() / setState(s)` | tiny serialisable param object; persisted under `econ.widget.<id>` |
| `plot.snapshot()` | returns the current SVG as a string, for "save this graph" / print |

Text in SVG is limited to: axis labels, tick labels, curve names, and at most three anchor labels
(P\*, Q\*, E₁). Everything numeric lives in the HTML `<dl>`. Reasons: SVG text does not reflow, does not
respect the user's font-size preference, and is a second-class citizen for screen readers. This also
keeps every widget under ~45 SVG nodes.

### 1.9 `econ.js` — the models

```js
// ---- markets: P = a ∓ bQ, with closed forms for everything the widgets read
Econ.market({ aD, bD, aS, bS })  →  {
  qStar, pStar, ed(p), es(p), tr(q), mr(q),
  cs(pFloorOrCeil?), ps(), ts(), dwl(),
  withTax(t), withCeiling(pc), withFloor(pf), shift({dD, dS})
}

// ---- the smooth firm:  VC(q) = αq³ − βq² + γq   (require β² < 3αγ ⇒ MC > 0 ∀q)
Econ.firm.cubic({ alpha, beta, gamma, fc }) → {
  fc, vc(q), tc(q), mc(q), afc(q), avc(q), atc(q),
  qAtMinAVC: beta/(2*alpha),   minAVC: gamma - beta**2/(4*alpha),
  qAtMinMC:  beta/(3*alpha),   minMC:  gamma - beta**2/(3*alpha),
  qAtMinATC (Newton, 8 iters), minATC,
  supply(p)   // upper root of MC(q)=p if p ≥ minAVC, else 0
}

// ---- the discrete firm, from a table
Econ.firm.table({ fc, rows:[{q, vc}] }) → same interface, plus
  isDiscrete:true, mcAt:'upper'   // MC printed on the row of the NEW quantity — Clifford's convention
```

Two closed-form facts the engine relies on and the widgets teach:
`MC(β/2α) = γ − β²/4α = min AVC` **exactly** (MC cuts AVC at AVC's minimum, analytically, not
approximately), and `min ATC` is where `MC = ATC`.

### 1.10 The four canonical parameter sets

```js
MARKET.hats      = { aD:18,   bD:0.002, aS:2,   bS:0.002 }   // M2 M4 M5 M6 M9-compare
MARKET.chocolate = { aD:2.40, bD:0.004, aS:0,   bS:0.004 }   // M4 disequilibrium
MARKET.steel     = { aD:20,   bD:0.01,  aS:4,   bS:0.01  }   // M11 externality
FIRM.pc          = Econ.firm.cubic({ alpha:5/144, beta:5/9, gamma:25/3, fc:40 })
FIRM.mono        = { mc: 8, fc: 1200, demand:{ a:20, b:0.01 } }   // M9 M10-compare M9-capstone
FIRM.clifford    = Econ.firm.table({ fc:10, rows:[0,10,17,25,40,60,110].map((vc,q)=>({q,vc})) })
```

`FIRM.pc` derived values, all exact and all round where it matters:

| Quantity | Value | Why this matters |
|---|---|---|
| min ATC | **$10.00 at q = 12** | breakeven price = $10 |
| min AVC | **$6.11 at q = 8** | shutdown price = $6.11 (55/9) |
| min MC | $5.37 at q = 5.33 | MC bottoms before AVC bottoms before ATC bottoms — the ordering is the lesson |
| FC | $40 | the shut-down loss the student compares against |
| at P=$14 | q=14.44, ATC=$10.32, **profit $53.12** | |
| at P=$10 | q=12.00, ATC=$10.00, **profit $0** | |
| at P=$8 | q=10.36, ATC=$10.17, **loss $22.43** vs $40 if shut → operate | |
| at P=$5.50 | would be q=6.45, but P < min AVC → **shut down, loss $40** | |

Market layer for the entry/exit widget: market demand `P = 22 − 0.01Q`, N identical `FIRM.pc` firms.

| N | P | q per firm | Q | economic profit per firm |
|---|---|---|---|---|
| 60 | $13.50 | 14.17 | 850 | **$45.96** |
| 80 | $11.56 | 13.04 | 1,044 | $19.61 |
| **100** | **$10.00** | **12.00** | **1,200** | **$0.00** |

`FIRM.mono` with `D: P = 20 − 0.01Q`, `MR = 20 − 0.02Q`, `MC = $8`:

| Case | Q | P | ATC | Profit | CS | DWL |
|---|---|---|---|---|---|---|
| Monopoly, FC=$0 | 600 | $14 | $8 | $3,600 | $1,800 | $1,800 |
| Monopoly, FC=$1,200 | 600 | $14 | **$10** | **$2,400** | $1,800 | $1,800 |
| PC benchmark, P=MC | 1,200 | $8 | — | — | $7,200 | $0 |
| Nat. monopoly, average-cost pricing | 1,089.9 | $9.10 | $9.10 | $0 | — | $60.61 |
| Nat. monopoly, marginal-cost pricing | 1,200 | $8 | $9.00 | **−$1,200** (= FC; needs a subsidy) | — | $0 |

`CS_pc $7,200 = CS_mono $1,800 + transfer $3,600 + DWL $1,800` — the transfer/destruction ledger
(pedagogy doc §3.12) balances exactly, which is the whole content of widget W15.

### 1.11 Reduced motion, responsiveness, no-JS

```js
Plot.motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  ? { animate:false, dur:0 } : { animate:true, dur:260 };
```
Re-evaluated on `change`, not cached at load. Every animated affordance has a non-animated equivalent
that is the *primary* interface, not a fallback: the entry/exit "animation" is a slider labelled
*Number of firms: 60 → 100*; the auto-play button is secondary. The legacy `.draw` stroke-dash reveal is
opt-in per widget and skipped entirely when reduced motion is on.

Responsive: `ResizeObserver` on `.wg`. Under **520 CSS px** the plot enters `compact`: `pad` drops to
`{l:42,r:18,t:16,b:38}`, tick sets switch to `ticksCompact`, curve labels move inside the box, the
readout `<dl>` goes from 3 columns to 2, and `layout:'pair'` widgets **stack into two separate SVGs**
rather than becoming one wide scrolling SVG. No widget ever causes horizontal page scroll.

No-JS / pre-hydration: each `<div data-widget="…">` ships containing the existing hand-authored legacy
`<figure><svg>…</svg></figure>` as its child. `Widgets.mount()` replaces it on build. A student with JS
off, or on a slow phone before hydration, sees the same beautiful static diagram the legacy site had.
Mounting is lazy via `IntersectionObserver({rootMargin:'250px'})`.

### 1.12 Registration

```js
Widgets.define('w08-surplus-lab', {
  title, skills:['m6.cs','m6.ps','m6.soc','m6.cf','m6.dwl','m6.trap','m0.area'],
  modules:['m6'], panels:1,
  params: { price:{type:'range',min:2,max:18,step:0.25,value:6,label:'Price ceiling',unit:'$'},
            mode: {type:'segmented',options:['ceiling','floor','none'],value:'ceiling'} },
  presets: { 'McGlasson $6 ceiling':{price:6,mode:'ceiling'},
             'Minimum wage':{price:14,mode:'floor',relabel:'labor'} },
  build(ctx){ … },
  describe(s){ return '…'; },     // one-sentence live summary
  table(s){ return {cols:[…],rows:[…]}; },   // the <details> data table
  solve(s){ return [ {caption:'…', state:{…}}, … ]; }
});
```

Markup: `<div data-widget="w08-surplus-lab" data-opts='{"mode":"floor"}'>…static svg…</div>`.

---

## 2. The widget catalogue

Legend for the **Exercise** row: `—` none · `click` click-the-region · `place` place-a-point ·
`drag` drag-a-curve/handle to a target · `value` numeric entry read off the graph ·
`sort` card sorting · `order` sequence a procedure.

---

### W01 · Shift vs. movement explorer — `w-shift-move`

**Lessons** M2 (Shift vs. movement), M3 (Reading shift direction). **Skills** `m2.dq` `m2.sm` `m2.eff`
`m2.read` `m3.dir` `m0.read`. Fills the legacy bank's `m3.read` hole (there is currently no supply
graph-reading topic at all).

**Manipulates.** A segmented control — *Own price changed* / *A determinant changed* — then either a
price slider (P from $2 to $18) or a determinant dropdown plus a magnitude stepper (−3…+3 notches,
500 units each). A twin toggle switches the whole widget from demand to supply.

**Live.** In price mode: the point slides along `D₁`, leaving faint trail points labelled A, B, C at the
last three stops. In determinant mode: `D₁` greys to a ghost and `D₂` appears, translated horizontally
by `500 × notches`; the price line stays put and the quantity read at that unchanged price moves.

**Economics.** `D: P = 18 − 0.002(Q − 500·n)` ⇒ `P = 18 + n − 0.002Q`. Movement mode holds `n=0` and
varies P; shift mode holds P and varies `n`.

**Readouts.** `Price $10.00` · `Quantity demanded 4,000` · `Curve D₁` · and a **sentence assembler**:
"Because ⟨the price of the good itself⟩ changed, ⟨quantity demanded⟩ ⟨fell⟩." The two middle slots are
dropdowns. Choosing "demand" while in price mode turns the sentence crimson and prints McGlasson's test
verbatim: *whose price changed?* Own price → movement → say **quantity demanded**.

**Aha.** A rightward shift raises quantity **at an unchanged price**. The widget proves it by locking the
price line during shift mode, so the student watches Q move while P visibly does not — which is the
answer to "why is right an increase when the curve also looks higher?" (pedagogy §1.1, a stated
convention the course never derives).

**Keyboard.** Segmented control = radio group (←/→). Price = native `<input type="range">`, arrows ±$0.25,
PgUp/PgDn ±$2, Home/End. Determinant = `<select>`. Notches = `<input type="number">` with spinner.

**Screen reader.** Live: *"Price $12.00. Quantity demanded 3,000. Movement along D₁ from point A to
point B. No curve has moved."* / *"Demand shifted right by two notches to D₂. At the unchanged price of
$10.00, quantity demanded is now 5,000."* The `<details>` table lists P, QD-on-D₁, QD-on-D₂ at the six
tick prices.

**Exercise.** `drag` — *"Consumers' incomes rise and hats are a normal good. Move the curve."* Graded on
**sign only** (`gradeOn:'sign'`) because that is all the course asks; magnitude is ungraded and the
feedback says so.

---

### W02 · Two-market tracer — `w-two-market`

**Lessons** M2 (Two-market tracing), M3 (Determinants of supply), and both graded QR assignments.
**Skills** `m2.two` `m2.wk.1` `m2.wk.2` `m2.app.1` `m3.app.1` `m3.conv.1-3`. **Panels** 2 (stacked on
phones).

**Manipulates.** Four sequenced steps, each a control that unlocks the next: ① radio — *which panel shows
the movement?* ② drag the price in the source panel ③ `<select>` the determinant ④ drag the target
curve left or right.

**Live.** Panel A shows a movement along its own curve with A→B points; panel B shows `D₁→D₂` or
`S₁→S₂` with the old curve ghosted. Between the panels, a **cause-and-effect chain assembles itself from
chips** as the steps are completed — because McGlasson grades the written chain, and an unexplained graph
is what she calls a "gray area."

**Presets, all from the notes:**

| Preset | Source market (movement) | Target market (shift) | Determinant |
|---|---|---|---|
| New cars → used cars | new cars, P↑, QD↓ | used cars, **D right** | price of a substitute |
| Free tuition → textbooks | courses, P↓, QD↑ | textbooks, **D right** | price of a complement |
| **PG&E rates → solar** (QR #1) | grid electricity, P↑, QD↓ | home solar, **D right** | price of a substitute |
| **Cooling hardware −30% → AI cloud** (QR #2) | cooling/power units, P↓ | AI cloud compute, **S right** | price of resources/inputs |

**Aha.** The movement and the shift are *always in different markets*. Students who mis-answer these draw
both effects in one diagram; the two-panel frame makes that literally impossible to draw.

**Keyboard.** Every step is a native control; the curve drag in step ④ has a paired
`<select>`: *shifts left / does not move / shifts right*.

**Screen reader.** *"Step 3 of 4 complete. Source market: grid electricity, price rose from $0.28 to
$0.34, quantity demanded fell from 900 to 700 kilowatt-hours — a movement along D₁. Target market: home
solar. Choose the direction of the shift."*

**Exercise.** `drag` + `order`. Reports a composite: `{step1:'A', step2:'up', step3:'substitute',
step4:'right'}` with per-step correctness, so the grader can credit partial procedure. The chain text is
also emitted as `detail.writtenChain` for the "write the explanation" exercise variant.

---

### W03 · Determinant sorter — `w-det-sorter`

**Lessons** M2, M3, M5. **Skills** `m2.det.1-7` `m3.det.1-11` `m5.dist.1` `m5.dist.2` `m5.det.5`.
**Not a plot widget** — a card sorter — but it is the highest-throughput drill in the course.

**Manipulates.** Drag (or tap-then-tap, which is the phone path and the keyboard path) cards into six
bins: *Demand shifts right · Demand shifts left · Supply shifts right · Supply shifts left · Movement
only — own price changed · Not a determinant*.

**Deck, drawn verbatim from the notes:** aging population → hearing aids · salmonella scare → chicken ·
price of fish falls → fish · computer-chip price ↑ → EVs · GM and Ford enter the EV market · new tech:
100 units/hr at $100 becomes 200 units/hr at $100 · oil is heavily taxed · wind-energy subsidy ·
gas-car makers **expect** a future price drop · consumers **expect** car prices to rise · pandemic closes
gyms → home equipment · COVID guidelines → public transport · advertising costs ↑.

**Three cards are deliberately loaded:**
- *"Gas-car makers expect a future price drop"* → **supply right today** (produce now while the price is
  still high). It reads backwards and it is McGlasson's own example.
- *"Oil is heavily taxed"* → supply left, with her aside surfaced as an amber note: *hypothetical — oil is
  actually subsidised in reality.*
- *"Government regulation"* → routes to a seventh bin, **"the course says two different things"**, and
  shows the conflict: it is in the M4 screencast's supply list but not in McGlasson's canonical six from
  M3 (conflict C1/C2 in the content inventory). The correction is surfaced, not fixed away.

A second deck runs the elasticity distractors: *availability of complements* and *government
regulations* both belong in **Not a determinant** — the swap the notes record as caught mid-quiz.

**Aha.** Sorting forces the *whose price changed* test to be applied thirteen times in ninety seconds.
Also: "number of consumers" and "size/composition of population" are separate cards, restoring the
determinant the legacy HTML merged away.

**Keyboard.** Roving tabindex over the deck; `1`–`6` (or ↑/↓ + Enter) files the focused card. Every card
also has an explicit `<select>` in a "no-drag mode" toggle that persists.

**Screen reader.** *"Card 4 of 13: the price of computer chips rises, in the market for electric
vehicles. Filed under Supply shifts left. Correct. Chips are an input, so total cost rises, profit falls,
and the incentive to produce falls."*

**Exercise.** `sort`. Reports `{cards:[{id,bin,correct}], score, misfiles:{...}}`. Misfile patterns feed
targeted follow-up: filing *price of fish falls* under a shift bin triggers the shift-vs-movement round.

---

### W04 · Equilibrium sandbox — `w-eq-sandbox`

**Lessons** M4 (four-step process; when both curves shift). **Skills** `m4.four.1` `m4.both.1`
`m4.both2` `m4.def.1-4` `m4.note.1`.

**Manipulates.** Two steppers, `sD` and `sS`, each −3…+3 notches (one notch = 500 units of horizontal
shift). Optionally a determinant `<select>` per curve that sets the sign for you and names the reason.

**Live.** `D₁`/`S₁` ghost, `D₂`/`S₂` draw in, `E₁→E₂` with drop-lines. **The ambiguity indicator** is a
2×2 matrix under the plot; the live cell lights up and shows which of ΔP/ΔQ is determinate.

**Economics.** With `D: P = 18 + sD − 0.002Q` and `S: P = 2 − sS + 0.002Q`:

> **Q\* = 4,000 + 250(sD + sS)**  ·  **P\* = 10 + 0.5(sD − sS)**

Which yields, exactly:

| sD | sS | Q\* | P\* | Verdict |
|---|---|---|---|---|
| +2 | +2 | 5,000 | **$10.00** | Q definitely up; **P ambiguous** — here the shifts happen to be equal |
| +2 | +1 | 4,750 | $10.50 | same signs, price **up** |
| +1 | +2 | 4,750 | $9.50 | same signs, price **down** |
| +2 | −2 | **4,000** | $12.00 | P definitely up; **Q ambiguous** |

**Readouts.** `P* $10.50` · `Q* 4,750` · `ΔP +$0.50` · `ΔQ +750` · `Determinate: quantity` ·
`Ambiguous: price — depends on relative magnitude`.

**Aha.** Two configurations with *identical shift directions* produce *opposite price outcomes*. The
student changes one magnitude and watches P\* cross back through $10. That converts "the price change is
ambiguous" from a sentence to be memorised (all the notes offer) into something they caused.

Also surfaced: McGlasson's own aside that in her numerical example P and Q both came out to 3 —
a coincidence. The widget shows a one-line amber note whenever the displayed P\* and Q\* share digits.

**Keyboard.** Two `<input type="number">` steppers with ± buttons; ←/→ on the focused stepper.

**Screen reader.** *"Demand increased by two notches, supply increased by one notch. New equilibrium:
price $10.50, up 50 cents; quantity 4,750, up 750. Quantity is determinate — it rises whenever both
curves shift right. Price is ambiguous — it rose here only because the demand shift was larger."*

**Exercise.** `value` + a dropdown-in-sentence: *"If demand [rises/falls] and supply [rises/falls],
quantity [rises/falls/is ambiguous] and price [rises/falls/is ambiguous]."* All four cases drilled;
reports `{case:'DR-SR', qAns, pAns, correct}`.

---

### W05 · Surplus & shortage explorer — `w-disequilibrium`

**Lessons** M4 (disequilibrium; how markets self-correct). **Skills** `m4.dis.1` `m4.dis.2` `m4.adj.1-6`
`m4.trap.1`.

**Manipulates.** A price handle, draggable anywhere from $0.40 to $2.00 on the **chocolate market**
(`D: P = 2.40 − 0.004Q`, `S: P = 0.004Q`), reproducing McGlasson's numbers exactly. Plus a **Take one
step** button that moves price 40% of the way toward equilibrium — her incremental adjustment, not one
jump.

**Live.** The price line is drawn **all the way across** (her graphing instruction), both intersections
marked, and the gap between them shaded: teal above P\* labelled `SURPLUS = 200`, crimson below labelled
`SHORTAGE = 200`. A pressure arrow on the price axis points toward equilibrium.

**Readouts.** `Price $1.60` · `QD 200` · `QS 400` · `Surplus 200 bars` · `Pressure: downward` ·
`Aliases: excess supply, overproduction`.

**Aha and the guard.** A permanent caption under the plot reads: **"Neither curve has moved. This is
movement along both curves."** It is the module's flagged exam trap (`m4.trap.1`), and the widget makes
it self-evident because `D₁` and `S₁` are visibly nailed in place while the student drags.

Stepping from $1.60 gives $1.44 → $1.30 → $1.24 → $1.20 with the surplus shrinking 200 → 120 → 72 → 43 → 0,
which is her "2%, then 5%, then 10% — only as much as is absolutely needed."

**Keyboard.** Native range, step $0.05, PgUp/PgDn $0.20, plus the *Take one step* button and a
*Jump to equilibrium* button. Reduced motion: stepping is instantaneous with the live region narrating
each step.

**Screen reader.** *"Price $1.60, forty cents above equilibrium. Quantity demanded 200 bars, quantity
supplied 400 bars. Surplus of 200 bars. Downward pressure on price. Both curves are unchanged."*

**Exercise.** `place` — *"Drag the price to where a shortage of exactly 100 bars exists."* Answer
`$1.00` (QD=350, QS=250). Tolerance ±$0.03. Reports `{mode:'place', raw:{p:1.02}, target:1.00, band:'exact'}`.

---

### W06 · Area geometry trainer — `w-area`

**Lessons** New standalone unit 4.5 in the recommended sequence. **Skills** `m0.area` `m6.trap`.

**Manipulates.** A shape tool (triangle / rectangle / trapezoid) and three-to-four draggable vertices on
the hats grid. A "snap to curve" toggle makes vertices ride `D₁`, `S₁`, or the price line.

**Live.** The shape fills; a dimension bracket labels base and height (or `b₁`, `b₂`, `h`); the formula
renders with the current numbers substituted, and the shoelace area is printed beside it.

**Economics.** `½bh` · `bh` · `½(b₁+b₂)h`, all cross-checked against `Plot.areaOf`. Because axes are
$/unit and units, the area is in dollars, and the widget says so in the readout label: `Area = $16,000`.

**Aha.** The trapezoid case. Set the shape to the CS region under a $6 ceiling: base 2,000; the two
parallel sides are $12 and $8; area $20,000. Switch to the triangle tool over the same span and it reads
$12,000. **The $8,000 discrepancy is exactly the error the pedagogy audit predicts students will make in
Module 6** — and the trainer makes them make it, on purpose, ten minutes before Module 6 starts.

**Keyboard.** Each vertex is `role="slider"` on `axis:'xy'` — ←/→ moves x, ↑/↓ moves y, Tab cycles
vertices. Under the plot, a plain numeric table of the vertices is editable as an alternative.

**Screen reader.** *"Trapezoid. Parallel sides $12.00 and $8.00, width 2,000 units. Area:
one half times twelve plus eight, times two thousand, equals twenty thousand dollars."*

**Exercise.** `value` — *"Read this region's area off the graph."* Numeric entry, tolerance 2% or half a
minor gridline, whichever is larger. Also `click`: *"Which of these three shapes is the right one for
consumer surplus when trade stops at 2,000 units?"*

---

### W07 · Elasticity explorer — `w-elasticity`

**Lessons** M5 (classifying; calculating; elasticity and revenue). **Skills** `m5.cls.1-3` `m5.calc.1-4`
`m5.rev.1` `m5.along` `m5.mid` `m5.ext` `m5.tr2` `m5.read`. Fills the largest notes↔HTML gap in the
course — the notes contain no formula, no number, and no total-revenue rule.

**Manipulates.** ① a point handle riding `D₁`; ② a second point handle, off by default, that turns on
arc/midpoint mode; ③ a slope slider that rotates demand about the equilibrium point, with hard stops at
**perfectly elastic (horizontal)** and **perfectly inelastic (vertical)**.

**Live.** Three linked things: the demand curve with the point; a colour band along the curve (crimson
where |Ed|>1, grey at 1, teal where |Ed|<1); and a **stacked TR strip** below the main plot showing
`TR(Q) = (18 − 0.002Q)Q` with a moving marker.

**Economics.** Point elasticity `Ed = −(1/b)(P/Q) = −P/(bQ)`. On the hats curve: Ed(1,000) = −8.0,
Ed(4,000) = **−1.25**, Ed(4,500) = **−1.00**, Ed(8,000) = −0.125. Arc/midpoint
`Ed = [ΔQ/((Q₁+Q₂)/2)] ÷ [ΔP/((P₁+P₂)/2)]` shown alongside the point value with both endpoints draggable —
which is how `m5.mid` (direction-independence) gets taught, by dragging the pair in both directions and
watching the arc value not move while the two point values do.

**Readouts.** `P $10.00` · `Q 4,000` · `Ed −1.25` · `|Ed| 1.25` · `Elastic` · `TR $40,000` ·
`TR is maximised at Q = 4,500, P = $9.00, TR = $40,500`.

**Aha (three of them).**
1. **One curve, every classification.** The same straight line is elastic at the top, unit elastic at the
   middle, inelastic at the bottom. This kills "steep = inelastic curve" as a global claim while keeping
   the course's flatter/steeper comparison valid *between* curves at the same point.
2. **The TR peak sits exactly at |Ed| = 1.** The marker and the band boundary line up. That is the
   revenue rule, derived rather than asserted: raise price on the inelastic side, cut price on the elastic
   side.
3. **Sign is a byproduct.** A toggle shows the raw −1.25 vs. the classified 1.25.

**Course-error surfacing.** A "quiz items from this module" strip holds three cards — *Diet Frizzy Cola*,
*an expensive restaurant meal*, *auto repairs on your only car* — each showing the **answer key's label**
and, where they differ, the **corrected label** with the reason. The first two are the flagged errors; the
third is the control case and is marked as correct. The cigarette-tax tension (revenue vs. health, you
cannot fully get both) runs as a two-slider mini-mode on the same curve.

**Keyboard.** Point handle = native range over Q (step 100). Second point = a second range, enabled by a
checkbox. Slope = range with named stops (*perfectly elastic · flat · course default · steep · perfectly
inelastic*).

**Screen reader.** *"At price $10.00, quantity 4,000. Elasticity of demand minus 1.25, absolute value
1.25 — elastic. Total revenue $40,000. A one percent price cut would raise quantity 1.25 percent, so
revenue rises."*

**Exercise.** `place` — *"Drag the point to where demand is unit elastic."* Target Q=4,500 ±150.
`value` — *"What is |Ed| at P = $6?"* (Q=6,000 ⇒ 0.50). `click` — *"Click the half of the curve where a
price cut raises total revenue."*

---

### W08 · Surplus lab: ceiling, floor, DWL — `w-surplus-lab`

**Lessons** M6 (all of it). **Skills** `m6.cs.1-5` `m6.ps.1` `m6.soc.1-4` `m6.cf.1-3` `m6.dwl.1-4`
`m6.trap` `m6.dwl2` `m6.read`.

**Manipulates.** A mode segment — *free market · price ceiling · price floor* — and a policy price
handle. In floor mode a sub-toggle relabels the axes to *wage* and *hours of labour*.

**Live.** CS (crimson wash), PS (teal wash), and DWL (`#33475a2e`, the legacy DWL fill) redraw
continuously. Regions non-destructively change **shape**: at the ceiling, CS becomes a visible trapezoid
and the widget draws the two parallel sides with a bracket.

**Economics, exactly the course's.** Hats market. At the **$6 ceiling**: QS = 2,000, QD = 6,000, shortage
= 4,000 units, quantity traded = 2,000 (short side), CS = $20,000, PS = $4,000, TS = $24,000, DWL =
$8,000. At a **$14 floor**: traded = 2,000, CS = $4,000, PS = $20,000, TS = $24,000, DWL = $8,000 — the
exact mirror, which the widget invites the student to notice with a *"compare to the ceiling"* button
that splits the panel.

**Readouts.** `CS $20,000 (was $16,000, ▲$4,000)` · `PS $4,000 (▼$12,000)` · `Total surplus $24,000
(▼$8,000)` · `Deadweight loss $8,000` · `Shortage 4,000 units` · `Traded 2,000`.

**Aha.** The deltas are shown as a **ledger, not a subtraction**. CS is up $4,000; PS is down $12,000;
$4,000 of the producer's loss moved to consumers (transfer) and **$8,000 went nowhere** (destruction).
That is the point the screencast makes twice — higher CS ≠ greater efficiency — and here it is arithmetic
the student can watch balance.

A secondary panel, *"the units that didn't happen"*, lists the 2,000 trades between Q=2,000 and Q=4,000
with their willingness-to-pay and their cost, and totals the forgone gains to $8,000. This derives DWL
from the missing units instead of by subtraction (pedagogy §1.8).

**Course-error surfacing.** Permanent amber note: *the DWL screencast states the shortage as "$5,000."
Two things are wrong — the figure is 4,000, and a shortage is a quantity, not a dollar amount.* The
widget's own readout reads `Shortage 4,000 units` with the unit spelled out.

**Keyboard.** Mode = radio group. Price = native range, step $0.50, snaps at $6, $10, $14.

**Screen reader.** *"Price ceiling at $6.00, four dollars below equilibrium. Quantity supplied 2,000;
quantity demanded 6,000; shortage 4,000 hats. Only 2,000 hats trade. Consumer surplus $20,000, up
$4,000. Producer surplus $4,000, down $12,000. Total surplus $24,000, down $8,000. That $8,000 is
deadweight loss — destroyed, not transferred."* The `<details>` table gives the five figures at
equilibrium and under the policy, side by side, which is precisely the table already in the legacy HTML.

**Exercise.** `click` — *"Click the deadweight loss."* Distractors: the transfer rectangle, the remaining
CS, the remaining PS. Picking the transfer rectangle returns targeted feedback: *that area moved from
producers to consumers; it still exists. Deadweight loss is the value that no longer exists at all.*
`value` — *"What is consumer surplus under the ceiling?"* — with the widget silently recording whether
the student answered $12,000 (the triangle error) so the grader can route them to W06.

---

### W09 · Tax wedge & incidence — `w-tax-wedge`

**Lessons** M6 extension (badged), M3 (taxes as a determinant, parallel shift). **Skills** `m6.dwltax`
`m6.inc` `m3.ts.1` `m3.det.4`.

**Manipulates.** ① a tax slider `t` from $0 to $12 per hat; ② a demand-slope slider that **rotates
demand about the equilibrium point** (`bD` from 0.0005 to 0.008, holding (4,000, $10) fixed).

**Live.** `S₁` shifts up **parallel** by exactly `t` (the course's stated fact about tax shifts, now
visible), the wedge between what buyers pay and what sellers keep is drawn as a vertical double-arrow
labelled with `t`, government revenue fills as a rectangle, and the DWL triangle sits to its right. The
buyer/seller split is also drawn as a **stacked bar** beside the plot.

**Economics.**
`Q(t) = 4,000 − 250t` · `P_buyer = 10 + 0.5t` · `P_seller = 10 − 0.5t` · `Revenue = t(4,000 − 250t)` ·
`DWL = 125t²`. Buyer's share of the burden `= bD/(bD + bS)`.

| t | Q | P_b | P_s | Revenue | DWL |
|---|---|---|---|---|---|
| $4 | 3,000 | $12 | $8 | $12,000 | **$2,000** |
| $8 | 2,000 | $14 | $6 | **$16,000** (revenue-maximising) | **$8,000** |

Rotating demand: `bD = 0.008` (steep, inelastic) → buyers bear **80%**; `bD = 0.0005` (flat, elastic) →
buyers bear **20%**; equal slopes → **50/50**.

**Readouts.** `Tax $4.00` · `Buyers pay $12.00` · `Sellers keep $8.00` · `Wedge $4.00` ·
`Quantity 3,000 (▼1,000)` · `Revenue $12,000` · `DWL $2,000` · `Buyers bear 50% · sellers 50%` ·
`|Ed| at equilibrium 1.25`.

**Aha (two).** **Doubling the tax quadruples the deadweight loss** ($2,000 → $8,000) because DWL scales
with `t²` — visible as the triangle growing in both dimensions at once. And **statutory incidence is
irrelevant**: a toggle switches the tax from sellers to buyers, shifting demand down by `t` instead of
supply up by `t`, and every single readout is unchanged. The two diagrams look different; the outcome is
identical.

**Keyboard.** Two native ranges plus a *levied on: sellers / buyers* radio group.

**Screen reader.** *"Tax of $4.00 per hat. Supply shifted up by exactly $4.00, parallel. Buyers now pay
$12.00, sellers keep $8.00. Quantity falls from 4,000 to 3,000. Government revenue $12,000. Deadweight
loss $2,000. Buyers and sellers each bear half, because the two curves have equal slopes."*

**Exercise.** `value` — *"Find the tax that maximises government revenue."* ($8; tolerance ±$0.50.)
`click` — *"Click the deadweight loss, then click the tax revenue."* Two-part, sequenced.

---

### W10 · Cost-curve builder — `w-cost-table`

**Lessons** M7 (fixed & variable; the averages; marginal cost; reading cost off a graph).
**Skills** `m7.form.1-7` `m7.mc.1-3` `m7.box.1-2` `m7.tab.1` `m7.err.1`.

**Manipulates.** An **editable table** in the course's own column order — labour → Q → FC → VC → TC → ATC
→ AVC → MC. The student types VC (or TC) values; every derived column recomputes. A preset menu switches
example.

**Live.** Two linked plots (stacked on phones): the **total-cost family** (horizontal FC, VC above it,
TC = FC + VC) and the **per-unit family** (MC as a staircase, ATC, AVC, AFC). Editing a VC cell moves the
corresponding points in both plots. Hovering/focusing a table row highlights that quantity on both plots
with a drop-line.

**Presets.**

1. **Clifford, FC = $10** — verbatim: VC = 0, 10, 17, 25, 40, 60, 110. The widget reproduces every
   average he states: ATC(1)=$20, AFC(2)=$5, AVC(4)=$10, ATC(6)=$20, and at q=5 AVC=$12 / AFC=$2 /
   ATC=$14 with `12 + 2 = 14` shown as a live identity check on every row.
2. **Pizza shop, FC = $20** — FC is the only figure the notes preserve, so this preset ships with the VC
   column **empty** for the student to fill; the widget validates the identities, not a fabricated table.
3. **QR assignment, labour at $75/day** — pre-filled with the three anchors the assignment used
   (VC = $375, TC = $1,300, MC = $45) and the rest blank. Because `MC = W/MP`, the widget reports
   `MP = 75/45 = 1.67 units per worker` at that row, which is the product-cost bridge (`m7.bridge`).
4. **Barbershop (as printed in the reading)** — FC = $160; at Q=40 TC=$320, at Q=80 VC=$400. The widget
   computes **ATC(40) = $8.00 ✓** and **ATC(80) = $7.00**, and prints an amber flag: *the reading states
   $8 at Q = 80; its own parameters give $7 — AVC 400/80 = 5, AFC 160/80 = 2.* The error is reproduced
   and corrected, not silently fixed.

**Cross-contamination guard.** Switching presets raises a full-width amber bar: **"Different example —
$10 and $20 fixed cost tables do not mix."** The previous preset's numbers are cleared, not left greyed.
This is `m7.warn.1` enforced by the interface.

**Readouts.** Beside the per-unit plot, the **box method** panel: `TC = ATC × Q = $11.67 × 3 = $35.00` ·
`VC = AVC × Q = $8.33 × 3 = $25.00` · `FC = AFC × Q = $3.33 × 3 = $10.00` · `check: FC = TC − VC ✓`.
A direction toggle runs the box method the other way — graph → table — which the reading asks for.

**Aha.** In Clifford's own numbers the pull effect is already visible: MC falls 10 → 7, and AVC follows it
down 10 → 8.5 → 8.33; MC then jumps to 15, above AVC, and AVC turns up to 10. The student sees the
average bend at exactly the row where MC crosses it. Also: `MC` has **no value at Q = 0** and the table
prints an em-dash there, with a tooltip explaining there is nothing to increase from.

**Keyboard.** The table is a real `<table>` of `<input type="number">`. Arrow keys move between cells
(with `Tab` reserved for leaving the table). Nothing about this widget requires a pointer.

**Screen reader.** Each cell has `aria-label` of the form *"Variable cost at quantity 3"*. On edit:
*"Quantity 3: total cost $35, marginal cost $8, average total cost $11.67, average variable cost $8.33,
average fixed cost $3.33. Identity check: 8.33 plus 3.33 equals 11.67. Correct."*

**Exercise.** `value` in-cell — the whole table becomes a fill-in exercise with per-cell grading and
identity-based hints (*"your ATC and AVC differ by $2.10, but AFC at this quantity is $3.33"*).
Reports `{mode:'value', cells:[{q,col,raw,correct}], identityViolations:[…]}`.

---

### W11 · The pull effect — `w-pull`

**Lessons** M7 (curve shapes and the pull effect). **Skills** `m7.pull.1` `m7.pull2` `m7.shape.2-6`
`m7.err.7`.

**Manipulates.** Two synchronised panels. **Left:** the instructor's own analogy — a row of quiz scores
with a running average line; the student drags the *next* score up and down. **Right:** the cost graph,
with a draggable MC point at a chosen quantity and the AVC/ATC curves recomputing.

**Live.** Left panel: `A_n = (A_{n-1}(n−1) + m_n)/n`, with `ΔA = (m_n − A_{n-1})/n` printed as the
governing rule. Drag the new score above the average and the line kinks up; below and it kinks down;
land exactly on the average and the line goes flat — the widget snaps and flashes at that value.

**Economics.** Right panel uses `FIRM.pc`. The **exact** analytic facts are displayed as they are
crossed: `MC` bottoms at q = 5.33 ($5.37); `MC` cuts `AVC` at **q = 8** where AVC bottoms at **$6.11**;
`MC` cuts `ATC` at **q = 12** where ATC bottoms at **$10.00**. A `Δq = 4` bracket sits between the two
minima with the explanation: ATC lies above AVC by AFC, so MC has to climb further to catch it —
therefore **MC always hits min AVC before min ATC**, never the other way round (pedagogy §1.4).

**Readouts.** `Marginal $8.00` · `Average was $8.33` · `Marginal below average → average falls` ·
`New average $8.25`.

**Aha.** The rule is stated once and then tested in both directions: *the average moves toward the
marginal, always.* And the two minima can never coincide.

**Course-error surfacing.** A toggle splits the MC curve into its two halves and labels them separately:
the falling half is **specialisation**, the rising half is **the law of diminishing marginal returns**.
Clifford's compressed claim ("MC is U-shaped because of diminishing returns") is shown with a note that
it explains only the upward portion — and that the upward portion *is* the defensible answer if the exam
asks about the rising part specifically.

**Keyboard.** Both drags are native ranges. A *"set the new value equal to the average"* button provides
the flat case exactly.

**Screen reader.** *"New marginal value $8.00. Previous average $8.33. Marginal is below average, so the
average falls to $8.25, a change of minus 8 cents, which is the gap of 33 cents divided by 4 observations."*

**Exercise.** `place` — *"Drag the marginal value to the one place where the average does not change."*
`click` — *"Click the point where marginal cost crosses average variable cost."* Target q=8, tolerance
half a minor gridline.

---

### W12 · The perfectly competitive firm — `w-pc-firm`

**Lessons** M8 (profit maximisation; profit/loss/breakeven; the shutdown decision; the long run).
**Skills** `m8.max.1-6` `m8.plb.1-6` `m8.shut.1-6` `m8.rev.1-4` `m8.supply` `m8.sunk` `m8.econ.1-3`
`m8.read`. **The single highest-value widget in the course.**

**Manipulates.** One price slider, $4.00 → $16.00. Optionally a fixed-cost slider ($0 → $80).

**Live.** The horizontal `d = MR = AR = P` line rides the slider. `q*` tracks the `MC` intersection. The
profit/loss rectangle between P and ATC out to `q*` **flips colour and label** — teal `PROFIT` above,
crimson `LOSS` below — and vanishes at breakeven. A **status chip** reads one of four states.

**Economics.** `FIRM.pc`. Exact behaviour as price falls:

| P | q\* | ATC | Result | Status |
|---|---|---|---|---|
| $14.00 | 14.44 | $10.32 | **profit $53.12** | Economic profit |
| **$10.00** | **12.00** | **$10.00** | **$0.00** | **Breakeven — the min-ATC price** |
| $8.00 | 10.36 | $10.17 | loss $22.43 | Operate at a loss (better than losing FC = $40) |
| **$6.11** | **8.00** | $11.11 | loss $40.00 | **Indifferent — the min-AVC price** |
| $5.50 | — | — | loss $40.00 | **Shut down** (q = 0) |

The two thresholds a student must memorise are *readable off this one widget*: breakeven at $10,
shutdown at $6.11.

**Readouts.** `P = MR = AR $8.00` · `q* 10.36` · `TR $82.86` · `TC $105.29` · `ATC $10.17` ·
`AVC $6.30` · `Profit −$22.43` · **`If you shut down: −$40.00`** · `→ Keep operating`.

**Aha (three).**
1. **The shutdown ledger.** The two loss numbers sit side by side and the student watches them cross at
   P = $6.11. Below that price, operating is worse than closing. The rule stops being "compare P to AVC"
   and becomes an arithmetic comparison the student has seen resolve.
2. **Fixed cost is irrelevant to `q*`.** Drag the FC slider: ATC slides up and down, the profit rectangle
   changes size, and **`q*` does not move at all** — because FC affects neither MC nor MR. That is the
   sunk-cost lesson (`m8.sunk`) delivered as a non-event, which is far stickier than the sentence.
3. **Where the supply curve comes from.** A *trace* toggle drops a dot at each `(q*, P)` pair as the
   price slider moves; the dots accumulate onto the MC curve **above min AVC**, and drop to q = 0 below
   it. After one sweep the student has drawn the firm's supply curve themselves. The notes never derive
   this and the pedagogy audit calls it the biggest unclosed loop in the course.

**Keyboard.** Native range, step $0.25, snaps at $10.00 and $6.11, PgUp/PgDn $2.00. The trace toggle is a
checkbox; a *Sweep* button walks the price down in $0.25 steps, announcing each state change (and under
reduced motion, jumping directly between the four regime boundaries).

**Screen reader.** *"Price $8.00. Marginal revenue equals marginal cost at 10.36 units. Average total
cost $10.17, so the firm loses $22.43. Average variable cost $6.30 — price is above it, so revenue covers
all variable cost and contributes $17.57 toward the $40 fixed cost. Shutting down would lose the whole
$40. Keep operating."*

**Exercise.** `click` — *"Click the profit-maximising quantity"* (distractor: min ATC, which is a
different quantity at every price except $10 — the trap the M9 notes flag).
`value` — *"At this price, how much does the firm lose if it operates? How much if it shuts down?"*
`drag` — *"Move the price to the shutdown point."* (Target $6.11, tolerance ±$0.20.)

---

### W13 · Market and firm: entry to long-run equilibrium — `w-entry-exit`

**Lessons** M8 (the long run), M9 (contrast). **Skills** `m8.lr.1-3` `m8.diag` `m8.mktsupply` `m9.lr.1`.
**Panels** 2, side by side on desktop, stacked on phones, sharing one price axis.

**Manipulates.** A **number-of-firms** slider, N from 40 to 140. An auto-advance button ("let entry
happen") is secondary.

**Live.** Left panel = the market: fixed demand `P = 22 − 0.01Q`, and a market supply curve
`Q_s(P) = N × q_s(P)` that **rotates flatter as N rises** — horizontal summation, drawn. Right panel =
one representative firm with `FIRM.pc` costs and a horizontal price line **wired to the market panel's
equilibrium price**. A connector rule runs between the two panels at that price, which is the entire
content of `m8.diag`.

**Economics.** Firm supply is the upper root of `MC(q) = P` for `P ≥ $6.11`, else 0.

| N | Market P | Market Q | Firm q | Firm profit |
|---|---|---|---|---|
| 60 | $13.50 | 850 | 14.17 | **$45.96** → attracts entry |
| 80 | $11.56 | 1,044 | 13.04 | $19.61 |
| **100** | **$10.00** | **1,200** | **12.00** | **$0.00 — long-run equilibrium** |
| 120 | $8.94 | 1,306 | 10.88 | −$11.30 → causes exit |

**Readouts.** `Firms 60` · `Market price $13.50` · `Market quantity 850` · `Firm output 14.17` ·
`Firm profit $45.96` · `Entry pressure: strong` · a progress bar from "profit" to "zero".

**Aha.** Two panels, one price. The student raises N and watches profit shrink to *exactly* zero at
N = 100, where the price line lands *exactly* on min ATC. The long-run condition **P = min ATC = $10** is
not a rule to memorise; it is where the mechanism stops. And overshooting to N = 120 produces losses and
reverses the arrow, which is the exit half the notes state in one sentence.

The monopoly contrast is a one-line callout with a link: *barriers to entry are what stop this slider
from moving.*

**Keyboard.** Native range over N, step 5. *Advance one round* button. Under reduced motion the
auto-advance button is replaced by *Jump to long-run equilibrium*.

**Screen reader.** *"Sixty firms. Market price $13.50. Each firm produces 14.17 units and earns economic
profit of $45.96. Positive profit attracts entry. Increase the number of firms to continue."* At N=100:
*"One hundred firms. Market price $10.00, exactly the minimum of average total cost. Each firm produces
12 units at a cost of $10 per unit and earns zero economic profit. Entry stops here. This is long-run
equilibrium."*

**Exercise.** `value` — *"How many firms does this industry support in the long run?"* (100, tolerance ±2.)
`drag` — *"Set the slider to the long-run equilibrium."* `click` — *"On the firm panel, click the point
that the market price will eventually settle at."* (min ATC.)

---

### W14 · Monopoly: the three-step method — `w-mono-3step`

**Lessons** M9 (the three-step method; why MR is below price), M10 (same method).
**Skills** `m9.step.1-5` `m9.mr.1-4` `m9.mrdraw` `m9.def.5-6` `m9.constraint` `m9.read` `m10.sr`.

**Manipulates.** Guided mode: three numbered buttons that the student presses **in order**, each drawing
one construction line — and the widget refuses to let step 2 read price off MC or ATC. Free mode: a
quantity handle the student drags to find `MR = MC` themselves. Plus a **fixed-cost slider** ($0 → $2,400).

**Live.** ① from the `MR ∩ MC` point, a vertical drops to `q*`; ② from `q*`, a vertical rises **to the
demand curve** and then goes left to `P*` — the widget animates this leg (or, under reduced motion, draws
it with a numbered flag); ③ from `q*` up to `ATC` and left. The profit rectangle fills between P and ATC.

**Economics.** `D: P = 20 − 0.01Q` · `MR = 20 − 0.02Q` · `MC = $8` · `ATC = 8 + FC/Q`.
`MR = MC` ⇒ **Q\* = 600**, `P* = $14`, `MR at Q* = $8`, and with FC = $1,200: `ATC* = $10`,
**profit = $2,400**, `TR = $8,400`, `TC = $6,000`.

**Readouts.** `Step 1 — MR = MC at Q = 600` · `Step 2 — price from the demand curve: $14.00` ·
`Step 3 — ATC at Q = 600: $10.00` · `TR = $14 × 600 = $8,400` · `TC = $10 × 600 = $6,000` ·
`Profit = $2,400` · and a deliberately-listed **wrong readings** line: `if you read price off MR: $8.00 ✗`
· `off ATC: $10.00 ✗` · `off MC: $8.00 ✗`.

**Aha (three).**
1. **Three different horizontal lines at one quantity.** At Q = 600 the demand curve gives $14, ATC gives
   $10, MC/MR gives $8. Three answers exist at that quantity, and only one is the price. Printing the
   wrong ones next to the right one is what makes step 2 stick — it is where "almost everyone loses the
   point."
2. **MR hits zero at half the demand intercept.** A toggle marks `MR = 0` at Q = 1,000 (half of 2,000) and
   shades the region beyond it where MR is negative. This is the half-way rule (`m9.mrdraw`) that the
   notes never give.
3. **Fixed cost moves ATC but not `Q*` or `P*`.** The FC slider sweeps ATC from $8 to $12 at Q=600 while
   the two construction lines from steps 1 and 2 stay frozen. The monopolist's *output and price decision
   does not depend on fixed cost* — the same non-event that W12 uses, now in a structure where students
   expect monopoly to be different.

A **constraint demo** answers `m9.constraint`: two number boxes, "set the price" and "set the quantity."
Fill either and the other is computed and locked, with the message *a price maker picks one point on the
demand curve; the curve picks the other coordinate.*

**Keyboard.** Three buttons in DOM order with `aria-disabled` until their predecessor fires; the quantity
handle in free mode is a native range with a snap at 600.

**Screen reader.** After step 2: *"Step 2. From quantity 600, move up to the demand curve and read left.
Price is $14.00. Note that marginal revenue at this quantity is $8.00 and average total cost is $10.00 —
neither of those is the price."*

**Exercise.** `order` — the three steps presented shuffled; the student sequences them.
`click` — *"Click the point that gives the monopolist's price."* Distractors: `MR ∩ MC`, `MC ∩ ATC`
(efficient scale — the specific confusion the M9 notes list), the demand curve at min ATC.
`value` — *"What is this monopolist's economic profit?"* ($2,400.)

---

### W15 · Monopoly vs. perfect competition — `w-mono-vs-pc`

**Lessons** M9 (efficiency and regulation), M10 (comparing the structures). **Skills** `m9.eff` `m9.dwl`
`m6.dwltax` `m9.def.9` `m10.cmp`.

**Manipulates.** A single slider labelled **"market power"** that morphs the firm's perceived marginal
revenue from `MR = D` (perfect competition) to `MR = 20 − 0.02Q` (full monopoly), via a parameter
`λ ∈ [0,1]`: `MR_λ = 20 − 0.01(1+λ)Q`.

**Live.** `Q*` slides from 1,200 down to 600; `P*` climbs from $8 to $14; three regions redraw — CS
(crimson), the transfer rectangle (teal), the DWL triangle (hatched grey). A stacked bar beside the plot
partitions the fixed $7,200 of total available surplus into the three parts.

**Economics.** FC = 0 so profit *is* the transfer rectangle, exactly.

| | Q | P | CS | Producer surplus | DWL | Total |
|---|---|---|---|---|---|---|
| Perfect competition (λ=0) | 1,200 | $8 | **$7,200** | $0 | $0 | $7,200 |
| Monopoly (λ=1) | 600 | $14 | **$1,800** | **$3,600** | **$1,800** | $5,400 |

`$7,200 = $1,800 + $3,600 + $1,800` — the ledger balances at every intermediate λ too.

**Readouts.** `Quantity 600 (half of the competitive 1,200)` · `Price $14 (competitive: $8)` ·
`Consumer surplus $1,800 (▼$5,400)` · `Of that loss: $3,600 transferred to the monopolist,
$1,800 destroyed` · `Deadweight loss $1,800`.

**Aha.** Students conflate "consumers lose $5,400" with "society loses $5,400." The stacked bar separates
them permanently: **two thirds of what consumers lose, the monopolist gains; one third simply stops
existing.** That is the objection economists consider the serious one (the notes' Objection 2), quantified.
The exact halving of output (600 vs 1,200) is called out as a consequence of `MR` having twice demand's
slope — the same half-way rule as W14.

**Keyboard.** Native range with three named stops: *perfect competition · half way · monopoly*.

**Screen reader.** *"Full monopoly power. Quantity 600, exactly half the competitive quantity. Price
$14, up from $8. Consumer surplus falls from $7,200 to $1,800. Of the $5,400 consumers lose, $3,600
becomes monopoly profit — a transfer — and $1,800 is deadweight loss, destroyed."*

**Exercise.** `click` — *"Click the surplus that was transferred, then the surplus that was destroyed."*
Two-part sequenced; picking them in the wrong order is reported separately from picking the wrong shapes.
`value` — *"How much output does society lose to monopoly here?"* (600 units.)

---

### W16 · Monopolistic competition: short run to long run — `w-mon-comp`

**Lessons** M10 (short run; long run and entry; excess capacity). **Skills** `m10.sr` `m10.lr` `m10.cap`
`m10.dem` `m6.eff2`.

**Manipulates.** An **entry slider** that shifts the firm's demand curve left as rivals enter — the
demand intercept `a` from 18.00 down to 14.41 — plus a *snap to tangency* button.

**Live.** `D` and `MR` translate together (MR keeps twice the slope). `q*` tracks `MR ∩ MC`. The profit
rectangle shrinks and, at the tangency point, collapses to a line. A **tangency detector** highlights the
touching point in amber when `|P − ATC| < $0.02` and prints *tangent*.

**Economics.** `FIRM.pc` costs. Firm demand `P = a − 0.4244q`, `MR = a − 0.8488q`.

| Stage | a | q\* | P | ATC | Profit |
|---|---|---|---|---|---|
| Short run | 18.00 | 10.97 | $13.34 | $10.06 | **$35.99** |
| Long run | **14.41** | **9.00** | **$10.59** | **$10.59** | **$0.00** |

At the long-run point, `MR(9) = MC(9) = $6.77` **and** `P(9) = ATC(9) = $10.59` — verified tangency, not
an eyeballed drawing.

**Readouts.** `Rivals entering…` · `q* 9.00` · `P $10.59` · `ATC $10.59` · `Profit $0.00` ·
**`Excess capacity: 3.00 units`** · **`Cost penalty: $0.59 per unit above the $10.00 minimum`**.

**Aha.** The long-run condition is **tangency at the MR = MC output — not at minimum ATC**, which is the
distinction the notes explicitly flag. The widget draws both points: the tangency at q = 9 and min ATC at
q = 12, with a bracket between them labelled `excess capacity = 3`. This gives the concept a *number*
where the course gives only a description (and never even names it).

Beside it, the productive/allocative split (`m6.eff2`): the firm is **not** productively efficient
(ATC $10.59 > min $10.00) and **not** allocatively efficient (P $10.59 > MC $6.77) — both stated as live
inequalities that resolve to "equal" if you drag the slider into the PC-like limit.

**Keyboard.** Native range over `a`, step 0.10, snap at 14.41. *Snap to tangency* button.

**Screen reader.** *"Long-run equilibrium. The demand curve now just touches average total cost at 9
units, which is also where marginal revenue equals marginal cost at $6.77. Price and average total cost
are both $10.59, so economic profit is zero. Minimum average total cost is $10.00 at 12 units, so this
firm operates 3 units short of its efficient scale and pays 59 cents per unit for it."*

**Exercise.** `click` — *"Click the quantity where this firm's average total cost is lowest, then click
the quantity it actually produces."* (12, then 9.) `value` — *"How much excess capacity?"* (3.)
`drag` — *"Move demand to the long-run position."* Graded on `|P − ATC| ≤ 0.05` at `q*`.

---

### W17 · Externality and the Pigouvian tax — `w-externality`

**Lessons** M11 (negative externalities; government remedies; positive externalities).
**Skills** `m11.neg` `m11.rem` `m11.pigou` `m11.def` `m3.det.4` `m3.det.5`.

**Manipulates.** ① an **external cost** slider `e`, $0 → $8 per unit; ② a **corrective tax** slider `t`,
$0 → $8; ③ a sign toggle: negative externality (steel mill) / positive externality (education).

**Live.** `S = private cost` (teal) stays put. The **social cost** curve (amber, the site's flag colour)
sits above it by exactly `e`. As `t` rises, the *acted-on* supply curve slides up from private toward
social; the market quantity walks left; the DWL triangle between `Q_market` and `Q_efficient` shrinks —
and then **grows again** if `t` overshoots `e`.

**Economics.** `D: P = 20 − 0.01Q` · `S_private: P = 4 + 0.01Q` · `MSC: P = 4 + e + 0.01Q`.
`Q_market = 800` at `P = $12`. With `e = $4`: `Q_efficient = 600` at `P = $14`, overproduction = 200,
`DWL = ½ · 200 · $4 = $400`. With a tax: `Q(t) = 800 − 50t`, `P_consumer = 12 + 0.5t`,
`revenue = t(800 − 50t)`, and

> **DWL(t) = ½(e − t)² / (b_D + b_S) = 25(e − t)²**

so `DWL(0) = $400`, `DWL(4) = $0`, and **`DWL(8) = $400` again**. Revenue at `t = 4` is $2,400.

**Readouts.** `External cost $4.00/unit` · `Tax $4.00/unit` · `Market Q 600` · `Efficient Q 600` ·
`Overproduction 0` · `Deadweight loss $0` · `Tax revenue $2,400` · `Firm has internalised the full
external cost ✓`.

**Aha (two).** **Over-taxing is exactly as wasteful as under-taxing** — the DWL readout is symmetric about
`t = e`, and the triangle flips to the other side of `Q_efficient`. That is the most durable form of "the
efficient level of pollution is not zero," and neither the notes nor the legacy site contains it.
Second: the corrective tax is *the same parallel upward shift* as the Module 3 tax determinant. The widget
says so and links back, because the course teaches these two facts eight weeks apart and never connects them.

**The positive-externality mode** mirrors everything (subsidy shifts supply down; the market
*under*-produces) — and then shows an amber card for the case the reading singles out: **technology
spillovers cannot be handled this way, because the spillover cannot be measured; patents are used
instead.** That remedy is deliberately not graphable, and the widget says so rather than inventing a curve.

**Keyboard.** Two native ranges plus the mode radio. A *set tax equal to external cost* button lands the
optimum exactly.

**Screen reader.** *"External cost $4.00 per unit. Corrective tax $6.00 per unit — two dollars more than
the external cost. Quantity 500, which is 100 units below the efficient 600. Deadweight loss $100: the
market now produces too little. Reduce the tax to $4.00 to eliminate it."*

**Exercise.** `drag` — *"Set the tax that eliminates the deadweight loss."* Target `t = e`, tolerance
±$0.25; the grader records overshoot vs undershoot separately, since they carry different misconceptions.
`click` — *"Click the deadweight loss from overproduction."* `value` — *"How much revenue does the
corrective tax raise?"*

---

### W18 · Regulating a natural monopoly — `w-nat-mono` *(capstone)*

**Lessons** M9 (natural monopoly; efficiency and regulation). **Skills** `m9.bar.4` `m9.bar.5` `m9.reg`
`m9.dwl` `m6.eff2` `m8.plb` — this widget exercises Modules 6 through 9 simultaneously.

**Manipulates.** One handle: **the regulated price**, draggable from $8.00 to $14.00. Three preset buttons
mark the regulator's real options.

**Live.** Because `ATC = 8 + 1200/Q` falls across the entire relevant range, there is no U — the student
sees a genuine natural monopoly. Dragging the price line moves the quantity along demand, and four
regions redraw: CS, firm profit-or-loss, DWL, and (below $9.00) a **subsidy** rectangle in amber.

**Economics.** `D: P = 20 − 0.01Q` · `MC = $8` · `FC = $1,200` · `ATC = 8 + 1200/Q`.

| Regulator's choice | P | Q | ATC | Firm profit | CS | DWL | Verdict |
|---|---|---|---|---|---|---|---|
| **Leave it alone** (MR = MC) | $14.00 | 600 | $10.00 | **+$2,400** | $1,800 | **$1,800** | efficient? no. fair? no. |
| **Average-cost / fair-return** | **$9.10** | 1,090 | $9.10 | **$0** | $5,940 | **$60.61** | firm survives, near-efficient |
| **Marginal-cost / efficient** | **$8.00** | 1,200 | $9.00 | **−$1,200** | $7,200 | **$0** | efficient — and the firm dies without a **$1,200 subsidy** |

**Readouts.** `Regulated price $8.00` · `Quantity 1,200` · `ATC $9.00` · `Firm profit −$1,200` ·
`Consumer surplus $7,200` · `Deadweight loss $0` · **`Subsidy required $1,200 — exactly the fixed cost`** ·
a three-light status row: `Efficient ✓ · Firm solvent ✗ · Taxpayer-funded ✓`.

**Aha.** There is **no price that is simultaneously efficient, self-financing, and fair**, and the student
discovers this by trying. Drag toward $8 and the firm goes bankrupt; drag toward $14 and the DWL returns;
$9.10 is a compromise that is neither. This is the only exercise in the course that requires the student
to hold profit, ATC, CS, and DWL in mind at once, which is precisely why it works as a capstone.

Secondary reveal: the subsidy required at marginal-cost pricing equals the fixed cost, exactly, every
time — because `(MC − ATC)·Q = −FC` identically. The widget prints that identity.

**Keyboard.** Native range, step $0.10, snaps at $8.00, $9.10, $14.00, plus the three preset buttons.

**Screen reader.** *"Regulated price $8.00, equal to marginal cost. Quantity 1,200 — the efficient
quantity, so deadweight loss is zero. But average total cost at that quantity is $9.00, so the firm loses
$1,200, which is exactly its fixed cost. Without a subsidy of $1,200 the firm shuts down."*

**Exercise.** `drag` — *"Find the highest price at which consumers are as well off as possible while the
firm still survives without a subsidy."* (Target $9.10, tolerance ±$0.15.)
`click` — *"Click the region the taxpayer has to fund."* `value` — *"How large is the subsidy?"*

---

## 3. Accessibility architecture

The per-widget keyboard and screen-reader behaviour is specified above. This section states the four
policies those behaviours follow, because getting them right once in the engine is what makes eighteen
widgets accessible rather than one.

**P1 — Native controls are canonical; SVG handles are a second affordance.**
Every `plot.handle({nativeInput:…})` creates a real, **visible** `<input type="range">` (or `number`, or
`select`) in `.wg-ctl`, styled in the site's mono/thin-rule language. That input owns the value. The SVG
handle is `aria-hidden="true"`, `tabindex="-1"`, and simply writes to the same setter on pointer events.
Consequences: keyboard support, screen-reader support, voice control, switch access, and Windows High
Contrast all work with zero widget-specific code, and the value is announced in the platform's own idiom.

**P2 — Exception: when the graph *is* the answer.**
In `click-region`, `place-point`, and `drag-curve` exercise modes the SVG carries real semantics
(`role="button"` / `role="slider"`, `aria-label`, focus ring) *and* the widget renders an equivalent
non-graphical input under a disclosure labelled **"Answer without using the graph"** — a `<select>` of the
named regions, or numeric x/y fields. Both paths report the identical payload, so a keyboard-only or
screen-reader student is graded on the economics, never on the pointing.

**P3 — Three tiers of alternative text, all generated from the same state object.**

| Tier | Mechanism | Content | Updates |
|---|---|---|---|
| Identity | `<title>` | the widget's name | never |
| Description | `<desc>` | `describe(state)` — one sentence naming the curves, the current configuration, and the headline number | on every commit |
| Narration | `aria-live="polite"` div | the **delta**: what just changed and what it implies | debounced 350 ms during drag; immediately on commit |
| Data | `<details>` → `<table>` | `table(state)` — the same numbers as the readouts, as rows | on open and on commit |

The `<details>` table is the important one and is easy to skip. A chart's correct screen-reader
representation is a table; every widget must implement `table(state)`. For W08 that is the
equilibrium-vs-policy comparison already present in the legacy HTML; for W10 it is the cost table itself;
for W12 it is P / q\* / TR / TC / ATC / AVC / profit / shutdown-loss at six prices.

**P4 — Motion, contrast, and target size.**
`prefers-reduced-motion` is queried live (§1.11) and every animated affordance has a stepped equivalent
that is the primary control. All colour-coded distinctions are **doubled by a second channel**: demand
crimson is also always labelled `D`, supply teal is also always labelled `S`, DWL grey is also hatched,
profit vs. loss differs by fill *and* by the word `PROFIT`/`LOSS`. Contrast: the legacy `--demand`
`#c0326b` on `--surface` `#ffffff` is 5.6:1 and `--supply` `#12796b` is 4.9:1 — both pass AA for the 2.4 px
strokes and 11 px mono labels in use; `--ink-faint` `#8a9aa6` (3.0:1) is **restricted to non-essential tick
labels** and never carries a distinction. Every interactive target has a ≥ 44 × 44 CSS px hit area
regardless of its painted size.

---

## 4. Widgets as exercise surfaces

### 4.1 Which widgets grade, and how

| Widget | click | place | drag | value | sort | order |
|---|:--:|:--:|:--:|:--:|:--:|:--:|
| W01 shift/movement | | | ● | | | |
| W02 two-market | ● | | ● | | | ● |
| W03 determinant sorter | | | | | ● | |
| W04 equilibrium sandbox | | | ● | ● | | |
| W05 disequilibrium | | ● | | ● | | |
| W06 area trainer | ● | ● | | ● | | |
| W07 elasticity | ● | ● | | ● | | |
| W08 surplus lab | ● | | ● | ● | | |
| W09 tax wedge | ● | | ● | ● | | |
| W10 cost table | | | | ● | | |
| W11 pull effect | ● | ● | | | | |
| W12 PC firm | ● | | ● | ● | | |
| W13 entry/exit | ● | | ● | ● | | |
| W14 monopoly 3-step | ● | | | ● | | ● |
| W15 mono vs PC | ● | | | ● | | |
| W16 monopolistic comp. | ● | | ● | ● | | |
| W17 externality | ● | | ● | ● | | |
| W18 natural monopoly | ● | | ● | ● | | |

### 4.2 The grader contract

A widget in exercise mode never scores itself and never knows about mastery. It emits one event:

```js
mount.dispatchEvent(new CustomEvent('econ:answer', { bubbles:true, detail:{
  widgetId:  'w08-surplus-lab',
  exerciseId:'m6.dwl2.click-dwl',
  skills:    ['m6.dwl','m6.dwl2','m0.area'],
  mode:      'click',
  raw:       { regionId:'r-transfer', px:[212,148] },
  normalized:{ pick:'transfer' },
  target:    { pick:'dwl' },
  correct:   false,
  band:      'near',          // 'exact' | 'near' | 'far'
  detail:    { misconception:'transfer-vs-destruction' },
  telemetry: { attemptMs:9310, hintsUsed:1, resets:0, usedAltInput:false }
}}));
```

The exercise shell listens once on the lesson container. `skills[]` is what the mastery layer weights;
`detail.misconception` is what routes the follow-up; `telemetry.hintsUsed` is what stops a
fully-hinted success from counting as mastery.

### 4.3 Tolerance rules, per mode

| Mode | Correct when | `near` band | Notes |
|---|---|---|---|
| `click` | picked region id === target id | pick is an enumerated distractor with a registered misconception | never grade on raw pixels |
| `place` | `|Δx| ≤ tol.x && |Δy| ≤ tol.y`; default `tol` = **half a minor gridline** on each axis | within one full minor gridline | reported in data units, never px |
| `drag` | default `gradeOn:'sign'` — direction of the parameter change only | correct sign, magnitude outside `±30%` when `gradeOn:'both'` | sign-only is the default because sign is all the course asks; the feedback says magnitude was not graded |
| `value` | `|a − t| ≤ max(0.01·|t|, tol)` | within `3×` that band | input normalised first: strip `$ , %` and whitespace; accept `1.25` and `1,25`; reject unparseable rather than scoring 0 |
| `sort` | per-card; overall = fraction correct | — | returns the full misfile matrix |
| `order` | exact sequence | one transposition | partial credit by longest correct prefix |

Two policies worth stating explicitly. **Graph reads are graded loosely on purpose** — the course's own
answer to "what is ATC at Q\*?" is *"between $18 and $20"*, so demanding three significant figures off a
picture would be testing the wrong thing. And **`near` is still wrong** — it changes the feedback, not the
score.

### 4.4 Worked solutions

Every widget implements `solve(state) → steps[]`, and the exercise shell's *Show me* button runs
`plot.replay(steps)`:

```js
solve: s => [
  { caption:'Marginal revenue equals marginal cost at Q = 600.',
    state:{ show:['mr','mc','step1'] }, focus:{ x:600 } },
  { caption:'Go UP to the demand curve — not to MC, not to ATC — and read left. P* = $14.',
    state:{ show:['mr','mc','step1','step2'] }, focus:{ x:600, y:14 } },
  { caption:'Now up to ATC at that same quantity: $10. Profit = ($14 − $10) × 600 = $2,400.',
    state:{ show:['all'] }, region:'profit' }
]
```

`plot.replay` advances on click, on `→`, and automatically at 2.4 s intervals **unless** reduced motion is
on, in which case all steps render at once as a numbered static overlay with the captions listed beneath.
This is the Khan-style step-by-step solution, and because each step is a real widget state, the student
can grab the handle at any step and keep exploring from there.

### 4.5 Hint ladders bound to widget state

Hints are authored per exercise but the widget supplies the *dynamic* rung. Example — W12, "at this price,
should the firm operate or shut down?", with the price at $8.00:

1. *Which cost curve does the shutdown rule compare price to?* (static)
2. *Read AVC at the profit-maximising quantity.* → the widget highlights AVC at `q*` and announces `$6.30`.
3. *Price $8.00 is above AVC $6.30. Now compare the two losses.* → the widget reveals the ledger row.
4. Full solution via `solve()`.

`telemetry.hintsUsed` records the rung reached, so the mastery layer can require a hint-free repeat.

---

## 5. Course-fidelity register

The notes are the source of truth *including their idiosyncrasies*, and
`reference/source-corrections.md` must be surfaced rather than fixed away. Where each obligation lives:

| Course fact or error | Surfaced in | How |
|---|---|---|
| Hats: P\*=$10, Q\*=4,000, CS=$16,000, ceiling CS=$20,000, DWL=$8,000 | W08 | exact defaults, not approximations |
| DWL screencast says shortage = "$5,000" — wrong number **and** wrong unit | W08 | permanent amber note; readout says `4,000 units` |
| Barbershop ATC = $8 at Q=80 should be **$7** | W10 | preset computes $7 and prints the reading's own arithmetic |
| Clifford FC=$10 vs pizza-shop FC=$20 must not mix | W10 | preset switch clears the table and raises a guard bar |
| Clifford: "MC is U-shaped because of diminishing returns" (over-compressed) | W11 | curve split into specialisation half / diminishing-returns half |
| Diet Frizzy Cola and the expensive restaurant meal mis-keyed as inelastic | W07 | answer-key card strip shows keyed vs corrected label; the auto-repair control case marked correct |
| McGlasson says "non-income determinants" meaning non-**price** | W01, W03 | correction shown on the determinant list header |
| "Government regulation" in the M4 supply list but not in the canonical six | W03 | dedicated seventh bin, conflict displayed |
| Oil-tax example is hypothetical — oil is actually subsidised | W03 | her aside kept on the card |
| P and Q both came out to 3 — a coincidence | W04 | conditional note when P\* and Q\* coincide |
| Never carry numbers between diagrams | W14, W16 | preset switches clear all readouts |
| Both axes labelled · every curve named D₁/S₂ · written chain required | all plots; W02 enforces | axis labels and curve names are non-optional engine output; W02 will not mark complete without the assembled chain |
| Right = increase, judged on the quantity axis | W01 | shift mode locks the price line |
| Elasticity determinants: exactly four (notes) vs five (course reading adds competitive dynamics) | W03, W07 | fifth card badged as *the reading adds this; the video lists four* |

---

## 6. Build order

**P0 — engine + the four that unlock the most.** `plot.js`, `econ.js`, `widgets/index.js`,
`widgets.css`, then **W12** (PC firm), **W08** (surplus lab), **W14** (monopoly three-step),
**W10** (cost table). These four cover the four hardest modules and exercise every engine feature —
handles, regions, hit-testing, editable tables, area computation, replay. If the engine survives them it
will survive the rest.

**P1 — the conceptual spine.** W01, W04, W05, W07, W06. Cheap once the engine exists; W06 should ship
*before* W08 is assigned, since it is the gate.

**P2 — synthesis and extensions.** W13, W15, W16, W17, W02, W03.

**P3 — capstone and polish.** W18, W09, W11, plus `plot.snapshot()` for print/save.

**Budgets.** Engine ≤ 22 KB minified; each widget ≤ 4 KB; total added payload under 100 KB, still zero
network dependencies. Drag frame budget 4 ms (≈ 45 SVG nodes per plot, path `d` rewritten in place, all
DOM writes batched into one `requestAnimationFrame`). First widget interactive within 120 ms of its
`IntersectionObserver` firing.

**Test checklist per widget.** ① every published number in §2 reproduced by `econ.js` in node, with no
DOM ② tab through every control, operate it, reach the answer, submit — pointer never used ③ VoiceOver on
iOS Safari reads title, description, live delta, and the data table ④ 360 px viewport: no horizontal
scroll, page still scrolls while a finger rests on the plot, all targets ≥ 44 px ⑤ reduced motion on: no
animation, every stepped equivalent present ⑥ JS disabled: the legacy static SVG still renders
⑦ `Plot.areaOf` agrees with the closed-form value to 0.5% for every region.
