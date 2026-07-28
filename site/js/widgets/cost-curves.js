/**
 * Cost-curve builder — an editable table that draws its own curves.
 *
 * Module 7 asks students to draw four per-unit curves and justify every feature of their
 * shape. The notes give the shapes as facts to memorise: MC falls then rises, AVC and ATC are
 * U-shaped, MC cuts each at its minimum, the gap between ATC and AVC is AFC and narrows.
 *
 * Every one of those is a consequence of the numbers in the table. So the table is the input:
 * change a variable cost, and the curves redraw, the crossings move, and the identity
 * AFC + AVC = ATC still holds in every row. The claims stop being things to remember and
 * become things you can check.
 *
 * It opens on Clifford's FC = $10 table, which is the course's actual practice problem — the
 * notes point out that the "ABC LLC" exercise is this exact table. The firm chip is always
 * visible because Module 7 runs four incompatible cost examples and mixing them is the single
 * most likely way to get the method right and the number wrong.
 */

import { createPlot } from '../plot/engine.js';
import { tableFirm, CLIFFORD, PIZZA_SHOP } from '../plot/econ.js';
import { dollars } from '../lib/format.js';

const FIRMS = {
  clifford: { label: "Clifford's firm · FC $10", firm: CLIFFORD, yMax: 60 },
  pizza: { label: 'The pizza shop · FC $20', firm: PIZZA_SHOP, yMax: 36 },
};


