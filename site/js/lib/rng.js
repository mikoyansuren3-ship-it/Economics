/**
 * Seeded randomness.
 *
 * Everything random in this app is seeded and reproducible: option order, generated
 * question variants, review ordering. Two reasons. First, a student who reloads
 * mid-question must see the same layout, or the app looks broken. Second, a bug in a
 * generated item is only fixable if the seed that produced it can be replayed — which is
 * why the seed travels in the URL.
 */

/** Fast 32-bit PRNG. Returns a function producing floats in [0, 1). */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic 32-bit hash of a string, for deriving a seed from an id. */
export function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Seed for a specific rendering of a specific item.
 *
 * `attempt` is included so a student who retries an item after getting it wrong does not
 * see the identical option order — that would let them answer from position memory rather
 * than from the economics.
 */
export function itemSeed(itemId, attempt = 0) {
  return hashString(`${itemId}#${attempt}`);
}

/** Fisher-Yates over a copy, driven by a supplied rng. */
export function shuffle(list, rng) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Shuffle an option list and report where each option landed.
 *
 * The legacy bank stored a `correctIndex` and rendered options in array order, which put
 * the correct answer at B in 84.9% of 392 questions — answering B blindly scored 84.9%.
 * Correctness here is a property of the option object, so there is no positional field
 * that can drift into a tell.
 */
export function shuffleOptions(options, seed) {
  const rng = mulberry32(seed);
  return shuffle(options, rng);
}

/** Pick one element, seeded. */
export function pick(list, rng) {
  return list[Math.floor(rng() * list.length)];
}

/** Integer in [min, max], seeded and inclusive. */
export function intBetween(min, max, rng) {
  return min + Math.floor(rng() * (max - min + 1));
}
