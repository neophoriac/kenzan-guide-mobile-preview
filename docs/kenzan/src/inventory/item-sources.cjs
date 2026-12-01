'use strict';
// Fixed reference presentation shared by inventory and equipment catalogues.
// Hosts own filtering and disclosure state; this module only escapes source data.
const assert = require('node:assert/strict');
const { guideMapLabel } = require('../map/guide-artwork-names.cjs');
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const sourceGroups = [['shop', 'Shops & exchanges'], ['fixed', 'Fixed finds & rewards'], ['random', 'Random finds']];
const mapFields = ['mapQuest', 'mapStep', 'mapRevelation', 'mapPlace', 'mapCollectible', 'mapLockerKey', 'mapArea', 'mapStreet'];

function link(target, label = target.label) {
  const displayLabel = guideMapLabel(target, label);
  const alias = displayLabel !== label ? ` data-guide-search-alias="${escape(label)}"` : '';
  const fields = mapFields.filter(key => target.mapData?.[key] !== undefined);
  const href = target.href || (fields.length ? '#quest-map' : '');
  if (!href) return `<strong${alias}>${escape(displayLabel)}</strong>`;
  assert(href.startsWith('#') || /^\?(?:weapon|weapon-tool)=/.test(href) || /^https:\/\//.test(href), 'Unsafe inventory destination: ' + href);
  const mapAttributes = href === '#quest-map' ? fields.map(key =>
    `data-${key.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase())}="${escape(target.mapData[key])}"`).join(' ') : '';
  return `<a${href.startsWith('#quest-map') ? ' class="guide-map-link"' : ''} href="${escape(href)}"${mapAttributes ? ' ' + mapAttributes : ''}${alias}>${escape(displayLabel)}</a>`;
}

function sourceRow(source) {
  const money = source.priceMon !== undefined ? `${Number(source.priceMon).toLocaleString('en')} mon`
    : source.price !== undefined && source.currency ? `${Number(source.price).toLocaleString('en')} ${source.currency}` : '';
  const facts = [money, source.quantity !== undefined && source.quantity !== 1 ? `× ${source.quantity}` : '',
    source.chancePercent !== undefined ? `${source.chancePercent}% chance` : ''].filter(Boolean);
  const links = (source.links ?? []).filter(target => !/^\s*find key\b/i.test(target.label));
  return `<li>${link(source)}${facts.length ? `<span class="inventory-price">${facts.map(escape).join(' · ')}</span>` : ''}${source.detail ? `<p>${escape(source.detail)}</p>` : ''}${links.length ? `<div class="inventory-source-links">${links.map(target => link(target)).join(' · ')}</div>` : ''}</li>`;
}

function renderSources(item, { panelAttribute = 'data-inventory-panel' } = {}) {
  assert(['data-inventory-panel', 'data-equipment-panel'].includes(panelAttribute));
  if (!item.displaySources.length) {
    const context = item.relatedContext;
    return `${context ? `<div class="inventory-related-context"><h4>${escape(context.heading)}</h4><p>${link(context.lead)}</p>${context.detail ? `<p>${escape(context.detail)}</p>` : ''}${context.links?.length ? `<p class="inventory-source-links">${context.links.map(target => link(target)).join(' · ')}</p>` : ''}</div>` : ''}<p class="inventory-unverified">${escape(context?.qualification || item.availabilityNote || 'No normal carried source has been verified. This does not establish that this entry is unused.')}</p>${item.knownVariants?.length ? `<p class="inventory-identity-note">Separate ${item.knownVariants.length === 1 ? 'entry' : 'entries'} with the same name and a verified source: ${item.knownVariants.map(target => link(target)).join(' · ')}.</p>` : ''}`;
  }
  return sourceGroups.map(([kind, title]) => {
    const rows = item.displaySources.filter(source => (source.type === 'reward' ? 'fixed' : source.type) === kind);
    if (!rows.length) return '';
    return `<div class="inventory-source-group"><h4>${title}</h4><ul class="inventory-sources">${rows.slice(0, 2).map(sourceRow).join('')}</ul>${rows.length > 2 ? `<details ${panelAttribute}="${item.itemId}-sources-${kind}"><summary>${rows.length - 2} more ${rows.length === 3 ? 'source' : 'sources'}</summary><ul class="inventory-sources">${rows.slice(2).map(sourceRow).join('')}</ul></details>` : ''}</div>`;
  }).join('');
}

module.exports = { link, renderSources, sourceGroups };
