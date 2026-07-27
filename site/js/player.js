/**
 * The exercise player.
 *
 * What separates this from the legacy quiz, in order of how much it matters:
 *
 *   1. Options are shuffled at render, seeded on (item id, attempt). In the legacy bank the
 *      correct answer sat at B in 84.9% of items, so the whole mastery layer measured
 *      nothing. Correctness is a boolean on the option here; there is no index to bias.
 *   2. Select, then Check. Nothing grades on first touch — mis-taps are common on a phone,
 *      and the Check button is also where "I'm sure" lives, which is what makes a wrong
 *      answer informative rather than accidental.
 *   3. A hint ladder, and a worked solution that stays available after grading.
 *   4. A wrong answer explains the specific error that produces it, when the item knows one.
 *
 * The player owns no economics and no storage. It renders an item, collects a response,
 * calls the grader, and reports the outcome upward.
 */

import { h, mount, announce, prefersReducedMotion } from './lib/dom.js';
import { emk } from './lib/emk.js';
import { grade, isAnswered } from './core/grade.js';
import { shuffleOptions, itemSeed } from './lib/rng.js';

const LETTERS = 'ABCDEFGH';

/**
 * @param {HTMLElement} host
 * @param {object} opts
 * @param {object[]} opts.queue     items to run
 * @param {number} [opts.goal]      "get N in a row" target
 * @param {(outcome)=>void} opts.onAnswer
 * @param {(summary)=>void} opts.onDone
 * @param {(item)=>Node|null} [opts.renderFigure]
 */
