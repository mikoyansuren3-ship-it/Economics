/**
 * The SVG plot engine.
 *
 * Knows nothing about economics. Widgets are the only place this and econ.js meet.
 *
 * Three decisions shape the whole file:
 *
 * 1. **Curves are declared by their maths, never as path strings.** A widget says
 *    "P = 18 - 0.002Q" and the engine works out where that line enters and leaves the
 *    plot box. Nothing has to be re-authored when a slider moves.
 *
 * 2. **Every shaded area reports its own value, computed from its own vertices.** A
 *    widget prints `region.value`, never a separately-coded formula, so the picture and
 *    the number cannot drift apart.
 *
 * 3. **Numbers live in HTML, not in SVG text.** SVG text doesn't reflow, ignores the
 *    reader's font-size preference, and is second-class for screen readers. The graph
 *    carries axis labels and curve names; every figure goes in a <dl> beside it.
 */

import { areaOf } from '../lib/geometry.js';

const NS = 'http://www.w3.org/2000/svg';

/** Fixed paint order. A region can never cover a curve, a handle is always on top. */
const LAYERS = ['grid', 'region', 'curve', 'guide', 'marker', 'label', 'handle', 'hit'];

let uid = 0;

function el(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    node.setAttribute(k, String(v));
  }
  return node;
}

function makeScale(dMin, dMax, pMin, pMax) {
  const m = (pMax - pMin) / (dMax - dMin);
  const f = (v) => pMin + (v - dMin) * m;
  f.inv = (p) => dMin + (p - pMin) / m;
  f.m = m;
  f.dom = [dMin, dMax];
  f.range = [pMin, pMax];
  return f;
}

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

/* ========================================================================= */

