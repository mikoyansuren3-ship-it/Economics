/**
 * Number formatting shared across widgets.
 *
 * Lives in one place partly to keep dollar figures consistent, and partly because the
 * offline build concatenates every module into a single scope — two widgets each defining
 * their own `money` helper is a duplicate declaration that breaks the bundle.
 */

/** A whole-dollar figure with thousands separators: 16000 -> "$16,000". */
export function money(n) {
  return `$${Math.round(n).toLocaleString()}`;
}

/** A price, to the cent when it needs it: 6 -> "$6.00". */
export function price(n) {
  return `$${n.toFixed(2)}`;
}

/**
 * A dollar figure that keeps cents only when they exist, and reports a missing value as an
 * em dash rather than "$null" — cost tables have genuinely undefined cells, notably marginal
 * cost on the first row.
 */
export function dollars(n) {
  if (n == null || !Number.isFinite(n)) return '—';
  return `$${Number.isInteger(n) ? n.toLocaleString() : n.toFixed(2)}`;
}

/** A quantity, rounded, with separators. */
export function qty(n) {
  return Math.round(n).toLocaleString();
}
