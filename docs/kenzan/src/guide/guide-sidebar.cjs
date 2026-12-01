const { escape } = require('./topic-pages.cjs');

const paths = {
  start: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  story: '<path d="M6 4h10a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2z"/><path d="M6 18a2 2 0 0 1 2-2h10M10 8h5M10 11h5"/>',
  town: '<path d="M3 20h18M5 20V10l4-3 4 3v10M13 20v-7h6v7M8 13h2"/>',
  games: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="16" r="1"/>',
  combat: '<path d="M4 20l9-9M13 11l2-6 4-1-1 4-6 2"/><path d="M6 14l4 4M3 21l2-2"/>',
  gear: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>',
  ref: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  checklist: '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
};
const icon = kind => `<svg class="guide-nav-icon" viewBox="0 0 24 24" aria-hidden="true">${paths[kind]}</svg>`;
const href = id => '#' + encodeURIComponent(id);

function renderGuideSidebar({ tools, groups }) {
  const toolRows = tools.map(({ id, title, art, sub }) => {
    const tracker = art === 'tracker';
    return `<a class="guide-tool guide-tool-${art}" data-guide-tool="${id}" href="${href(id)}" aria-label="${escape(title)}"${tracker ? ' id="completion-index-link"' : ''}>
      ${tracker ? '<span class="guide-tool-emblem" aria-hidden="true"></span>' : ''}
      <span>${escape(title)}${sub ? `<small>${escape(sub)}</small>` : ''}</span>
      ${tracker ? '<span class="guide-tool-meter" aria-hidden="true"><span>—</span><i></i></span>' : '<span class="guide-tool-art" aria-hidden="true"></span>'}
    </a>`;
  }).join('\n');
  const groupRows = groups.map(({ id, title, topics }, index) => {
    const panel = `guide-group-${id}`;
    return `<div class="guide-nav-group" data-guide-group="${id}">
      <button class="guide-group-heading" type="button" aria-controls="${panel}" aria-expanded="${index === 0}">
        <span class="guide-group-icon">${icon(id)}</span><span>${escape(title)}</span><span class="guide-group-chevron">${icon('chevron')}</span>
      </button>
      <div id="${panel}" class="guide-nav-topics"${index ? ' hidden' : ''}>
        ${topics.map(topic => {
          const progress = topic.completionSection ?? (topic.minigame ? 'minigame-completion' : topic.id);
          const badge = topic.completion ? `<span class="guide-topic-count" title="On the in-game Completion List">
            ${icon('checklist')}<span class="sr-only">On the in-game Completion List</span></span>`
            : topic.count ? `<span class="guide-topic-count" aria-label="${topic.count} substories">${topic.count}</span>` : '';
          return `<a href="${href(topic.id)}" class="guide-nav-link" data-topic-link="${topic.id}" data-completion-section="${progress}">
            <span>${escape(topic.title)}</span>${badge}</a>
            ${topic.sections?.length ? `<div class="guide-nav-sections" data-topic-sections="${topic.id}" hidden>
              ${topic.sections.map(({ id, title }) => `<a href="${href(id)}" class="guide-nav-link" data-section-link="${id}" data-completion-section="${id}">${escape(title)}</a>`).join('\n')}
            </div>` : ''}`;
        }).join('\n')}
      </div>
    </div>`;
  }).join('\n');
  return `<nav id="index-content" aria-label="Guide navigation">
    <div class="guide-brand">Like a Dragon: Kenzan!<small>Side content guide</small></div>
    <div class="guide-tools" role="group" aria-label="Tools">${toolRows}</div>
    <div class="guide-groups" id="checklist-index">${groupRows}</div>
    <span id="in-game-checklist-index"></span><span id="kenzan-checklist-entries"></span><span id="supplement-index"></span>
  </nav>`;
}

function renderShogiRail() {
  return `<div class="guide-shogi-rail">
    <button type="button" aria-label="Guide navigation" aria-controls="guide-sidebar-panel" aria-expanded="false">${icon('menu')}</button>
    <span class="guide-shogi-thumb" aria-hidden="true"></span>
  </div>`;
}

module.exports = { renderGuideSidebar, renderShogiRail };