export function createPlot(mount, config) {
  const {
    id = `plot-${++uid}`,
    title = '',
    size = [480, 320],
    pad = { l: 56, r: 30, t: 22, b: 46 },
    x, y,
    grid = true,
    emphasize = {},
    a11y = {},
    caption = null,
  } = config;

  const [W, H] = size;

  const root = document.createElement('div');
  root.className = 'wg';
  root.id = id;

  const figure = document.createElement('figure');
  figure.className = 'wg-plot';

  const svg = el('svg', {
    viewBox: `0 0 ${W} ${H}`,
    role: a11y.role ?? 'img',
    'aria-labelledby': `${id}-t`,
    'aria-describedby': `${id}-d`,
    preserveAspectRatio: 'xMidYMid meet',
  });

  const titleEl = el('title', { id: `${id}-t` });
  titleEl.textContent = title;
  const descEl = el('desc', { id: `${id}-d` });
  svg.append(titleEl, descEl);

  const defs = el('defs');
  const clip = el('clipPath', { id: `${id}-clip` });
  clip.appendChild(el('rect', {
    x: pad.l, y: pad.t, width: W - pad.l - pad.r, height: H - pad.t - pad.b,
  }));
  defs.appendChild(clip);
  svg.appendChild(defs);

  const layers = {};
  for (const name of LAYERS) {
    layers[name] = el('g', { 'data-layer': name });
    svg.appendChild(layers[name]);
  }

  figure.appendChild(svg);
  if (caption) {
    const cap = document.createElement('figcaption');
    cap.textContent = caption;
    figure.appendChild(cap);
  }

  const controls = document.createElement('div');
  controls.className = 'wg-ctl';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Controls');

  const readout = document.createElement('dl');
  readout.className = 'wg-read';
  readout.setAttribute('aria-label', 'Readings');

  const live = document.createElement('div');
  live.className = 'wg-live sr-only';
  live.setAttribute('aria-live', 'polite');
  live.setAttribute('aria-atomic', 'true');

  root.append(figure, controls, readout, live);
  mount.appendChild(root);

  const sx = makeScale(x.min, x.max, pad.l, W - pad.r);
  const sy = makeScale(y.min, y.max, H - pad.b, pad.t);

  const plot = {
    id, svg, root, controls, readout, layers,
    sx, sy, W, H, pad, config,
    cssScale: 1,
    _lines: new Map(),
    _regions: new Map(),
    _handles: new Map(),
    _compact: false,
  };

  plot.layer = (name) => layers[name];

  /** Convert CSS pixels to viewBox units, so a 44px touch target stays 44px. */
  plot.px = (n) => n / (plot.cssScale || 1);

  plot.pointer = (evt) => {
    const m = svg.getScreenCTM();
    if (!m) return null;
    const pt = new DOMPoint(evt.clientX, evt.clientY).matrixTransform(m.inverse());
    return { x: sx.inv(pt.x), y: sy.inv(pt.y), px: pt.x, py: pt.y };
  };

  /* --------------------------------------------------------------- axes -- */

  function drawAxes() {
    const g = layers.grid;
    g.replaceChildren();

    const xTicks = (plot._compact && x.ticksCompact) ? x.ticksCompact : (x.ticks ?? []);
    const yTicks = (plot._compact && y.ticksCompact) ? y.ticksCompact : (y.ticks ?? []);

    if (grid) {
      for (const t of yTicks) {
        if (t === y.min) continue;
        g.appendChild(el('path', {
          class: emphasize.y?.includes(t) ? 'gl gl-em' : 'gl',
          d: `M${pad.l} ${sy(t)}H${W - pad.r}`,
        }));
      }
      for (const t of xTicks) {
        if (t === x.min) continue;
        g.appendChild(el('path', {
          class: emphasize.x?.includes(t) ? 'gl gl-em' : 'gl',
          d: `M${sx(t)} ${pad.t}V${H - pad.b}`,
        }));
      }
    }

    // Axis lines last, so they sit over the gridlines.
    g.appendChild(el('path', {
      class: 'ax',
      d: `M${pad.l} ${pad.t}V${H - pad.b}H${W - pad.r}`,
    }));

    for (const t of yTicks) {
      const label = el('text', {
        class: 'lbl sm', x: pad.l - 7, y: sy(t) + 3.5, 'text-anchor': 'end',
      });
      label.textContent = y.fmt ? y.fmt(t) : String(t);
      g.appendChild(label);
    }
    for (const t of xTicks) {
      const label = el('text', {
        class: 'lbl sm', x: sx(t), y: H - pad.b + 16, 'text-anchor': 'middle',
      });
      label.textContent = x.fmt ? x.fmt(t) : String(t);
      g.appendChild(label);
    }

    if (x.label) {
      const t = el('text', { class: 'axname', x: pad.l, y: H - 6 });
      t.textContent = `${x.label} →`;
      g.appendChild(t);
    }
    if (y.label) {
      const t = el('text', { class: 'axname', x: 4, y: pad.t - 8 });
      t.textContent = `${y.label} ↑`;
      g.appendChild(t);
    }
  }

  /* -------------------------------------------------------------- lines -- */

  /**
   * Clip a straight line to the plot box analytically rather than with a clipPath, so the
   * end label can be placed on the real visible endpoint.
   */
  function segmentInBox(fn) {
    const [x0, x1] = [x.min, x.max];
    const candidates = [];

    const push = (qq) => {
      if (qq < x0 - 1e-9 || qq > x1 + 1e-9) return;
      const p = fn(qq);
      if (p >= y.min - 1e-9 && p <= y.max + 1e-9) candidates.push([clamp(qq, x0, x1), p]);
    };

    push(x0);
    push(x1);
    // Where the line crosses the top and bottom edges.
    for (const edge of [y.min, y.max]) {
      const p0 = fn(x0);
      const p1 = fn(x1);
      if ((p0 - edge) * (p1 - edge) <= 0 && p0 !== p1) {
        push(x0 + ((edge - p0) / (p1 - p0)) * (x1 - x0));
      }
    }

    if (candidates.length < 2) return null;
    candidates.sort((a, b) => a[0] - b[0]);
    return [candidates[0], candidates[candidates.length - 1]];
  }

  function samplePath(points) {
    return points.map(([q, p], i) => `${i ? 'L' : 'M'}${sx(q).toFixed(2)} ${sy(p).toFixed(2)}`).join(' ');
  }

  function stepPath(points) {
    let d = '';
    points.forEach(([q, p], i) => {
      if (i === 0) { d += `M${sx(q).toFixed(2)} ${sy(p).toFixed(2)}`; return; }
      const [, prevP] = points[i - 1];
      d += `L${sx(q).toFixed(2)} ${sy(prevP).toFixed(2)}L${sx(q).toFixed(2)} ${sy(p).toFixed(2)}`;
    });
    return d;
  }

  /** Points for a curve spec, in data space. */
  function pointsFor(spec) {
    if (spec.kind === 'points') return spec.pts;

    if (spec.kind === 'linear') {
      const sign = spec.sign === '+' ? 1 : -1;
      const fn = (q) => spec.a + sign * spec.b * q;
      const seg = segmentInBox(fn);
      return seg ?? [];
    }

    const f = spec.kind === 'cost'
      ? (q) => spec.model[spec.of](q)
      : spec.f;

    const n = spec.samples ?? 96;
    const from = spec.domain?.[0] ?? Math.max(x.min, spec.kind === 'cost' ? (x.max - x.min) / n : x.min);
    const to = spec.domain?.[1] ?? x.max;
    const out = [];
    for (let i = 0; i <= n; i++) {
      const q = from + ((to - from) * i) / n;
      const p = f(q);
      if (p == null || !Number.isFinite(p)) continue;
      // Keep one point beyond the top edge so the curve exits cleanly rather than stopping short.
      if (p > y.max * 1.6) continue;
      out.push([q, p]);
    }
    return out;
  }

  plot.line = (spec) => {
    const path = el('path', {
      class: `cv cv-${spec.role ?? 'neutral'}${spec.variant ? ` cv-${spec.variant}` : ''}`,
      'data-curve': spec.id,
      'clip-path': `url(#${id}-clip)`,
      fill: 'none',
    });
    if (spec.tone) path.setAttribute('data-tone', spec.tone);
    layers.curve.appendChild(path);

    let labelEl = null;
    if (spec.label) {
      labelEl = el('text', { class: `lbl cv-label cv-${spec.role ?? 'neutral'}` });
      labelEl.textContent = spec.label;
      layers.label.appendChild(labelEl);
    }

    const api = {
      spec,
      el: path,
      points: [],

      update(patch = {}) {
        Object.assign(api.spec, patch);
        const pts = pointsFor(api.spec);
        api.points = pts;
        path.setAttribute('d', pts.length
          ? (api.spec.step ? stepPath(pts) : samplePath(pts))
          : '');

        if (labelEl && pts.length) {
          // The name is part of the answer, not decoration: a shift is graded on the curve
          // being renamed D1 -> D2, so an updated label has to reach the DOM.
          if (api.spec.label != null && labelEl.textContent !== api.spec.label) {
            labelEl.textContent = api.spec.label;
          }
          const anchorAt = api.spec.labelAt === 'start' ? 0 : pts.length - 1;
          const [q, p] = pts[anchorAt];
          const atEnd = anchorAt !== 0;
          labelEl.setAttribute('x', clamp(sx(q) + (atEnd ? 6 : -6), 4, W - 4));
          labelEl.setAttribute('y', clamp(sy(p) + 4, pad.t + 6, H - pad.b));
          labelEl.setAttribute('text-anchor', atEnd ? 'start' : 'end');
        }
        return api;
      },

      /** Price at a quantity, from the declared maths — not read off the path. */
      at(q) {
        if (api.spec.kind === 'linear') {
          const sign = api.spec.sign === '+' ? 1 : -1;
          return api.spec.a + sign * api.spec.b * q;
        }
        if (api.spec.kind === 'cost') return api.spec.model[api.spec.of](q);
        if (api.spec.kind === 'fn') return api.spec.f(q);
        const hit = api.spec.pts.find(([qq]) => qq === q);
        return hit ? hit[1] : null;
      },

      invert(p) {
        if (api.spec.kind !== 'linear') return null;
        const sign = api.spec.sign === '+' ? 1 : -1;
        return (p - api.spec.a) / (sign * api.spec.b);
      },

      remove() {
        path.remove();
        labelEl?.remove();
        plot._lines.delete(spec.id);
      },
    };

    plot._lines.set(spec.id, api);
    return api.update();
  };

  plot.getLine = (lineId) => plot._lines.get(lineId);

  /* ------------------------------------------------------------ regions -- */

  function boundFn(bound) {
    if (typeof bound === 'number') return () => bound;
    if (typeof bound === 'function') return bound;
    const line = plot._lines.get(bound);
    if (!line) throw new Error(`region references unknown curve: ${bound}`);
    return (q) => line.at(q);
  }

  plot.region = (spec) => {
    const shape = el('path', {
      class: `rg rg-${spec.role ?? 'neutral'}${spec.hatch ? ' rg-hatch' : ''}`,
      'data-region': spec.id,
      'clip-path': `url(#${id}-clip)`,
    });
    layers.region.appendChild(shape);

    let labelEl = null;
    if (spec.label) {
      labelEl = el('text', { class: 'lbl rg-label', 'text-anchor': 'middle' });
      labelEl.textContent = spec.label.text;
      layers.label.appendChild(labelEl);
    }

    const api = {
      spec, el: shape, value: 0, vertices: [],

      update(patch = {}) {
        Object.assign(api.spec, patch);
        const s = api.spec;

        let verts;
        if (s.kind === 'polygon') {
          verts = s.points;
        } else {
          const upper = boundFn(s.upper);
          const lower = boundFn(s.lower);
          const linear = typeof s.upper !== 'function' && typeof s.lower !== 'function'
            && [s.upper, s.lower].every((b) => typeof b === 'number' || plot._lines.get(b)?.spec.kind === 'linear');

          const n = linear ? 1 : 48;
          const top = [];
          const bottom = [];
          for (let i = 0; i <= n; i++) {
            const q = s.from + ((s.to - s.from) * i) / n;
            top.push([q, upper(q)]);
            bottom.push([q, lower(q)]);
          }
          verts = [...top, ...bottom.reverse()];
        }

        api.vertices = verts;
        api.value = areaOf(verts);
        shape.setAttribute('d', verts.length
          ? `${samplePath(verts)}Z`
          : '');

        if (labelEl) {
          // An emptied region must take its label with it, or a stale "DWL" hangs over a
          // diagram that no longer has one.
          labelEl.style.display = verts.length ? '' : 'none';
          if (verts.length) {
            const cx = verts.reduce((s2, v) => s2 + v[0], 0) / verts.length;
            const cy = verts.reduce((s2, v) => s2 + v[1], 0) / verts.length;
            labelEl.setAttribute('x', sx(cx));
            labelEl.setAttribute('y', sy(cy) + 4);
          }
        }
        return api;
      },

      remove() {
        shape.remove();
        labelEl?.remove();
        plot._regions.delete(spec.id);
      },
    };

    plot._regions.set(spec.id, api);
    return api.update();
  };

  plot.getRegion = (regionId) => plot._regions.get(regionId);

  /* ------------------------------------------------------- guides, marks -- */

  plot.guide = (spec) => {
    const g = el('path', { class: `gd${spec.dash === false ? '' : ' gd-dash'}` });
    const parts = [];
    if (spec.x != null && spec.y != null) {
      parts.push(`M${sx(spec.x)} ${sy(spec.y)}H${pad.l}`);
      parts.push(`M${sx(spec.x)} ${sy(spec.y)}V${H - pad.b}`);
    } else if (spec.x != null) {
      parts.push(`M${sx(spec.x)} ${pad.t}V${H - pad.b}`);
    } else if (spec.y != null) {
      parts.push(`M${pad.l} ${sy(spec.y)}H${W - pad.r}`);
    }
    g.setAttribute('d', parts.join(''));
    layers.guide.appendChild(g);
    return {
      el: g,
      update(next) {
        const p = [];
        if (next.x != null && next.y != null) {
          p.push(`M${sx(next.x)} ${sy(next.y)}H${pad.l}`);
          p.push(`M${sx(next.x)} ${sy(next.y)}V${H - pad.b}`);
        } else if (next.x != null) p.push(`M${sx(next.x)} ${pad.t}V${H - pad.b}`);
        else if (next.y != null) p.push(`M${pad.l} ${sy(next.y)}H${W - pad.r}`);
        g.setAttribute('d', p.join(''));
      },
      remove: () => g.remove(),
    };
  };

  plot.point = (spec) => {
    const c = el('circle', {
      class: `pt${spec.tone ? ` pt-${spec.tone}` : ''}`,
      cx: sx(spec.x), cy: sy(spec.y), r: spec.r ?? 4,
    });
    layers.marker.appendChild(c);

    let labelEl = null;
    if (spec.label) {
      labelEl = el('text', { class: 'lbl pt-label', x: sx(spec.x) + 8, y: sy(spec.y) - 6 });
      labelEl.textContent = spec.label;
      layers.label.appendChild(labelEl);
    }

    return {
      el: c,
      update(next) {
        c.setAttribute('cx', sx(next.x));
        c.setAttribute('cy', sy(next.y));
        if (labelEl) {
          labelEl.setAttribute('x', sx(next.x) + 8);
          labelEl.setAttribute('y', sy(next.y) - 6);
        }
      },
      remove() { c.remove(); labelEl?.remove(); },
    };
  };

  plot.axisMark = (spec) => {
    const t = el('text', {
      class: 'lbl axis-mark',
      x: spec.axis === 'y' ? pad.l - 9 : sx(spec.at),
      y: spec.axis === 'y' ? sy(spec.at) + 4 : H - pad.b + 30,
      'text-anchor': spec.axis === 'y' ? 'end' : 'middle',
    });
    t.textContent = spec.text;
    layers.label.appendChild(t);
    return {
      el: t,
      update(next) {
        if (spec.axis === 'y') t.setAttribute('y', sy(next.at) + 4);
        else t.setAttribute('x', sx(next.at));
        if (next.text != null) t.textContent = next.text;
      },
      remove: () => t.remove(),
    };
  };

  /* ------------------------------------------------------------ handles -- */

  /**
   * A draggable handle.
   *
   * Always paired with a real <input type="range"> in the controls strip. The range input
   * is the canonical control — it is what keyboard and screen-reader users drive, and it
   * keeps the SVG from having to reimplement a slider's accessibility semantics.
   */
  plot.handle = (spec) => {
    const state = { value: spec.value };

    const group = el('g', { class: `hd hd-${spec.role ?? 'neutral'}`, 'data-handle': spec.id });
    const bar = el('path', { class: 'hd-bar' });
    const pillW = 30;
    const pillH = 18;
    const pill = el('rect', {
      class: 'hd-pill', width: pillW, height: pillH, rx: 4,
    });
    const grips = el('path', { class: 'hd-grip' });
    const hit = el('rect', { class: 'hd-hit', fill: 'transparent' });
    group.append(bar, pill, grips, hit);
    layers.handle.appendChild(group);

    let input = null;
    if (spec.nativeInput) {
      const wrap = document.createElement('label');
      wrap.className = 'wg-slider';

      const name = document.createElement('span');
      name.className = 'wg-slider-name';
      name.textContent = spec.nativeInput.label;

      input = document.createElement('input');
      input.type = 'range';
      input.min = String(spec.min);
      input.max = String(spec.max);
      input.step = String(spec.step ?? 1);
      input.value = String(spec.value);
      input.setAttribute('aria-label', spec.nativeInput.label);

      const out = document.createElement('output');
      out.className = 'wg-slider-out';
      out.textContent = spec.readout ? spec.readout(spec.value) : String(spec.value);

      input.addEventListener('input', () => {
        set(parseFloat(input.value), { fromInput: true });
      });
      input.addEventListener('change', () => spec.onCommit?.(state.value));

      wrap.append(name, input, out);
      (spec.nativeInput.mount === '.wg-ctl' ? controls : root.querySelector(spec.nativeInput.mount))
        .appendChild(wrap);

      spec._out = out;
    }

    function render() {
      const v = state.value;
      const isY = spec.axis === 'y';
      const p = isY ? sy(v) : sx(v);

      if (isY) {
        bar.setAttribute('d', `M${pad.l} ${p}H${W - pad.r}`);
        pill.setAttribute('x', W - pad.r - pillW / 2);
        pill.setAttribute('y', p - pillH / 2);
        grips.setAttribute('d',
          [-4, 0, 4].map((o) => `M${W - pad.r - 6} ${p + o}h12`).join(''));
        const hitSize = plot.px(44);
        hit.setAttribute('x', W - pad.r - hitSize / 2);
        hit.setAttribute('y', p - hitSize / 2);
        hit.setAttribute('width', hitSize);
        hit.setAttribute('height', hitSize);
      } else {
        bar.setAttribute('d', `M${p} ${pad.t}V${H - pad.b}`);
        pill.setAttribute('x', p - pillW / 2);
        pill.setAttribute('y', pad.t - pillH - 2);
        grips.setAttribute('d',
          [-4, 0, 4].map((o) => `M${p + o} ${pad.t - pillH + 2}v10`).join(''));
        const hitSize = plot.px(44);
        hit.setAttribute('x', p - hitSize / 2);
        hit.setAttribute('y', pad.t - pillH - hitSize / 2);
        hit.setAttribute('width', hitSize);
        hit.setAttribute('height', hitSize);
      }
    }

    function set(raw, { fromInput = false, commit = false } = {}) {
      let v = clamp(raw, spec.min, spec.max);

      if (spec.step) v = Math.round(v / spec.step) * spec.step;

      // Magnetic snap points, measured in CSS pixels so the feel is scale-independent.
      if (spec.snap?.length) {
        const scale = spec.axis === 'y' ? sy : sx;
        for (const s of spec.snap) {
          if (Math.abs(scale(v) - scale(s)) <= plot.px(spec.snapPx ?? 7)) { v = s; break; }
        }
      }

      if (v === state.value) return;
      state.value = v;
      render();
      if (input && !fromInput) input.value = String(v);
      if (spec._out) spec._out.textContent = spec.readout ? spec.readout(v) : String(v);
      spec.onInput?.(v);
      if (commit) spec.onCommit?.(v);
    }

    // touch-action is scoped to the handle, never the SVG: putting it on the SVG traps
    // the page scroll on iOS and makes the whole page feel broken.
    hit.style.touchAction = 'none';
    hit.style.cursor = spec.axis === 'y' ? 'ns-resize' : 'ew-resize';

    hit.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      hit.setPointerCapture(event.pointerId);
      svg.classList.add('is-dragging');
    });
    hit.addEventListener('pointermove', (event) => {
      if (!hit.hasPointerCapture(event.pointerId)) return;
      const p = plot.pointer(event);
      if (p) set(spec.axis === 'y' ? p.y : p.x);
    });
    const endDrag = (event) => {
      if (!hit.hasPointerCapture?.(event.pointerId)) return;
      hit.releasePointerCapture(event.pointerId);
      svg.classList.remove('is-dragging');
      spec.onCommit?.(state.value);
    };
    hit.addEventListener('pointerup', endDrag);
    hit.addEventListener('pointercancel', endDrag);

    render();

    const api = {
      spec,
      get value() { return state.value; },
      set: (v) => set(v, { commit: true }),
      render,
      remove() { group.remove(); plot._handles.delete(spec.id); },
    };
    plot._handles.set(spec.id, api);
    return api;
  };

  /* ------------------------------------------------------------ hit areas -- */

  /**
   * A pickable region, for click-the-graph exercises.
   *
   * Thin shapes get a fat transparent stroke so they are tappable without changing what
   * they look like.
   */
  plot.hit = (spec) => {
    const source = spec.from?.startsWith('region:')
      ? plot._regions.get(spec.from.slice(7))
      : null;
    const verts = spec.points ?? source?.vertices ?? [];

    const shape = el('path', {
      class: 'ht',
      'data-hit': spec.id,
      d: verts.length ? `${samplePath(verts)}Z` : '',
      role: 'button',
      tabindex: '0',
      'aria-label': spec.label,
      fill: 'transparent',
      stroke: 'transparent',
      'stroke-width': plot.px(24),
      'pointer-events': 'all',
    });

    const pick = (event) => { spec.onPick?.(spec.id, event); };
    shape.addEventListener('click', pick);
    shape.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pick(event); }
    });

    layers.hit.appendChild(shape);
    return {
      el: shape,
      setState(name) { shape.setAttribute('data-state', name); },
      update(points) { shape.setAttribute('d', points.length ? `${samplePath(points)}Z` : ''); },
      remove: () => shape.remove(),
    };
  };

  /* ------------------------------------------------------------- output -- */

  /** Write the readings list. Numbers live here, not in the SVG. */
  plot.setReadout = (entries) => {
    readout.replaceChildren();
    for (const [label, value] of Object.entries(entries)) {
      if (value == null) continue;
      const pair = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      if (typeof value === 'object' && value.text != null) {
        dd.textContent = value.text;
        if (value.tone) dd.dataset.tone = value.tone;
      } else {
        dd.textContent = String(value);
      }
      pair.append(dt, dd);
      readout.appendChild(pair);
    }
  };

  let announceTimer = null;
  plot.announce = (message) => {
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => { live.textContent = message; }, 350);
  };

  /** Regenerate the SVG's description; called whenever state changes. */
  plot.describe = (text) => { descEl.textContent = text; };

  plot.snapshot = () => new XMLSerializer().serializeToString(svg);

  plot.destroy = () => {
    observer?.disconnect();
    root.remove();
  };

  /* ---------------------------------------------------------- responsive -- */

  // Below ~520 CSS px the full tick set collides, and handles need to grow to stay
  // tappable. Both are driven off measured width rather than a media query, because a
  // widget can also sit in a narrow column on a wide screen.
  let observer = null;
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect?.width ?? W;
      plot.cssScale = width / W;
      const compact = width < 520;
      if (compact !== plot._compact) {
        plot._compact = compact;
        drawAxes();
      }
      for (const handle of plot._handles.values()) handle.render();
    });
    observer.observe(svg);
  }

  drawAxes();
  plot.redrawAxes = drawAxes;

  if (a11y.summary) plot.describe(a11y.summary());

  return plot;
}
