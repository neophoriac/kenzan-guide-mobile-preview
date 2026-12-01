// Filtering borrows immutable records. Each catalogue owns its filters and
// disclosure state; the shared windowed list owns mounted rows and measurements.
function selectEquipmentRecords(records, { search = '', effect = 'all', sort = 'name' } = {},
  relevance = { createSearchDocument, rankSearchRecords }) {
  const names = (a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }) || a.itemId - b.itemId;
  const eligible = records.filter(record => effect === 'all' || record.effects.includes(effect)).sort(names);
  const matching = relevance.rankSearchRecords(eligible, search, {
    getDocument: record => record.searchDocument ?? relevance.createSearchDocument(record.name, record.search), compare: names,
  });
  // An explicit defense sort remains primary; stable sorting retains relevance
  // and name order for equal values. The default name view ranks searches first.
  return sort === 'name' ? matching : matching.sort((a, b) => b.stats[sort] - a.stats[sort]);
}

if (typeof module !== 'undefined' && module.exports) {
  const relevance = require('../../atlas/search-relevance.js');
  module.exports = { selectEquipmentRecords: (records, options) => selectEquipmentRecords(records, options, relevance) };
}
if (typeof document !== 'undefined') (() => {
  const roots = [...document.querySelectorAll('[data-equipment-reference]')];
  if (!roots.length) return;
  const savedCatalogues = viewState.equipmentReferences ?? {};
  const controllers = roots.map(root => {
    const kind = root.dataset.equipmentReference;
    const disclosure = 'open' in root ? root : null;
    const form = root.querySelector('[data-equipment-filters]');
    const search = form.elements['equipment-search'];
    const effect = form.elements['equipment-effect'];
    const sort = form.elements['equipment-sort'];
    const list = root.querySelector('.inventory-item-list');
    const count = root.querySelector('[data-equipment-count]');
    const reset = root.querySelector('[data-equipment-reset]');
    const empty = root.querySelector('[data-equipment-empty]');
    const records = [...list.querySelectorAll('[data-equipment-item]')].map(row => ({
      id: row.id, itemId: Number(row.dataset.itemId), name: row.dataset.equipmentName,
      search: row.dataset.equipmentSearch, effects: row.dataset.equipmentEffects.split(' ').filter(Boolean),
      searchDocument: createSearchDocument(row.dataset.equipmentName, row.dataset.equipmentSearch),
      stats: Object.fromEntries(['impact', 'blade', 'bullet', 'fire'].map(stat => [stat, Number(row.dataset['equipment' + stat[0].toUpperCase() + stat.slice(1)])])),
      html: row.outerHTML,
    }));
    const byId = new Map(records.map(record => [record.id, record]));
    const saved = savedCatalogues[kind] ?? {};
    const openPanels = new Set(saved.openPanels ?? []);
    let matching = [];
    search.value = saved.search ?? '';
    effect.value = [...effect.options].some(option => option.value === saved.effect) ? saved.effect : 'all';
    sort.value = [...sort.options].some(option => option.value === saved.sort) ? saved.sort : 'name';
    if (disclosure) disclosure.open = saved.expanded === true;
    const windowed = createWindowedList({ list, signal: viewSignal, overscan: 2,
      estimateHeight: () => parseFloat(getComputedStyle(document.documentElement).fontSize) * 21,
      renderRow(record) {
        const template = document.createElement('template');
        template.innerHTML = record.html;
        const row = template.content.firstElementChild;
        for (const panel of row.querySelectorAll('[data-equipment-panel]')) panel.open = openPanels.has(panel.dataset.equipmentPanel);
        return row;
      } });

    function remember() {
      viewState.equipmentReferences ??= {};
      viewState.equipmentReferences[kind] = { expanded: disclosure?.open ?? true, search: search.value,
        effect: effect.value, sort: sort.value, scrollTop: list.scrollTop, openPanels: [...openPanels] };
    }
    function render(resetScroll = false) {
      matching = selectEquipmentRecords(records, { search: search.value, effect: effect.value, sort: sort.value });
      windowed.setItems(matching, { resetScroll });
      count.textContent = `${matching.length} of ${records.length} ${kind === 'armor' ? 'armor pieces' : 'accessories'}`;
      empty.hidden = matching.length > 0;
      reset.hidden = !(search.value || effect.value !== 'all' || sort.value !== 'name');
      remember();
    }
    function reveal(id, { focus = false } = {}) {
      const record = byId.get(id);
      if (!record && id !== root.id) return;
      if (disclosure) disclosure.open = true;
      if (record && !matching.includes(record)) {
        search.value = ''; effect.value = 'all';
      }
      render();
      if (record) windowed.revealIndex(matching.indexOf(record));
      if (focus) requestAnimationFrame(() => {
        if (viewSignal.aborted || location.hash.slice(1) !== id) return;
        const target = record ? document.getElementById(record.id) : disclosure?.querySelector(':scope > summary') ?? search;
        target?.scrollIntoView({ block: 'start' });
        target?.focus({ preventScroll: true });
      });
    }
    form.hidden = false;
    form.addEventListener('submit', event => event.preventDefault(), { signal: viewSignal });
    search.addEventListener('input', () => render(true), { signal: viewSignal });
    effect.addEventListener('change', () => render(true), { signal: viewSignal });
    sort.addEventListener('change', () => render(true), { signal: viewSignal });
    reset.addEventListener('click', () => {
      search.value = ''; effect.value = 'all'; sort.value = 'name'; render(true); search.focus();
    }, { signal: viewSignal });
    root.addEventListener('toggle', event => {
      if (event.target === disclosure) { if (disclosure.open) windowed.refresh(); }
      else if (event.target.dataset.equipmentPanel) {
        const key = event.target.dataset.equipmentPanel;
        if (event.target.open) openPanels.add(key); else openPanels.delete(key);
      }
      remember();
    }, { capture: true, signal: viewSignal });
    viewSignal.addEventListener('abort', remember, { once: true });
    render();
    if (Number.isFinite(saved.scrollTop)) { list.scrollTop = Math.max(0, saved.scrollTop); windowed.refresh(); }
    return { reveal };
  });
  function revealEquipmentLink(options) {
    const id = location.hash.slice(1);
    for (const controller of controllers) controller.reveal(id, options);
  }
  guideView.revealEquipmentLink = revealEquipmentLink;
  viewSignal.addEventListener('abort', () => {
    if (guideView.revealEquipmentLink === revealEquipmentLink) delete guideView.revealEquipmentLink;
  }, { once: true });
  revealEquipmentLink();
})();
