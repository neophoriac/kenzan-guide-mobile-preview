'use strict';
const assert = require('node:assert/strict');
const { formatNativeText, plainNativeText } = require('../guide/native-text.cjs');
const { stripControlPrompts } = require('../inventory/inventory-reference.cjs');
const { renderSources } = require('../inventory/item-sources.cjs');
const { withGuideMapURLs } = require('../guide/guide-map-urls.js');

const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const fold = value => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '')
  .replace(/[‘’]/g, "'").toLowerCase();
const sections = [
  { kind: 'armor', id: 'armor-reference', title: 'Armor', singular: 'armor piece' },
  { kind: 'accessory', id: 'accessories-reference', title: 'Accessories', singular: 'accessory' },
];
const statLabels = { impact: 'Blunt', blade: 'Blade', bullet: 'Gunfire', fire: 'Fire' };

function equipmentRows(catalogue, effectData, sourceData = require('../../data/equipment/equipment-sources.json')) {
  assert.equal(catalogue.schemaVersion, 1, 'Unsupported equipment catalogue');
  assert.equal(effectData.schemaVersion, 1, 'Unsupported equipment effects');
  const effects = new Map(effectData.items.map(item => [item.itemId, item]));
  const categories = new Set(effectData.categories.map(category => category.id));
  assert.equal(sourceData.schemaVersion, 1, 'Unsupported equipment sources');
  const sources = new Map(sourceData.items.map(item => [item.itemId, item]));
  assert.equal(sources.size, catalogue.items.length, 'Equipment source coverage differs');
  assert.equal(effects.size, effectData.items.length, 'Duplicate equipment effect entry');
  assert.equal(new Set(catalogue.items.map(item => item.itemId)).size, catalogue.items.length);
  assert.equal(effects.size, catalogue.items.length, 'Equipment effect coverage differs');
  return catalogue.items.map(item => {
    assert(Number.isSafeInteger(item.itemId) && item.itemId > 0 && item.name && item.description !== undefined);
    assert(sections.some(section => section.kind === item.kind), 'Unsupported equipment kind');
    assert(item.image && /^assets\/[\w./-]+\.webp$/.test(item.image.src), 'Equipment needs native WebP artwork');
    for (const stat of Object.keys(statLabels)) assert(Number.isFinite(item.stats[stat]), 'Missing base defense: ' + stat);
    const detail = effects.get(item.itemId);
    assert(detail && Array.isArray(detail.effects), 'Missing effect assessment: ' + item.name);
    for (const effect of detail.effects) {
      assert(effect.label && effect.description && categories.has(effect.category), 'Invalid equipment effect');
      assert(['code', 'native-description', 'table'].includes(effect.verification), 'Missing effect qualification');
    }
    const acquisition = sources.get(item.itemId);
    assert(acquisition?.name === item.name && Array.isArray(acquisition.displaySources), 'Equipment source identity differs');
    return { ...item, effects: detail.effects, setBonuses: detail.setBonuses ?? [],
      displaySources: acquisition.displaySources, availabilityNote: acquisition.availabilityNote,
      relatedContext: acquisition.relatedContext };
  });
}

function renderEffects(item) {
  if (!item.effects.length) return '';
  return `<div class="equipment-effects"><h4>Special effects</h4><ul>${item.effects.map(effect =>
    `<li><strong>${escape(effect.label)}</strong><p>${escape(effect.description)}</p>${(effect.conditions ?? []).length
      ? `<p class="equipment-effect-conditions">${effect.conditions.map(escape).join(' ')}</p>` : ''}${effect.qualification
      ? `<p class="equipment-effect-note">${escape(effect.qualification)}</p>` : ''}</li>`).join('')}</ul></div>`;
}

