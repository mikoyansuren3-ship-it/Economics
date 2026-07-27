/**
 * Mastery ring.
 *
 * Adjacent mastery tiers are not distinguishable by colour alone — the contrast between
 * neighbouring violets is about 1.4:1, nowhere near the 3:1 you would want. So the tier is
 * carried primarily by ring geometry (0, 90, 180, 360 degrees of stroke, filled only at
 * mastered) and always has a text label or aria-label. Colour is the third channel.
 */

import { h } from './dom.js';
import { STATE, STATE_NAME } from '../core/mastery.js';

const SWEEP = [0, 0.25, 0.5, 0.75, 1];
const TONE = ['empty', 'attempted', 'familiar', 'proficient', 'mastered'];

export function masteryRing(stateCode, { size = 20, title = null } = {}) {
  const r = (size - 3) / 2;
  const c = size / 2;
  const circumference = 2 * Math.PI * r;
  const filled = SWEEP[stateCode] * circumference;
  const label = title ? `${title}: ${STATE_NAME[stateCode]}` : STATE_NAME[stateCode];

  return h('svg.ring', {
    viewBox: `0 0 ${size} ${size}`, width: size, height: size,
    'data-state': TONE[stateCode],
    role: 'img', 'aria-label': label,
  },
  h('circle.ring-track', { cx: c, cy: c, r, fill: 'none', 'stroke-width': 2.4 }),
  stateCode === STATE.MASTERED
    ? h('circle.ring-fill-solid', { cx: c, cy: c, r: r + 1.2 })
    : h('circle.ring-arc', {
      cx: c, cy: c, r, fill: 'none', 'stroke-width': 2.6,
      'stroke-dasharray': `${filled} ${circumference}`,
      'stroke-linecap': 'round',
      transform: `rotate(-90 ${c} ${c})`,
    }),
  stateCode === STATE.MASTERED
    ? h('path.ring-tick', {
      d: `M${c - r * 0.45} ${c} l${r * 0.32} ${r * 0.34} l${r * 0.62} -${r * 0.66}`,
      fill: 'none', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    })
    : null);
}

/** A labelled progress bar. The number is always present — the bar is never the only channel. */
export function meter(percent, { label = null, tone = 'ink' } = {}) {
  const pct = Math.max(0, Math.min(100, Math.round(percent)));
  return h('div.meter', { 'data-tone': tone },
    label ? h('span.meter-label', label) : null,
    h('div.meter-track', {
      role: 'progressbar',
      'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100,
      'aria-label': label ?? 'Progress',
    },
    h('div.meter-fill', { style: { width: `${pct}%` } })),
    h('span.meter-pct', `${pct}%`));
}

export { STATE_NAME };
