/**
 * Views.
 *
 * Each handler renders into the outlet and optionally returns a cleanup function. Views are
 * swapped wholesale rather than diffed — they are a few hundred nodes and navigation is not
 * a hot path.
 */

import { h, mount } from './lib/dom.js';
import { emk } from './lib/emk.js';
import { masteryRing, meter } from './lib/mastery-ui.js';
import { STATE, STATE_NAME, nextStateRequirement } from './core/mastery.js';
import { createPlayer } from './player.js';
import { mountSurplusLab } from './widgets/surplus-lab.js';
import { mountEquilibriumSandbox } from './widgets/equilibrium-sandbox.js';
import { mountElasticityExplorer } from './widgets/elasticity-explorer.js';
import { mountCostCurves } from './widgets/cost-curves.js';
import { mountShiftMove } from './widgets/shift-move.js';
import { mountDetSorter } from './widgets/det-sorter.js';
import { mountTwoMarket } from './widgets/two-market.js';
import {
  route, navigate, progress, loadItems, loadLessons, itemsForSkills,
  UNITS, SKILLS, UNIT_BY_ID, LESSON_BY_ID, SKILLS_FOR_UNIT, store,
} from './app.js';
import { moduleLabel } from '../content/course.js';

/**
 * Interactive diagrams, by the id lesson content refers to them by.
 *
 * Two ids point at the same diagram deliberately: `eq-sandbox` and `equilibrium-sandbox` are
 * the same thing under the name the articles happened to use, and `disequilibrium` is the
 * surplus lab, which already shows a shortage or a surplus at any price you drag it to.
 */
const WIDGETS = {
  'surplus-lab': mountSurplusLab,
  'eq-sandbox': mountEquilibriumSandbox,
  'equilibrium-sandbox': mountEquilibriumSandbox,
  'disequilibrium': mountSurplusLab,
  'elasticity-explorer': mountElasticityExplorer,
  'cost-curves': mountCostCurves,
  'shift-move': mountShiftMove,
  'det-sorter': mountDetSorter,
  'two-market': mountTwoMarket,
};

/** Ids a lesson may refer to that have no diagram yet. Empty — every one is built. */
const NOT_BUILT = {};

/* ---------------------------------------------------------------- pieces -- */

function pageHead(eyebrow, title, standfirst) {
  return h('header.page-head',
    eyebrow ? h('p.eyebrow', eyebrow) : null,
    h('h1.title', ...emk(title)),
    standfirst ? h('p.standfirst', ...emk(standfirst)) : null);
}

function skillRow(skillId) {
  const rec = progress.skill(skillId);
  const state = progress.state(skillId);
  const meta = SKILLS[skillId];
  return h('a.skill-row', { href: `#/s/${skillId}` },
    masteryRing(state, { title: meta.title }),
    h('span.skill-main',
      h('b', meta.title),
      h('span.skill-can', meta.can)),
    h('span.skill-state', { 'data-state': state }, STATE_NAME[state]),
    meta.beyond ? h('span.chip.chip-beyond', 'Beyond the course') : null,
    rec.att ? h('span.skill-count', `${rec.cor}/${rec.att}`) : null);
}

function lessonRow(unit, lesson) {
  const states = lesson.skills.map((s) => progress.state(s));
  const lowest = Math.min(...states);
  const done = states.filter((s) => s >= STATE.PROFICIENT).length;
  return h('div.lesson-row',
    masteryRing(lowest, { title: lesson.title }),
    h('div.lesson-main',
      h('a.lesson-title', { href: `#/l/${unit.id}/${lesson.id}` }, lesson.title),
      h('p.lesson-obj', lesson.objective)),
    h('div.lesson-actions',
      h('span.lesson-count', `${done}/${lesson.skills.length} skills`),
      h('a.btn.small', { href: `#/p/${unit.id}/${lesson.id}` }, 'Practice')));
}

/* ------------------------------------------------------------ course home -- */

