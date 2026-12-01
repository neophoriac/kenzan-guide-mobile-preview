// One reading layer for static, deferred and save-updated reference tables.
// Keep the original cells and controls: checklist loading relies on their slots.
function startGuideTables() {
  const root = document.querySelector('#guide');
  const states = new Map();
  const pendingTables = new Set();
  const pendingMeasurements = new Set();
  let sequence = 0;
  let frame = 0;
  const clean = text => text.replace(/\s+/g, ' ').trim();
  const instructionColumns = /^(First window \(pending objective\)|Requirements and steps|Race plan|Rules and unlock|Appearance requirements|Objective|Pickup|Location and directions|What to do|How to get it|Food or gifts|In-game description)$/i;
  const numericColumns = /^(Price|Handsomeness|Intoxication|Hearts|Venue hearts|Now|Growth limit|Best score|Winner[’']s prize)$/i;

  function nearbyHeading(element) {
    for (let current = element; current && current !== root; current = current.parentElement) {
      for (let previous = current.previousElementSibling; previous; previous = previous.previousElementSibling) {
        if (/^H[2-6]$/.test(previous.tagName)) return clean(previous.textContent);
      }
      if (current.matches('details')) return clean(current.querySelector(':scope > summary')?.textContent ?? '');
    }
    return '';
  }

  function tableName(table, wrap) {
    if (table.matches('.weapon-compare-table')) return 'Compare weapons';
    if (table.closest('.turtle-planner-results')) return `Race planner · ${nearbyHeading(table) || 'Compare your turtles'}`;
    const profile = table.closest('.yujo-profile')?.querySelector('h3');
    const ownName = table.getAttribute('aria-label');
    const regionName = wrap?.getAttribute('aria-label');
    const localName = ownName || (regionName !== 'Guide table' ? regionName : '') || nearbyHeading(wrap ?? table);
    const context = profile ? clean(profile.textContent) : '';
    return [context, localName].filter((part, index, parts) => part && parts.indexOf(part) === index).join(' · ') || 'Reference table';
  }

  function register(table, wrap) {
    // Food, planner and weapon comparisons have their own responsive semantics.
    const specialized = table.matches('.weapon-compare-table')
      || Boolean(table.closest('.turtle-food-effects, .turtle-planner-results'));
    const state = { table, wrap, specialized, id: `guide-table-${++sequence}` };
    states.set(table, state);
    const name = tableName(table, wrap);
    // A real caption already names a specialised table. Keep it authoritative.
    if (!table.hasAttribute('aria-labelledby') && (!specialized || !table.caption)) table.setAttribute('aria-label', name);
    if (wrap) {
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', name);
      wrap.dataset.guideTable = '';
      const cue = document.createElement('p');
      cue.className = 'guide-table-hint';
      cue.id = `${state.id}-hint`;
      cue.hidden = true;
      cue.textContent = 'Scroll sideways for more columns. Use Left and Right Arrow keys when this table is focused.';
      wrap.before(cue);
      state.cue = cue;
      resize.observe(wrap);
      // Column widths can change as deferred cells and images load.
      resize.observe(table);
    }
    return state;
  }

  function enrich(state) {
    const { table, wrap, specialized, id } = state;
    const headings = [...(table.tHead?.rows[0]?.cells ?? [])];
    const labels = headings.map(cell => clean(cell.textContent));
    if (!headings.length || specialized) return;
    const records = labels.some(label => instructionColumns.test(label)) || Boolean(table.closest('.turtle-race-candidates'));
    table.classList.add('guide-reference-table');
    table.classList.toggle('guide-table-records', records);
    table.setAttribute('role', 'table');
    table.tHead.setAttribute('role', 'rowgroup');
    table.tHead.rows[0].setAttribute('role', 'row');
    headings.forEach((cell, index) => {
      cell.scope = 'col';
      cell.setAttribute('role', 'columnheader');
      if (!cell.id) cell.id = `${id}-col-${index + 1}`;
      cell.classList.toggle('guide-table-number', numericColumns.test(labels[index]));
    });
    const completeRows = [];
    for (const body of table.tBodies) {
      body.setAttribute('role', 'rowgroup');
      for (const row of body.rows) {
        row.setAttribute('role', 'row');
        // Closed checklists retain only their identity and live/control cells.
        // Include excluded columns in this raw slot mapping; do not renumber them.
        if (row.cells.length !== headings.length) continue;
        completeRows.push(row);
        const identity = row.cells[0];
        if (!identity.id) identity.id = `${id}-row-${row.rowIndex}`;
        [...row.cells].forEach((cell, index) => {
          cell.dataset.label = labels[index];
          cell.classList.toggle('guide-table-number', numericColumns.test(labels[index]));
          cell.classList.toggle('guide-table-instructions', instructionColumns.test(labels[index]));
          if (index === 0) {
            cell.setAttribute('role', 'rowheader');
            if (cell.tagName === 'TH') cell.scope = 'row';
          } else {
            cell.setAttribute('role', 'cell');
            cell.setAttribute('headers', `${identity.id} ${headings[index].id}`);
          }
        });
      }
    }
    // Condense entirely empty restaurant requirement columns into one explicit note.
    // The original cell slots and all progress controls remain in the DOM.
    const requirement = labels.indexOf('Requirement');
    if (requirement >= 0 && table.closest('[id^="restaurant-menu-"]')) {
      const noRequirements = completeRows.length > 0 && completeRows.every(row => clean(row.cells[requirement].textContent) === '—');
      table.toggleAttribute('data-table-no-requirements', noRequirements);
      headings[requirement].classList.toggle('guide-table-empty-column', noRequirements);
      completeRows.forEach(row => row.cells[requirement].classList.toggle('guide-table-empty-column', noRequirements));
      const note = table.querySelector('caption[data-table-requirement-note]');
      if (noRequirements && !note && !table.caption) {
        const caption = table.createCaption();
        caption.dataset.tableRequirementNote = '';
        caption.className = 'guide-table-note';
        caption.textContent = 'No order-specific requirements.';
      } else if (!noRequirements) note?.remove();
    }
    if (wrap) {
      // A small matrix needs enough space for words, rather than minimum word widths.
      wrap.toggleAttribute('data-table-matrix', !records && (labels.length >= 5 || labels.some(label => /^First window/.test(label))));
    }
  }

  function clearScrollRegion(wrap) {
    wrap.removeAttribute('tabindex');
    wrap.removeAttribute('data-table-overflow-x');
    wrap.removeAttribute('data-table-pin-identity');
  }

  function describeScrollRegion(wrap, cue, overflow) {
    const previous = wrap.getAttribute('aria-describedby') ?? '';
    const descriptions = previous.split(/\s+/).filter(value => value && value !== cue.id);
    if (overflow) descriptions.push(cue.id);
    const next = descriptions.join(' ');
    if (next === previous) return;
    if (next) wrap.setAttribute('aria-describedby', next);
    else wrap.removeAttribute('aria-describedby');
  }

  function measure(state) {
    const { table, wrap, cue } = state;
    if (!wrap) return;
    if (!wrap.getClientRects().length || wrap.clientWidth === 0) {
      if (!cue.hidden) cue.hidden = true;
      clearScrollRegion(wrap);
      describeScrollRegion(wrap, cue, false);
      return;
    }
    const records = getComputedStyle(table).getPropertyValue('--guide-record-layout').trim() === '1';
    const mode = records ? 'records' : 'matrix';
    if (wrap.dataset.tableLayout !== mode) wrap.dataset.tableLayout = mode;
    const horizontal = wrap.scrollWidth > wrap.clientWidth + 2;
    let identityWidth = 0;
    if (horizontal && !records) {
      const firstRow = [...table.tBodies].flatMap(body => [...body.rows]).find(row => row.getClientRects().length);
      identityWidth = firstRow?.cells[0]?.getBoundingClientRect().width ?? 0;
    }
    // An oversized pinned cell would cover the data the player is trying to read.
    wrap.toggleAttribute('data-table-pin-identity', horizontal && !records && identityWidth > 0 && identityWidth <= wrap.clientWidth * .55);
    // Only keep a tab stop when a table has columns to pan.
    if (horizontal) wrap.tabIndex = 0;
    else wrap.removeAttribute('tabindex');
    wrap.toggleAttribute('data-table-overflow-x', horizontal);
    if (cue.hidden === horizontal) cue.hidden = !horizontal;
    describeScrollRegion(wrap, cue, horizontal);
  }

  function unregister({ table, wrap, cue }) {
    states.delete(table);
    if (!wrap) return;
    resize.unobserve(table);
    describeScrollRegion(wrap, cue, false);
    cue.remove();
    if ([...wrap.children].some(child => states.get(child)?.wrap === wrap)) return;
    resize.unobserve(wrap);
    clearScrollRegion(wrap);
    wrap.removeAttribute('data-guide-table');
    wrap.removeAttribute('data-table-layout');
    wrap.removeAttribute('data-table-matrix');
  }

  function flush() {
    frame = 0;
    for (const table of pendingTables) {
      const present = root.contains(table);
      const wrap = present && table.parentElement?.matches('.table-wrap') ? table.parentElement : null;
      let state = states.get(table);
      if (state && (!present || state.wrap !== wrap)) {
        unregister(state);
        state = undefined;
      }
      if (!present) continue;
      state ??= register(table, wrap);
      if (state.cue && state.cue.nextElementSibling !== wrap) wrap.before(state.cue);
      enrich(state);
      if (wrap) pendingMeasurements.add(table);
    }
    pendingTables.clear();
    for (const table of pendingMeasurements) {
      const state = states.get(table);
      if (state) measure(state);
    }
    pendingMeasurements.clear();
  }

  function schedule() {
    if (!frame && !viewSignal.aborted && (pendingTables.size || pendingMeasurements.size)) {
      frame = requestAnimationFrame(flush);
    }
  }

  function queueMeasurement(table) {
    if (states.get(table)?.wrap) pendingMeasurements.add(table);
  }

  function measureAll() {
    for (const table of states.keys()) queueMeasurement(table);
    schedule();
  }

  function visitTables(node, visit) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches('table')) visit(node);
    node.querySelectorAll('table').forEach(visit);
  }

  const resize = new ResizeObserver(entries => {
    for (const { target } of entries) {
      if (target.matches('table')) queueMeasurement(target);
      else target.querySelectorAll(':scope > table').forEach(queueMeasurement);
    }
    schedule();
  });
  const mutations = new MutationObserver(records => {
    for (const mutation of records) {
      const element = mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : mutation.target.parentElement;
      const table = element?.closest('table');
      if (mutation.type === 'attributes') {
        // A disclosure, hidden row or progress exclusion affects only its own tables.
        if (table) queueMeasurement(table);
        visitTables(element, queueMeasurement);
        continue;
      }
      if (table) pendingTables.add(table);
      for (const node of mutation.removedNodes) visitTables(node, table => pendingTables.add(table));
      for (const node of mutation.addedNodes) visitTables(node, table => pendingTables.add(table));
    }
    schedule();
  });
  root.querySelectorAll('table').forEach(table => pendingTables.add(table));
  mutations.observe(root, { subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['open', 'hidden', 'data-completion-excluded'] });
  window.addEventListener('resize', measureAll, { signal: viewSignal });
  document.fonts.ready.then(measureAll);
  viewSignal.addEventListener('abort', () => {
    mutations.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    states.clear();
    pendingTables.clear();
    pendingMeasurements.clear();
  }, { once: true });
  schedule();
}