export function createPlayer(host, opts) {
  const { queue, goal = 5, onAnswer, onDone, renderFigure } = opts;

  const session = {
    i: 0,
    streak: 0,
    best: 0,
    right: 0,
    answered: [],
    startedAt: Date.now(),
  };

  let state = null;   // per-item state

  function current() {
    return queue[session.i];
  }

  /* ------------------------------------------------------------ per item -- */

  function beginItem() {
    const item = current();
    state = {
      item,
      attempt: 0,
      response: item.type === 'multi' ? [] : null,
      hintsOpen: 0,
      solutionShown: false,
      graded: null,
      startedAt: Date.now(),
      // Seeded on the attempt so a retry re-orders the options — otherwise a second look
      // can be answered from position memory rather than from the economics.
      order: null,
    };
    render();
  }

  function optionOrder() {
    const item = state.item;
    if (!state.order) {
      const options = item.payload.options;
      state.order = item.payload.shuffle === false
        ? options
        : shuffleOptions(options, itemSeed(item.id, state.attempt));
    }
    return state.order;
  }

  /* -------------------------------------------------------------- render -- */

  function render() {
    const item = state.item;
    const graded = state.graded;

    mount(host,
      h('div.pl',
        header(),
        h('div.pl-card',
          item.provenance?.level === 'construction' && badge('Practice diagram', 'This graph was built for practice. Its numbers are not from the course.'),
          item.beyond && badge('Beyond the course', 'Correct economics, but it does not appear in your notes for this course.'),
          item.example && exampleChip(item.example),
          renderFigure ? renderFigure(item) : null,
          h('p.pl-prompt', ...emk(item.prompt)),
          answerArea(),
          hintArea(),
          graded ? verdict() : null,
          actions(),
        ),
      ),
    );
  }

  function header() {
    const pips = [];
    for (let i = 0; i < goal; i++) {
      pips.push(h('span.pl-pip', { class: i < session.streak ? 'is-on' : '', 'aria-hidden': 'true' }));
    }
    return h('div.pl-head',
      h('span.pl-step', `Question ${session.i + 1} of ${queue.length}`),
      h('div.pl-streak', { role: 'status', 'aria-label': `${session.streak} correct in a row, goal ${goal}` },
        ...pips),
    );
  }

  function badge(label, title) {
    return h('p.pl-badge', { title }, label);
  }

  const EXAMPLE_LABEL = {
    clifford: "Clifford's firm · FC $10",
    'pizza-shop': 'The pizza shop · FC $20',
    'pizza-shack': 'Pizza Shack · TFC $1,600',
    barbershop: 'The barbershop · FC $160/day',
    hats: 'The hats market',
    chocolate: 'The chocolate-bar market',
  };

  function exampleChip(example) {
    const label = EXAMPLE_LABEL[example];
    if (!label) return null;
    // Module 7 runs four incompatible cost examples at once, and mixing them is the single
    // most likely way to get a right method and a wrong number.
    return h('p.pl-example', label);
  }

  /* --------------------------------------------------------- answer area -- */

  function answerArea() {
    switch (state.item.type) {
      case 'choice': return choiceArea();
      case 'multi': return multiArea();
      case 'numeric': return numericArea();
      default: return h('p.pl-todo', `This question type (${state.item.type}) is not built yet.`);
    }
  }

  function choiceArea() {
    const graded = state.graded;
    return h('div.pl-opts', { role: 'radiogroup', 'aria-label': 'Answers' },
      ...optionOrder().map((option, k) => {
        const chosen = state.response === option.id;
        const classes = [];
        if (chosen) classes.push('is-chosen');
        if (graded) {
          if (option.correct) classes.push('is-correct');
          else if (chosen) classes.push('is-wrong');
          else classes.push('is-dim');
        }
        return h('button.pl-opt', {
          type: 'button',
          class: classes.join(' '),
          role: 'radio',
          'aria-checked': String(chosen),
          disabled: !!graded,
          onClick: () => { state.response = option.id; render(); },
        },
        h('b.pl-key', { 'aria-hidden': 'true' }, LETTERS[k]),
        h('span.pl-opt-text', ...emk(option.text)),
        graded && option.correct ? glyph('check') : null,
        graded && chosen && !option.correct ? glyph('cross') : null);
      }));
  }

  function multiArea() {
    const graded = state.graded;
    const picked = new Set(state.response ?? []);
    return h('div.pl-opts', { role: 'group', 'aria-label': 'Choose all that apply' },
      h('p.pl-hintline', 'Choose all that apply.'),
      ...optionOrder().map((option, k) => {
        const chosen = picked.has(option.id);
        const classes = [];
        if (chosen) classes.push('is-chosen');
        if (graded) {
          if (option.correct) classes.push('is-correct');
          else if (chosen) classes.push('is-wrong');
          else classes.push('is-dim');
        }
        return h('button.pl-opt', {
          type: 'button',
          class: classes.join(' '),
          role: 'checkbox',
          'aria-checked': String(chosen),
          disabled: !!graded,
          onClick: () => {
            const next = new Set(picked);
            if (next.has(option.id)) next.delete(option.id); else next.add(option.id);
            state.response = [...next];
            render();
          },
        },
        h('b.pl-key', { 'aria-hidden': 'true' }, LETTERS[k]),
        h('span.pl-opt-text', ...emk(option.text)));
      }));
  }

  function numericArea() {
    const { unit, prefix } = state.item.payload;
    const input = h('input.pl-num', {
      type: 'text',
      inputmode: 'decimal',
      autocomplete: 'off',
      'aria-label': 'Your answer',
      value: state.response ?? '',
      disabled: !!state.graded,
      onInput: (e) => { state.response = e.target.value; syncActions(); },
      onKeydown: (e) => {
        if (e.key === 'Enter' && !state.graded && isAnswered(state.item, state.response)) {
          e.preventDefault(); check();
        }
      },
    });
    return h('div.pl-numwrap',
      prefix ? h('span.pl-affix', prefix) : null,
      input,
      unit ? h('span.pl-affix', unit) : null);
  }

  function glyph(kind) {
    // Drawn, not a font character: verdict must never depend on an emoji rendering.
    const d = kind === 'check' ? 'M3 8.5 L6.5 12 L13 4' : 'M4 4 L12 12 M12 4 L4 12';
    return h('svg.pl-glyph', { viewBox: '0 0 16 16', 'aria-hidden': 'true', width: 16, height: 16 },
      h('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
  }

  /* ----------------------------------------------------------- hint area -- */

  function hintArea() {
    const hints = state.item.hints ?? [];
    if (!hints.length) return null;

    const shown = hints.slice(0, state.hintsOpen);
    const more = hints.length - state.hintsOpen;

    return h('div.pl-hints',
      ...shown.map((hint, i) => h('div.pl-hint',
        h('p.pl-hint-n', `Hint ${i + 1}`),
        h('p.pl-hint-t', ...emk(hint.t)))),
      more > 0 && !state.graded
        ? h('button.btn.ghost.pl-hintbtn', {
          type: 'button',
          onClick: () => {
            state.hintsOpen++;
            render();
            announce(`Hint ${state.hintsOpen} of ${hints.length}.`);
          },
        }, state.hintsOpen === 0 ? 'Get a hint' : `Next hint (${more} left)`)
        : null,
    );
  }

  /* ------------------------------------------------------------- verdict -- */

  function verdict() {
    const g = state.graded;
    const item = state.item;

    return h('div.pl-after',
      h('div.pl-verdict', { class: g.correct ? 'is-ok' : 'is-no', role: 'status' },
        glyph(g.correct ? 'check' : 'cross'),
        h('span', g.correct ? praise() : 'Not quite')),

      g.feedback ? h('p.pl-feedback', ...emk(g.feedback)) : null,

      !g.correct && g.detail?.needed
        ? h('p.pl-feedback', `You found ${g.detail.hits} of ${g.detail.needed}.`)
        : null,

      solutionBlock(),
    );
  }

  function praise() {
    // Varied but never gushing. The point is to confirm and move on.
    const options = ['Correct', 'That’s it', 'Right'];
    return options[(session.i + session.right) % options.length];
  }

  function solutionBlock() {
    const solution = state.item.solution ?? {};
    const steps = solution.steps ?? [];
    const g = state.graded;

    // Open by default on a miss — that is the moment the explanation is wanted. On a
    // correct answer it stays collapsed so a confident student is not slowed down.
    return h('details.pl-solution', { open: !g.correct },
      h('summary', steps.length ? 'How to get there' : 'Why'),
      solution.summary ? h('p.pl-sol-summary', ...emk(solution.summary)) : null,
      steps.length
        ? h('ol.pl-steps', ...steps.map((s) => h('li', ...emk(s.t ?? s))))
        : null,
      state.item.provenance?.correction
        ? h('p.pl-correction', 'This question reproduces a known error in the course materials.')
        : null,
    );
  }

  /* ------------------------------------------------------------- actions -- */

  function actions() {
    const g = state.graded;
    const last = session.i === queue.length - 1;

    if (!g) {
      return h('div.pl-actions',
        h('button.btn.pl-check', {
          type: 'button',
          disabled: !isAnswered(state.item, state.response),
          onClick: check,
        }, 'Check'),
      );
    }

    // A wrong answer offers another go at the same item before moving on. The retry earns
    // less, but re-attempting is how the explanation gets used.
    return h('div.pl-actions',
      !g.correct && state.attempt === 0
        ? h('button.btn.ghost', {
          type: 'button',
          onClick: () => {
            state.attempt++;
            state.response = state.item.type === 'multi' ? [] : null;
            state.graded = null;
            state.order = null;
            render();
          },
        }, 'Try again')
        : null,
      h('button.btn.pl-next', { type: 'button', onClick: advance },
        last ? 'See results' : 'Next question'),
    );
  }

  function syncActions() {
    const button = host.querySelector('.pl-check');
    if (button) button.disabled = !isAnswered(state.item, state.response);
  }

  /* -------------------------------------------------------------- grading -- */

  function check() {
    if (state.graded) return;
    const item = state.item;
    const g = grade(item, state.response);
    state.graded = g;

    if (g.correct) {
      session.right += state.attempt === 0 ? 1 : 0;
      session.streak++;
      session.best = Math.max(session.best, session.streak);
    } else if (state.attempt === 0) {
      session.streak = 0;
    }

    session.answered.push({
      id: item.id,
      skill: item.skill,
      correct: g.correct,
      hints: state.hintsOpen,
      attempt: state.attempt,
      ms: Date.now() - state.startedAt,
    });

    onAnswer?.({
      item,
      correct: g.correct,
      tier: item.difficulty,
      hints: state.hintsOpen,
      solutionShown: state.solutionShown,
      attemptIndex: state.attempt,
      streak: session.streak,
    });

    render();

    const next = host.querySelector('.pl-next');
    if (next && !prefersReducedMotion()) next.focus({ preventScroll: true });
    else next?.focus();

    announce(g.correct
      ? `Correct. ${session.streak} in a row.`
      : `Not quite. ${g.feedback ?? state.item.solution?.summary ?? ''}`);
  }

  function advance() {
    if (session.i === queue.length - 1) {
      onDone?.({
        right: session.right,
        total: queue.length,
        best: session.best,
        answered: session.answered,
        ms: Date.now() - session.startedAt,
      });
      return;
    }
    session.i++;
    beginItem();
    host.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /* ---------------------------------------------------------------- keys -- */

  function onKey(event) {
    if (!state || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target.matches('input, textarea')) return;

    const options = state.item.type === 'choice' || state.item.type === 'multi'
      ? optionOrder() : [];

    const digit = Number(event.key);
    if (options.length && digit >= 1 && digit <= options.length && !state.graded) {
      state.response = options[digit - 1].id;
      render();
      event.preventDefault();
      return;
    }
    if (event.key === 'Enter') {
      if (state.graded) advance();
      else if (isAnswered(state.item, state.response)) check();
      event.preventDefault();
    }
  }

  document.addEventListener('keydown', onKey);

  beginItem();

  return {
    get session() { return { ...session }; },
    destroy() { document.removeEventListener('keydown', onKey); },
  };
}