route('/', async (_params, outlet) => {
  const overall = progress.course();
  const next = progress.upNext();

  mount(outlet,
    pageHead(
      'Principles of Microeconomics',
      'Two diagrams carry<br>the whole course.'.replace('<br>', '\n'),
      'Modules 2 through 6 are one graph: a market, with a demand curve and a supply curve. Modules 7 through 10 are a second: one firm, with its cost curves and its marginal revenue. Almost every question is asking you to read a point, move along a curve, or shift a curve on one of those two pictures.',
    ),

    overall.counts[0] < overall.skills
      ? h('section.card.resume',
        h('h2', 'Where you are'),
        meter(overall.percent, { label: `${overall.mastered} of ${overall.skills} skills mastered` }),
        next
          ? h('a.btn', { href: `#/p/${next.unit.id}/${next.lesson.id}` },
            next.started ? `Keep going: ${next.lesson.title}` : `Start: ${next.lesson.title}`)
          : h('p.lede', 'Every skill is at proficient or better. Try a unit test.'))
      : h('section.card.resume',
        h('h2', 'Start here'),
        h('p.lede', 'Work through a unit, or jump straight to whichever module your exam is on. Progress saves in this browser.'),
        h('a.btn', { href: `#/l/${UNITS[0].id}/${UNITS[0].lessons[0].id}` }, 'Begin Unit 1')),

    h('h2', 'The units'),
    h('div.unit-grid',
      ...UNITS.map((unit) => {
        const p = progress.unit(unit.id);
        return h('a.unit-card', { href: `#/u/${unit.id}` },
          h('span.unit-n', `Unit ${unit.n}`),
          h('b.unit-title', unit.title),
          h('span.unit-mod', moduleLabel(unit)),
          h('p.unit-promise', unit.promise),
          meter(p.percent, { label: `${p.mastered}/${p.skills} mastered` }));
      })),

    h('h2', 'Reference'),
    h('div.ref-grid',
      h('a.ref-card', { href: '#/progress' }, h('b', 'Your progress'), h('span', 'Every skill, what it needs next, and your review queue.'))),
  );
});

/* -------------------------------------------------------------- unit page -- */

route('/u/:unit', async ({ unit: unitId }, outlet) => {
  const unit = UNIT_BY_ID[unitId];
  if (!unit) { navigate('/'); return; }
  const p = progress.unit(unitId);

  mount(outlet,
    h('p.crumb', h('a', { href: '#/' }, 'Course'), ' / ', `Unit ${unit.n}`),
    pageHead(`${moduleLabel(unit)} · Unit ${unit.n}`, unit.title, unit.promise),
    h('section.card',
      meter(p.percent, { label: `${p.mastered} of ${p.skills} skills mastered` }),
      h('p.lede', p.started
        ? `${p.proficientOrBetter} of ${p.skills} skills are at proficient or better.`
        : 'Nothing started in this unit yet.')),
    h('h2', 'Lessons'),
    h('div.lesson-list', ...unit.lessons.map((lesson) => lessonRow(unit, lesson))),
    h('h2', 'Skills in this unit'),
    h('div.skill-list', ...SKILLS_FOR_UNIT(unitId).map(skillRow)),
  );
});

/* ------------------------------------------------------------ lesson page -- */

const BLOCK = {
  p: (b) => h('p', ...emk(b.x)),
  h: (b) => h('h2', ...emk(b.x)),
  key: (b) => h('div.block-key', h('p', ...emk(b.x))),
  trap: (b) => h('div.block-trap', h('h4', 'The trap'), h('p', ...emk(b.x))),
  exam: (b) => h('div.block-exam', h('h4', 'Graded'), h('p', ...emk(b.x))),
  flag: (b) => h('div.block-flag', h('h4', 'Error in the source'), h('p', ...emk(b.x))),
  // Titles go through emk like body text. They routinely contain escaped dollar signs
  // ("A \$6 ceiling on hats") to keep the price out of the math parser, and rendering the
  // title as plain text leaks the backslash.
  example: (b) => h('div.block-example',
    b.title ? h('h4', ...emk(b.title)) : null, h('p', ...emk(b.x))),
  list: (b) => h(b.ordered ? 'ol' : 'ul', ...b.x.map((li) => h('li', ...emk(li)))),
  chain: (b) => h('div.block-chain',
    ...b.x.flatMap((step, i) => [
      i ? h('span.chain-arrow', { 'aria-hidden': 'true' }, '→') : null,
      h('span.chain-step', ...emk(step)),
    ].filter(Boolean))),
  table: (b) => h('div.tw', h('table',
    h('thead', h('tr', ...b.head.map((c) => h('th', ...emk(c))))),
    h('tbody', ...b.rows.map((row) => h('tr', ...row.map((c) => h('td', ...emk(String(c))))))))),
  widget: () => null,   // mounted separately, needs a live element
};

