import { test } from 'node:test';
import assert from 'node:assert/strict';

import { grade, isAnswered, parseNumeric } from '../../site/js/core/grade.js';

/* ------------------------------------------------------------- numerics -- */

test('parseNumeric accepts the formats a student actually types', () => {
  assert.equal(parseNumeric('16000'), 16000);
  assert.equal(parseNumeric('$16,000'), 16000);
  assert.equal(parseNumeric(' 16 000 '), 16000);
  assert.equal(parseNumeric('-0.7'), -0.7);
  assert.equal(parseNumeric('(100)'), -100, 'accounting-style negative');
  assert.equal(parseNumeric('12.5%'), 12.5);
  assert.equal(parseNumeric(''), null);
  assert.equal(parseNumeric('about eight thousand'), null);
});

test('numeric grading uses the hats-market figures exactly', () => {
  const item = {
    id: 'm6.cs.t1', type: 'numeric',
    payload: { answer: 16000, tolerance: 0 },
  };
  assert.equal(grade(item, '$16,000').correct, true);
  assert.equal(grade(item, '16000').correct, true);
  assert.equal(grade(item, '15999').correct, false);
});

test('a numeric near-miss reports the student error that produced it', () => {
  // Under the $6 ceiling the short side of the market determines what trades: QS = 2,000.
  // Answering 6,000 means the student read quantity demanded instead.
  const item = {
    id: 'm6.dwl.t2', type: 'numeric',
    payload: {
      answer: 2000,
      alternates: [{ value: 6000, tag: 'read-qd', feedback: 'That is quantity demanded. The short side of the market determines what actually trades.' }],
    },
  };
  const wrong = grade(item, '6000');
  assert.equal(wrong.correct, false);
  assert.equal(wrong.matchedAlternate, 'read-qd');
  assert.match(wrong.feedback, /short side/);
});

test('an unparseable numeric answer is flagged separately from a wrong one', () => {
  const item = { id: 'x', type: 'numeric', payload: { answer: 7 } };
  const v = grade(item, 'seven');
  assert.equal(v.correct, false);
  assert.equal(v.unparsed, true);
});

/* --------------------------------------------------------------- choice -- */

test('choice grading reads correctness off the option, not its position', () => {
  const item = {
    id: 'm4.def.t1', type: 'choice',
    payload: {
      options: [
        { id: 'a', text: 'Demand equals supply', correct: false, feedback: 'Demand and supply are whole curves; only the quantities equalise.' },
        { id: 'b', text: 'Quantity demanded equals quantity supplied', correct: true },
        { id: 'c', text: 'Price stops changing forever', correct: false },
      ],
    },
  };
  assert.equal(grade(item, 'b').correct, true);
  const wrong = grade(item, 'a');
  assert.equal(wrong.correct, false);
  assert.match(wrong.feedback, /whole curves/);
});

/* ---------------------------------------------------------------- multi -- */

test('multi-select is all-or-nothing but reports partial progress', () => {
  const item = {
    id: 'm8.char.t2', type: 'multi',
    payload: {
      options: [
        { id: 'many', text: 'Many buyers and sellers', correct: true },
        { id: 'ident', text: 'Identical products', correct: true },
        { id: 'free', text: 'Free entry and exit', correct: true },
        { id: 'brand', text: 'Strong brand differentiation', correct: false, feedback: 'That is monopolistic competition. In perfect competition the product is identical.' },
      ],
    },
  };
  assert.equal(grade(item, ['many', 'ident', 'free']).correct, true);

  const partial = grade(item, ['many', 'ident']);
  assert.equal(partial.correct, false);
  assert.equal(partial.detail.missed, 1);

  const overreach = grade(item, ['many', 'ident', 'free', 'brand']);
  assert.equal(overreach.correct, false);
  assert.equal(overreach.detail.falsePositives, 1);
  assert.match(overreach.feedback, /monopolistic competition/);
});

/* ---------------------------------------------------------------- shift -- */

test('shift grading scores curve and direction independently', () => {
  const item = {
    id: 'm3.det.t2', type: 'shift',
    payload: {
      answer: { curve: 'supply', direction: 'right' },
      feedback: {
        wrongCurve: 'An input price is a supply determinant. Nothing here changed what buyers want.',
        wrongDirection: 'Costs fell, so profit at every price rose, so producers offer more. That is a rightward shift.',
      },
    },
  };
  assert.equal(grade(item, { curve: 'supply', direction: 'right' }).correct, true);

  const wrongCurve = grade(item, { curve: 'demand', direction: 'right' });
  assert.equal(wrongCurve.correct, false);
  assert.equal(wrongCurve.credit, 0.5);
  assert.match(wrongCurve.feedback, /supply determinant/);

  const wrongDir = grade(item, { curve: 'supply', direction: 'left' });
  assert.match(wrongDir.feedback, /rightward/);
});

/* ----------------------------------------------------------------- grid -- */

test('grid grading checks only editable cells and tolerates $ and commas', () => {
  // Clifford's table, FC = $10.
  const item = {
    id: 'm7.table.t1', type: 'grid',
    payload: {
      cells: [
        { id: 'tc1', editable: false, answer: 20 },
        { id: 'mc2', editable: true, answer: 7 },
        { id: 'atc6', editable: true, answer: 20 },
      ],
    },
  };
  assert.equal(grade(item, { mc2: '7', atc6: '$20' }).correct, true);
  const partial = grade(item, { mc2: '7', atc6: '19' });
  assert.equal(partial.correct, false);
  assert.equal(partial.detail.hits, 1);
});

/* --------------------------------------------------------- misconception -- */

test('a misconception entry overrides generic option feedback', () => {
  const item = {
    id: 'm7.avg.t3', type: 'numeric',
    payload: { answer: 7 },
    misconceptions: [
      { when: 8, tag: 'reading-error', trap: 'X5', feedback: 'That is the figure the reading prints, and it is wrong: AVC $5 + AFC $2 = $7.' },
    ],
  };
  const v = grade(item, '8');
  assert.equal(v.correct, false);
  assert.equal(v.misconception, 'reading-error');
  assert.equal(v.trap, 'X5');
  assert.match(v.feedback, /and it is wrong/);
});

/* ------------------------------------------------------------ isAnswered -- */

test('isAnswered gates the Check button per type', () => {
  assert.equal(isAnswered({ type: 'choice' }, null), false);
  assert.equal(isAnswered({ type: 'choice' }, 'a'), true);
  assert.equal(isAnswered({ type: 'numeric' }, ''), false);
  assert.equal(isAnswered({ type: 'numeric' }, '0'), true, 'zero is a real answer');
  assert.equal(isAnswered({ type: 'shift' }, { curve: 'supply' }), false);
  assert.equal(isAnswered({ type: 'shift' }, { curve: 'supply', direction: 'left' }), true);
});