function renderEquipmentItem(item) {
  const description = stripControlPrompts(item.description);
  const search = fold([item.name, plainNativeText(description),
    ...item.effects.flatMap(effect => [effect.label, effect.description, ...(effect.conditions ?? []), effect.qualification]),
    ...(item.displaySources ?? []).flatMap(source => [source.label, source.detail, ...(source.links ?? []).map(link => link.label)])].join(' '));
  return `<li id="equipment-item-${item.itemId}" class="inventory-item-row equipment-item-row" data-equipment-item
    data-item-id="${item.itemId}" data-equipment-name="${escape(item.name)}" data-equipment-search="${escape(search)}"
    data-equipment-effects="${escape([...new Set(item.effects.map(effect => effect.category))].join(' '))}"
    ${Object.keys(statLabels).map(stat => `data-equipment-${stat}="${item.stats[stat]}"`).join(' ')} tabindex="-1">
    <div><div class="inventory-item-title"><img src="${escape(item.image.src)}" width="64" height="64" alt="" loading="lazy" decoding="async"><div><h3>${escape(item.name)}</h3></div></div>
      <p class="inventory-native-description equipment-native-description">${formatNativeText(description)}</p>
      <details class="inventory-item-where" data-equipment-panel="${item.itemId}-where"><summary>Where to find</summary><div class="inventory-item-sources">${renderSources({ ...item, displaySources: item.displaySources ?? [] }, { panelAttribute: 'data-equipment-panel' })}</div></details></div>
    <div class="equipment-values"><h4>Base defense</h4><dl class="equipment-stats">${Object.entries(statLabels).map(([key, label]) =>
      `<div><dt>${label}</dt><dd>${item.stats[key]}</dd></div>`).join('')}</dl>${renderEffects(item)}</div>
  </li>`;
}

function renderEquipmentReferences(catalogue = require('../../data/equipment/equipment-reference.json'),
  effectData = require('../../data/equipment/equipment-effects.json')) {
  const rows = equipmentRows(catalogue, effectData);
  return withGuideMapURLs(sections.map(section => {
    const items = rows.filter(item => item.kind === section.kind).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }) || a.itemId - b.itemId);
    const categoryIds = new Set(items.flatMap(item => item.effects.map(effect => effect.category)));
    const listId = section.id + '-list';
    return `<details class="supplement inventory-catalog equipment-catalog" id="${section.id}" data-equipment-reference="${section.kind}">
      <summary class="inventory-heading"><h2>${section.title}</h2><small>${items.length} ${section.kind === 'armor' ? 'pieces' : 'accessories'}</small></summary>
      <div class="inventory-body"><p class="inventory-intro">${section.kind === 'armor' ? 'Compare armor protection and special effects.' : 'Find an accessory by its effect or compare its protection.'} Descriptions and icons come from the game. Defense numbers are base equipment values; effect conditions are listed separately.</p>
      <form class="inventory-filters equipment-filters" role="search" aria-label="Find ${section.title.toLowerCase()}" data-equipment-filters hidden>
        <label class="inventory-search">Search ${section.title.toLowerCase()}<input type="search" name="equipment-search" autocomplete="off" spellcheck="false" placeholder="Name, effect or place…" aria-controls="${listId}"></label>
        <label>Effect<select name="equipment-effect" aria-controls="${listId}"><option value="all">Any effect</option>${effectData.categories.filter(category => categoryIds.has(category.id)).map(category => `<option value="${escape(category.id)}">${escape(category.label)}</option>`).join('')}</select></label>
        <label>Sort by<select name="equipment-sort" aria-controls="${listId}"><option value="name">Name: A–Z</option>${Object.entries(statLabels).map(([id, label]) => `<option value="${id}">${label} defense: high to low</option>`).join('')}</select></label>
      </form><div class="inventory-toolbar equipment-toolbar"><span data-equipment-count role="status" aria-live="polite">${items.length} entries</span><button type="button" class="inventory-clear" data-equipment-reset hidden>Clear filters</button></div>
      <ul class="inventory-item-list" id="${listId}">${items.map(renderEquipmentItem).join('\n')}</ul>
      <p data-equipment-empty hidden>No matching ${section.title.toLowerCase()}. Try another search or clear the filters.</p>
      </div></details>`;
  }).join('\n'));
}

module.exports = { renderEquipmentReferences, equipmentRows, renderEquipmentItem, statLabels, sections };