route('/l/:unit/:lesson', async ({ unit: unitId, lesson: lessonId }, outlet) => {
  const unit = UNIT_BY_ID[unitId];
  const lesson = LESSON_BY_ID[lessonId];
  if (!unit || !lesson) { navigate('/'); return; }

  const lessons = await loadLessons(unitId);
  const blocks = lessons[lessonId] ?? [];
  const i = unit.lessons.findIndex((l) => l.id === lessonId);
  const nextLesson = unit.lessons[i + 1];

  const body = h('div.prose');
  const widgetMounts = [];

  for (const block of blocks) {
    if (block.t === 'widget') {
      const holder = h('div');
      body.appendChild(holder);
      widgetMounts.push([holder, block.id]);
      continue;
    }
    const render = BLOCK[block.t];
    if (render) body.appendChild(render(block));
  }

  mount(outlet,
    h('p.crumb',
      h('a', { href: '#/' }, 'Course'), ' / ',
      h('a', { href: `#/u/${unit.id}` }, unit.title), ' / ',
      `Lesson ${i + 1}`),
    pageHead(`Unit ${unit.n} · ${unit.title}`, lesson.title, lesson.objective),
    blocks.length ? body : h('div.card', h('p.lede', 'This lesson’s article is still being written. The practice questions below are ready.')),
    h('section.lesson-foot',
      h('h2', 'Practice what’s here'),
      h('div.skill-list', ...lesson.skills.map(skillRow)),
      h('div.foot-actions',
        h('a.btn', { href: `#/p/${unit.id}/${lesson.id}` }, 'Practice this lesson'),
        nextLesson ? h('a.btn.ghost', { href: `#/l/${unit.id}/${nextLesson.id}` }, `Next: ${nextLesson.title}`) : null)),
  );

  for (const [holder, id] of widgetMounts) {
    const factory = WIDGETS[id];
    if (factory) factory(holder);
    else if (NOT_BUILT[id]) {
      holder.appendChild(h('p.widget-pending',
        `An interactive diagram belongs here — ${NOT_BUILT[id]}. It is not built yet.`));
    }
  }
});

/* --------------------------------------------------------------- practice -- */

