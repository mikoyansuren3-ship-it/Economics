/**
 * Minimal DOM construction.
 *
 * `h()` builds real DOM nodes, not a virtual tree. Views here are 200-400 nodes and are
 * swapped wholesale on navigation, so diffing would cost more than it saves. The one thing
 * this buys over innerHTML is that text is set via textContent, so there is no escaping
 * surface to get wrong.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

const SVG_TAGS = new Set([
  'svg', 'g', 'path', 'circle', 'rect', 'line', 'text', 'tspan', 'polyline', 'polygon',
  'ellipse', 'defs', 'marker', 'clipPath', 'use', 'title', 'desc', 'foreignObject',
]);

/** Properties that must be assigned rather than set as attributes. */
const PROPS = new Set(['value', 'checked', 'disabled', 'selected', 'indeterminate']);

/**
 * h('div.card', {...attrs}, ...children)
 *
 * The tag accepts an emmet-ish shorthand: `button.choice.is-on#pick-3`. Attributes whose
 * key starts with `on` and whose value is a function become listeners. `null`, `undefined`
 * and `false` children are skipped so conditionals can be written inline.
 */
export function h(spec, attrs, ...children) {
  const { tag, id, classes } = parseSpec(spec);
  const svg = SVG_TAGS.has(tag);
  const el = svg ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);

  if (id) el.id = id;
  if (classes.length) {
    if (svg) el.setAttribute('class', classes.join(' '));
    else el.className = classes.join(' ');
  }

  if (attrs && !isChild(attrs)) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null || value === false) continue;

      if (key.startsWith('on') && typeof value === 'function') {
        el.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === 'class' || key === 'className') {
        const extra = String(value).trim();
        if (extra) el.setAttribute('class', [...classes, extra].join(' '));
      } else if (key === 'style' && typeof value === 'object') {
        Object.assign(el.style, value);
      } else if (key === 'dataset') {
        Object.assign(el.dataset, value);
      } else if (!svg && PROPS.has(key)) {
        el[key] = value;
      } else {
        el.setAttribute(key, value === true ? '' : String(value));
      }
    }
  } else if (attrs != null) {
    children.unshift(attrs);
  }

  append(el, children);
  return el;
}

function isChild(v) {
  return typeof v === 'string' || typeof v === 'number' || Array.isArray(v) || v instanceof Node;
}

function parseSpec(spec) {
  if (typeof spec !== 'string') throw new TypeError('h() expects a tag string');
  const classes = [];
  let id = '';
  const tag = spec.replace(/[.#][^.#]+/g, (token) => {
    if (token[0] === '.') classes.push(token.slice(1));
    else id = token.slice(1);
    return '';
  }) || 'div';
  return { tag, id, classes };
}

function append(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false || child === true) continue;
    el.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

/** Replace a container's contents in one shot. */
export function mount(container, ...children) {
  container.replaceChildren();
  append(container, children);
  return container;
}

export function clear(el) {
  el.replaceChildren();
  return el;
}

/**
 * Event delegation. One listener on a root beats hundreds on individual choice buttons,
 * and it keeps working when a view re-renders under it.
 */
export function delegate(root, eventName, selector, handler) {
  const listener = (event) => {
    const match = event.target.closest(selector);
    if (match && root.contains(match)) handler(event, match);
  };
  root.addEventListener(eventName, listener);
  return () => root.removeEventListener(eventName, listener);
}

/** Announce a message to screen readers without moving focus. */
export function announce(message, politeness = 'polite') {
  let region = document.getElementById(`sr-live-${politeness}`);
  if (!region) {
    region = h('div', {
      id: `sr-live-${politeness}`,
      class: 'sr-only',
      'aria-live': politeness,
      'aria-atomic': 'true',
    });
    document.body.appendChild(region);
  }
  // Clearing first forces a re-announcement when the same string repeats.
  region.textContent = '';
  requestAnimationFrame(() => { region.textContent = message; });
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
