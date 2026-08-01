/**
 * The grader.
 *
 * Pure: no DOM, no globals, no randomness, no clock. This is the highest-risk code in the
 * app — a grader bug tells a student they are wrong when they are right — so it is kept
 * trivially testable in plain Node.
 *
 * Every type returns the same verdict shape:
 *
 *   { correct, credit, feedback, expected, given, parts? }
 *
 * `credit` is 0..1 and exists for partially-correct multi-part and multi-select answers;
 * the mastery engine treats anything below 1 as incorrect for state purposes but the UI
 * can still show what was right.
 */

/** Numbers may be typed with $, %, commas, or spaces. Strip them before comparing. */
export function parseNumeric(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;
  if (typeof raw !== 'string') return null;

  const cleaned = raw.trim()
    .replace(/[$,\s]/g, '')
    .replace(/%$/, '')
    .replace(/^\((.*)\)$/, '-$1');   // accounting-style negatives

  if (cleaned === '' || cleaned === '-' || cleaned === '.') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function withinTolerance(value, target, tolerance = 0) {
  if (tolerance === 0) return value === target;
  return Math.abs(value - target) <= tolerance + 1e-9;
}

/* ------------------------------------------------------------------ types -- */

function gradeChoice(item, response) {
  const options = item.payload.options;
  const chosen = options.find((o) => o.id === response);
  const answer = options.find((o) => o.correct);

  if (!chosen) return miss(answer);

  return {
    correct: !!chosen.correct,
    credit: chosen.correct ? 1 : 0,
    feedback: chosen.correct ? null : (chosen.feedback ?? null),
    expected: answer?.id ?? null,
    given: chosen.id,
  };
}

/**
 * Multi-select is scored strictly — all correct options and no incorrect ones — but reports
 * partial credit so the UI can say "you found 2 of 3" rather than a bare "wrong".
 */
function gradeMulti(item, response) {
  const options = item.payload.options;
  const picked = new Set(Array.isArray(response) ? response : []);
  const wanted = new Set(options.filter((o) => o.correct).map((o) => o.id));

  let hits = 0;
  let falsePositives = 0;
  for (const o of options) {
    if (picked.has(o.id)) (o.correct ? hits++ : falsePositives++);
  }

  const correct = hits === wanted.size && falsePositives === 0;
  const credit = wanted.size === 0 ? 0
    : Math.max(0, (hits - falsePositives) / wanted.size);

  const wrongPicks = options.filter((o) => picked.has(o.id) && !o.correct && o.feedback);

  return {
    correct,
    credit: correct ? 1 : Math.min(credit, 0.99),
    feedback: wrongPicks[0]?.feedback ?? null,
    expected: [...wanted],
    given: [...picked],
    detail: { hits, missed: wanted.size - hits, falsePositives, needed: wanted.size },
  };
}

/**
 * Numeric entry. `tolerance` is absolute and defaults to exact; items that want a
 * percentage tolerance state it explicitly as a number.
 */
function gradeNumeric(item, response) {
  const { answer, tolerance = 0, alternates = [] } = item.payload;
  const value = parseNumeric(response);

  if (value == null) {
    return {
      correct: false, credit: 0, expected: answer, given: null,
      feedback: 'Enter a number — digits only, or with a $ or % if it helps.',
      unparsed: true,
    };
  }

  if (withinTolerance(value, answer, tolerance)) {
    return { correct: true, credit: 1, feedback: null, expected: answer, given: value };
  }

  // A near-miss list lets a generator attach the specific student error that produced it.
  for (const alt of alternates) {
    if (withinTolerance(value, alt.value, alt.tolerance ?? tolerance)) {
      return {
        correct: !!alt.accept,
        credit: alt.accept ? 1 : 0,
        feedback: alt.feedback ?? null,
        expected: answer,
        given: value,
        matchedAlternate: alt.tag ?? null,
      };
    }
  }

  return { correct: false, credit: 0, feedback: null, expected: answer, given: value };
}

/** Cloze / dropdown-in-sentence: every slot must be right. */
function gradeCloze(item, response) {
  const slots = item.payload.slots;
  const given = response ?? {};
  const parts = slots.map((slot) => {
    const picked = given[slot.n];
    const option = slot.options.find((o) => o.id === picked);
    return {
      n: slot.n,
      correct: !!option?.correct,
      given: picked ?? null,
      expected: slot.options.find((o) => o.correct)?.id ?? null,
      feedback: option && !option.correct ? (option.feedback ?? null) : null,
    };
  });

  const hits = parts.filter((p) => p.correct).length;
  const correct = hits === slots.length;

  return {
    correct,
    credit: correct ? 1 : hits / (slots.length || 1),
    feedback: parts.find((p) => p.feedback)?.feedback ?? null,
    expected: parts.map((p) => p.expected),
    given: parts.map((p) => p.given),
    parts,
  };
}

/**
 * Hotspot: the student clicks a region of a diagram. Regions are declared in data space,
 * so grading never depends on pixel geometry or viewport size.
 */
function gradeHotspot(item, response) {
  const regions = item.payload.regions;
  const chosen = regions.find((r) => r.id === response);
  const answer = regions.find((r) => r.correct);

  if (!chosen) return miss(answer);

  return {
    correct: !!chosen.correct,
    credit: chosen.correct ? 1 : 0,
    feedback: chosen.correct ? null : (chosen.feedback ?? null),
    expected: answer?.id ?? null,
    given: chosen.id,
  };
}

/** Ordering: the sequence must match exactly. */
function gradeOrder(item, response) {
  const expected = item.payload.steps.map((s) => s.id);
  const given = Array.isArray(response) ? response : [];
  const correct = given.length === expected.length && given.every((id, i) => id === expected[i]);

  const inPlace = given.filter((id, i) => id === expected[i]).length;

  return {
    correct,
    credit: correct ? 1 : inPlace / (expected.length || 1),
    feedback: correct ? null : (item.payload.feedback ?? null),
    expected,
    given,
    detail: { inPlace, total: expected.length },
  };
}

/** Binning: every token must land in its correct bin. */
function gradeBin(item, response) {
  const tokens = item.payload.tokens;
  const given = response ?? {};
  const parts = tokens.map((t) => ({
    id: t.id,
    correct: given[t.id] === t.bin,
    given: given[t.id] ?? null,
    expected: t.bin,
    feedback: given[t.id] && given[t.id] !== t.bin ? (t.feedback ?? null) : null,
  }));

  const hits = parts.filter((p) => p.correct).length;
  const correct = hits === tokens.length;

  return {
    correct,
    credit: correct ? 1 : hits / (tokens.length || 1),
    feedback: parts.find((p) => p.feedback)?.feedback ?? null,
    expected: Object.fromEntries(tokens.map((t) => [t.id, t.bin])),
    given,
    parts,
  };
}

/**
 * Shift: which curve moves, and which way. This is the single most graded skill in the
 * course, so it gets its own type rather than being flattened into a 4-option MCQ where
 * "supply, right" is one atomic string.
 */
function gradeShift(item, response) {
  const { curve, direction, alsoAsk = null } = item.payload.answer;
  const given = response ?? {};

  const curveOk = given.curve === curve;
  const dirOk = given.direction === direction;
  const extraOk = alsoAsk ? given[alsoAsk.key] === alsoAsk.value : true;

  const checks = [curveOk, dirOk, alsoAsk ? extraOk : null].filter((v) => v !== null);
  const hits = checks.filter(Boolean).length;
  const correct = hits === checks.length;

  let feedback = null;
  if (!curveOk && given.curve) {
    feedback = item.payload.feedback?.wrongCurve ?? null;
  } else if (!dirOk && given.direction) {
    feedback = item.payload.feedback?.wrongDirection ?? null;
  }

  return {
    correct,
    credit: correct ? 1 : hits / checks.length,
    feedback,
    expected: { curve, direction, ...(alsoAsk ? { [alsoAsk.key]: alsoAsk.value } : {}) },
    given,
    parts: { curve: curveOk, direction: dirOk, extra: extraOk },
  };
}

/** Grid / table completion: every editable cell must be right. */
function gradeGrid(item, response) {
  const cells = item.payload.cells.filter((c) => c.editable);
  const given = response ?? {};

  const parts = cells.map((cell) => {
    const value = parseNumeric(given[cell.id]);
    const ok = value != null && withinTolerance(value, cell.answer, cell.tolerance ?? 0);
    return {
      id: cell.id, correct: ok, given: value, expected: cell.answer,
      feedback: !ok ? (cell.feedback ?? null) : null,
    };
  });

  const hits = parts.filter((p) => p.correct).length;
  const correct = hits === cells.length;

  return {
    correct,
    credit: correct ? 1 : hits / (cells.length || 1),
    feedback: parts.find((p) => p.feedback)?.feedback ?? null,
    expected: Object.fromEntries(cells.map((c) => [c.id, c.answer])),
    given,
    parts,
    detail: { hits, total: cells.length },
  };
}

/**
 * Multi-part: sub-questions graded independently, with the overall verdict requiring all
 * of them. Used where part B is the real question and part A is scaffolding.
 */
function gradeMultipart(item, response) {
  const given = response ?? {};
  const parts = item.payload.parts.map((part) => ({
    id: part.id,
    ...grade({ ...part, id: `${item.id}:${part.id}` }, given[part.id]),
  }));

  const credit = parts.reduce((sum, p) => sum + p.credit, 0) / (parts.length || 1);
  const correct = parts.every((p) => p.correct);

  return {
    correct,
    credit,
    feedback: parts.find((p) => !p.correct && p.feedback)?.feedback ?? null,
    expected: parts.map((p) => p.expected),
    given: parts.map((p) => p.given),
    parts,
  };
}

function miss(answer) {
  return { correct: false, credit: 0, feedback: null, expected: answer?.id ?? null, given: null, empty: true };
}

const GRADERS = {
  choice: gradeChoice,
  multi: gradeMulti,
  numeric: gradeNumeric,
  cloze: gradeCloze,
  hotspot: gradeHotspot,
  order: gradeOrder,
  bin: gradeBin,
  shift: gradeShift,
  grid: gradeGrid,
  multipart: gradeMultipart,
};

/**
 * Grade one response.
 *
 * After the type-specific verdict, a `misconceptions` entry matching the given answer wins
 * over the generic option feedback — it is the more specific diagnosis.
 */
export function grade(item, response) {
  const fn = GRADERS[item.type];
  if (!fn) throw new Error(`unknown item type: ${item.type}`);

  const verdict = fn(item, response);

  if (!verdict.correct && item.misconceptions?.length) {
    const hit = item.misconceptions.find((m) => matchesMisconception(m, verdict, item));
    if (hit) {
      verdict.feedback = hit.feedback;
      verdict.misconception = hit.tag ?? null;
      verdict.trap = hit.trap ?? null;
    }
  }

  return verdict;
}

function matchesMisconception(m, verdict, item) {
  if (m.when == null) return false;
  if (item.type === 'numeric') {
    const target = parseNumeric(m.when);
    return target != null && verdict.given != null
      && withinTolerance(verdict.given, target, m.tolerance ?? item.payload.tolerance ?? 0);
  }
  if (Array.isArray(m.when)) {
    const given = Array.isArray(verdict.given) ? verdict.given : [verdict.given];
    return m.when.length === given.length && m.when.every((v) => given.includes(v));
  }
  if (typeof m.when === 'object') {
    return Object.entries(m.when).every(([k, v]) => verdict.given?.[k] === v);
  }
  return verdict.given === m.when;
}

export function isAnswered(item, response) {
  switch (item.type) {
    case 'choice':
    case 'hotspot':
      return response != null;
    case 'multi':
      return Array.isArray(response) && response.length > 0;
    case 'numeric':
      return parseNumeric(response) != null;
    case 'order':
      return Array.isArray(response) && response.length === item.payload.steps.length;
    case 'cloze':
      return item.payload.slots.every((s) => response?.[s.n] != null);
    case 'bin':
      return item.payload.tokens.every((t) => response?.[t.id] != null);
    case 'shift':
      return response?.curve != null && response?.direction != null;
    case 'grid':
      return item.payload.cells.filter((c) => c.editable)
        .every((c) => parseNumeric(response?.[c.id]) != null);
    case 'multipart':
      return item.payload.parts.every((p) => isAnswered(p, response?.[p.id]));
    default:
      return response != null;
  }
}