export function mountCostCurves(mount, options = {}) {
  const state = {
    which: options.firm ?? 'clifford',
    rows: FIRMS[options.firm ?? 'clifford'].firm.rows.map((r) => ({ ...r })),
  };

  const plot = createPlot(mount, {
    id: options.id ?? 'w-cost-curves',
    title: 'Per-unit cost curves',
    size: [520, 330],
    pad: { l: 54, r: 40, t: 24, b: 46 },
    x: { min: 0, max: 6.6, label: 'Output', ticks: [0, 1, 2, 3, 4, 5, 6], fmt: (v) => String(v) },
    y: { min: 0, max: FIRMS[state.which].yMax, label: 'Cost per unit', ticks: [0, 15, 30, 45, 60], fmt: (v) => `$${v}` },
    a11y: { role: 'application' },
    caption: 'Edit any variable cost. The curves, the crossings and the identity all follow from the table.',
  });

  // Discrete data: marginal cost is an interval quantity, so it is drawn as a staircase
  // rather than a smooth line. That is the honest rendering and it quietly teaches why
  // there is no marginal cost at the first row.
  const mcLine = plot.line({ id: 'MC', kind: 'points', pts: [], role: 'cost', step: true, label: 'MC', labelAt: 'end' });
  mcLine.el.setAttribute('data-tone', 'mc');
  const atcLine = plot.line({ id: 'ATC', kind: 'points', pts: [], role: 'cost', label: 'ATC', labelAt: 'end' });
  atcLine.el.setAttribute('data-tone', 'atc');
  const avcLine = plot.line({ id: 'AVC', kind: 'points', pts: [], role: 'cost', label: 'AVC', labelAt: 'end' });
  avcLine.el.setAttribute('data-tone', 'avc');
  const afcLine = plot.line({ id: 'AFC', kind: 'points', pts: [], role: 'cost', label: 'AFC', labelAt: 'end' });
  afcLine.el.setAttribute('data-tone', 'afc');

  /* ---------------------------------------------------------------- chrome -- */

  const chip = document.createElement('p');
  chip.className = 'wg-chip';
  plot.root.insertBefore(chip, plot.root.firstChild);

  const picker = document.createElement('div');
  picker.className = 'wg-seg';
  picker.setAttribute('role', 'radiogroup');
  picker.setAttribute('aria-label', 'Which firm');
  for (const [key, meta] of Object.entries(FIRMS)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wg-seg-btn';
    button.textContent = meta.label;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(state.which === key));
    button.addEventListener('click', () => {
      state.which = key;
      state.rows = meta.firm.rows.map((r) => ({ ...r }));
      for (const sib of picker.children) sib.setAttribute('aria-checked', String(sib === button));
      plot.config.y.max = meta.yMax;
      render();
    });
    picker.appendChild(button);
  }
  plot.controls.appendChild(picker);

  const tableWrap = document.createElement('div');
  tableWrap.className = 'wg-table';
  plot.root.insertBefore(tableWrap, plot.readout);

  /* ---------------------------------------------------------------- render -- */

  function currentFirm() {
    return tableFirm({ fc: FIRMS[state.which].firm.fc, rows: state.rows });
  }

  function render() {
    const meta = FIRMS[state.which];
    const firm = currentFirm();
    const table = firm.table();

    chip.textContent = meta.label;

    // Averages are undefined at zero output, and there is no marginal cost on the first row.
    const positive = table.filter((r) => r.q > 0);
    mcLine.update({ pts: positive.filter((r) => r.mc != null).map((r) => [r.q, r.mc]) });
    atcLine.update({ pts: positive.map((r) => [r.q, r.atc]) });
    avcLine.update({ pts: positive.map((r) => [r.q, r.avc]) });
    afcLine.update({ pts: positive.map((r) => [r.q, r.afc]) });

    drawTable(table);

    const minAvc = positive.reduce((a, r) => (r.avc < a.avc ? r : a), positive[0]);
    const minAtc = positive.reduce((a, r) => (r.atc < a.atc ? r : a), positive[0]);

    plot.setReadout({
      'Fixed cost': dollars(firm.fc),
      'Lowest AVC': { text: `${dollars(minAvc.avc)} at ${minAvc.q}`, tone: 'muted' },
      'Lowest ATC': { text: `${dollars(minAtc.atc)} at ${minAtc.q}`, tone: 'muted' },
    });

    plot.describe(
      `A cost table for ${meta.label}. ${positive.map((r) =>
        `At output ${r.q}, marginal cost ${dollars(r.mc)}, average variable cost ${dollars(r.avc)}, `
        + `average total cost ${dollars(r.atc)}`).join('. ')}.`,
    );
  }

  function drawTable(table) {
    tableWrap.replaceChildren();

    const el = document.createElement('table');
    el.className = 'wg-costtable';

    const head = document.createElement('tr');
    for (const label of ['Q', 'VC', 'FC', 'TC', 'MC', 'AFC', 'AVC', 'ATC']) {
      const th = document.createElement('th');
      th.textContent = label;
      head.appendChild(th);
    }
    el.appendChild(head);

    table.forEach((row, i) => {
      const tr = document.createElement('tr');

      const q = document.createElement('td');
      q.textContent = String(row.q);
      tr.appendChild(q);

      // Variable cost is the only editable column: everything else is derived, and making
      // that visible is half the point.
      const vc = document.createElement('td');
      const input = document.createElement('input');
      input.type = 'text';
      input.inputMode = 'numeric';
      input.className = 'wg-cell';
      input.value = String(row.vc);
      input.setAttribute('aria-label', `Variable cost at output ${row.q}`);
      input.addEventListener('change', () => {
        const parsed = Number(input.value.replace(/[$,\s]/g, ''));
        if (Number.isFinite(parsed) && parsed >= 0) {
          state.rows[i].vc = parsed;
          render();
        } else {
          input.value = String(state.rows[i].vc);
        }
      });
      vc.appendChild(input);
      tr.appendChild(vc);

      for (const value of [row.fc, row.tc, row.mc, row.afc, row.avc, row.atc]) {
        const td = document.createElement('td');
        td.className = 'wg-derived';
        td.textContent = dollars(value);
        tr.appendChild(td);
      }

      // The identity is checked on every row rather than asserted once in prose.
      if (row.q > 0 && Math.abs(row.afc + row.avc - row.atc) > 1e-9) {
        tr.classList.add('is-broken');
      }
      el.appendChild(tr);
    });

    tableWrap.appendChild(el);

    const note = document.createElement('p');
    note.className = 'wg-note';
    note.textContent = 'AFC + AVC = ATC holds in every row. Change a variable cost and check.';
    tableWrap.appendChild(note);
  }

  render();

  return {
    plot,
    get rows() { return state.rows.map((r) => ({ ...r })); },
    values() { return currentFirm().table(); },
  };
}
