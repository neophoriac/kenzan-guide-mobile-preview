const mark = (kind, attributes = '') => `<span data-shogi-square-mark="${kind}" ${attributes}></span>`;
const arrow = role => `<svg class="shogi-guides" viewBox="0 0 32 32" aria-hidden="true"><path data-shogi-arrow-role="${role}" d="M5 13h12V7l10 9-10 9v-6H5z"/></svg>`;
const coin = `<svg viewBox="-10 -10 20 20" width="100%" height="100%" data-dojo-mark="coin" aria-hidden="true"><path d="M 6.7 0 A 6.7 6.7 0 1 0 -6.7 0 A 6.7 6.7 0 1 0 6.7 0 Z M -2 -2 H 2 V 2 H -2 Z" fill-rule="evenodd"/><path d="M -4.8 0 a4.8 4.8 0 0 1 4.8 -4.8 M 4.8 0 a4.8 4.8 0 0 1 -4.8 4.8" data-dojo-coin-rim/></svg>`;
const ghost = '<img class="shogi-piece" data-dojo-mark="ghost" src="assets/shogi/pawn.webp" alt="" loading="lazy">';
const entries = [
  { kind: 'legal-move', label: 'Legal move', className: 'shogi-destination' },
  { kind: 'legal-capture', label: 'Legal capture', className: 'shogi-destination shogi-capture-square' },
  { kind: 'attack-you', label: 'You attack', glyph: mark('attack-you') },
  { kind: 'attack-them', label: 'They attack', glyph: mark('attack-them') },
  { kind: 'attack-both', label: 'Both sides attack', glyph: mark('attack-you') + mark('attack-them') },
  { kind: 'count', label: 'Attackers and defenders', glyph: '<span data-dojo-mark="badge">1 · 2</span>' },
  { kind: 'threat', label: 'Threat', glyph: mark('threat') },
  { kind: 'last-move', label: 'Last move', glyph: '<span class="shogi-last-square"></span>' },
  { kind: 'selected', label: 'Selected piece', glyph: '<span class="shogi-selected-square"></span>' },
  { kind: 'hint', label: 'Hint or square reference', glyph: mark('hint') },
  { kind: 'zone', label: 'Zone, file or rank', glyph: mark('region', 'data-shogi-region-edges="top right bottom left"') },
  { kind: 'ring', label: 'Key square', glyph: mark('ring') },
  { kind: 'target', label: 'Target to capture', glyph: mark('target') },
  { kind: 'cross', label: 'Wrong square', glyph: mark('cross') },
  { kind: 'coin', label: 'Coin to collect', glyph: coin },
  { kind: 'ghost', label: 'Ghost target', glyph: ghost },
  { kind: 'move-arrow', label: 'Move arrow', glyph: arrow('move') },
  { kind: 'reply-arrow', label: 'Reply arrow', glyph: arrow('reply') },
  { kind: 'threat-arrow', label: 'Threat arrow', glyph: arrow('threat') },
];

export function renderShogiMarkLegend() {
  return `<ul data-shogi-mark-legend>${entries.map(({ kind, label, glyph = '', className = '' }) =>
    `<li><span data-shogi-legend-swatch="${kind}" class="${className}" aria-hidden="true">${glyph}</span><span>${label}</span></li>`
  ).join('')}</ul>`;
}

export function createShogiMarkLegend(document) {
  const template = document.createElement('template');
  template.innerHTML = renderShogiMarkLegend();
  return template.content.firstElementChild;
}