function shuffleInPlace(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/**
 * Build a round. Prefers unseen items, then the least recently seen, and orders easy to
 * hard so a round opens with something answerable.
 */
function pickRound(items, n = 8) {
  const seen = store.get('items');
  const fresh = shuffleInPlace(items.filter((i) => !seen[i.id]));
  const rest = items.filter((i) => seen[i.id])
    .sort((a, b) => (seen[a.id]?.lastAt ?? 0) - (seen[b.id]?.lastAt ?? 0));
  return [...fresh, ...rest].slice(0, n).sort((a, b) => a.difficulty - b.difficulty);
}

async function runPractice(outlet, { title, crumb, skills, unitId, backHref }) {
  const pool = await itemsForSkills(unitId, skills);

  if (!pool.length) {
    mount(outlet, crumb, pageHead('Practice', title, 'No questions are written for this yet.'),
      h('a.btn', { href: backHref }, 'Back'));
    return;
  }

  const queue = pickRound(pool, Math.min(8, pool.length));
  const host = h('div');
  mount(outlet, crumb, pageHead('Practice', title, null), host);

  const player = createPlayer(host, {
    queue,
    goal: Math.min(5, queue.length),
    onAnswer: (event) => { progress.record(event); },
    onDone: (summary) => {
      const gained = skills
        .map((id) => ({ id, state: progress.state(id), rec: progress.skill(id) }))
        .filter((s) => s.rec.att > 0);

      mount(host, h('section.card.results',
        h('p.eyebrow', 'Round complete'),
        h('p.results-score', `${summary.right} / ${summary.total}`),
        h('p.lede', summary.best >= 5
          ? `Best run: ${summary.best} in a row.`
          : 'Getting five in a row is the goal — another round will do it.'),
        h('div.skill-list', ...gained.map((s) => h('div.result-skill',
          masteryRing(s.state, { title: SKILLS[s.id].title }),
          h('span.skill-main',
            h('b', SKILLS[s.id].title),
            h('span.skill-can', nextStateRequirement(s.rec, Date.now()) ?? 'Mastered.')),
        ))),
        h('div.foot-actions',
          h('button.btn', { type: 'button', onClick: () => runPractice(outlet, { title, crumb, skills, unitId, backHref }) }, 'Another round'),
          h('a.btn.ghost', { href: backHref }, 'Back'))));
    },
  });

  return () => player.destroy();
}

route('/p/:unit/:lesson', async ({ unit: unitId, lesson: lessonId }, outlet) => {
  const unit = UNIT_BY_ID[unitId];
  const lesson = LESSON_BY_ID[lessonId];
  if (!unit || !lesson) { navigate('/'); return; }

  return runPractice(outlet, {
    title: lesson.title,
    unitId,
    skills: lesson.skills,
    backHref: `#/l/${unitId}/${lessonId}`,
    crumb: h('p.crumb',
      h('a', { href: '#/' }, 'Course'), ' / ',
      h('a', { href: `#/u/${unitId}` }, unit.title), ' / ',
      h('a', { href: `#/l/${unitId}/${lessonId}` }, lesson.title)),
  });
});

route('/s/:skill', async ({ skill: skillId }, outlet) => {
  const meta = SKILLS[skillId];
  if (!meta) { navigate('/'); return; }
  const unit = UNITS.find((u) => SKILLS_FOR_UNIT(u.id).includes(skillId));

  return runPractice(outlet, {
    title: meta.title,
    unitId: unit.id,
    skills: [skillId],
    backHref: `#/u/${unit.id}`,
    crumb: h('p.crumb',
      h('a', { href: '#/' }, 'Course'), ' / ',
      h('a', { href: `#/u/${unit.id}` }, unit.title)),
  });
});

/* -------------------------------------------------------------- dashboard -- */

route('/progress', async (_p, outlet) => {
  const overall = progress.course();

  mount(outlet,
    h('p.crumb', h('a', { href: '#/' }, 'Course'), ' / Progress'),
    pageHead('Progress', 'Where you are', 'Mastery needs more than a good session: a skill has to survive three days and one unhinted transfer question before it counts as mastered.'),
    h('section.card',
      meter(overall.percent, { label: 'Course' }),
      h('div.state-legend', ...STATE_NAME.map((name, i) =>
        h('span.legend-item', masteryRing(i), `${name} · ${overall.counts[i]}`)))),
    ...UNITS.map((unit) => {
      const p = progress.unit(unit.id);
      return h('section.unit-progress',
        h('h2', h('a', { href: `#/u/${unit.id}` }, `Unit ${unit.n} · ${unit.title}`)),
        meter(p.percent, { label: `${p.mastered}/${p.skills} mastered` }),
        h('div.skill-list', ...SKILLS_FOR_UNIT(unit.id).map(skillRow)));
    }),
    h('section.card',
      h('h2', 'Your data'),
      h('p.lede', 'Progress lives in this browser only. Export it before clearing site data, or to move to another device.'),
      h('div.foot-actions',
        h('button.btn.ghost', {
          type: 'button',
          onClick: () => {
            const blob = new Blob([JSON.stringify(store.exportAll(), null, 2)], { type: 'application/json' });
            const a = h('a', { href: URL.createObjectURL(blob), download: 'econ-progress.json' });
            a.click();
            URL.revokeObjectURL(a.href);
          },
        }, 'Export progress'),
        h('button.btn.ghost', {
          type: 'button',
          onClick: () => {
            if (confirm('Erase all progress in this browser? This cannot be undone.')) {
              store.resetAll();
              navigate('/');
            }
          },
        }, 'Reset everything'))),
  );
});
