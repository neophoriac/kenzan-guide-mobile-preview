const chevron = `<path d="M9 6l6 6-6 6"/>`;
const close = `<path d="m6 6 12 12M18 6 6 18"/>`;
const again = `<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6M4 3.5v5.1h5.1"/>`;
const icons = {
  back: `<path d="m15 5-7 7 7 7"/>`,
  next: `<path d="M5 12h13m-5-6 6 6-6 6"/>`,
  hint: `<path d="M9 18h6m-5 3h4m-2-18a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>`,
  undo: `<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  attacks: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>`,
  moves: `<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>`,
  words: `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/>`,
  check: `<path d="m5 12.5 4.5 4.5L19 7.5"/>`,
  close,
  x: close,
  again,
  restart: again,
  watch: `<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`,
  play: `<path d="m7 5 12 7-12 7z"/>`,
  search: `<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>`,
  chev: chevron,
  chevron,
  path: `<path d="M5 20c3-1 4-3 4-6s2-5 5-6 5-2 5-5"/><circle cx="5" cy="20" r="1.5"/><circle cx="19" cy="3" r="1.5"/>`,
  plans: `<path d="M4 6h4l3 6h9M4 18h4l3-6"/>`,
  topics: `<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>`,
  tactic: `<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/><circle cx="12" cy="12" r="2"/>`,
  opponent: `<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  glossary: `<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>`,
  flag: `<path d="M5 21V4m0 0h12l-2 4 2 4H5"/>`,
  dots: `<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>`,
};

const svgNamespace = 'http://www.w3.org/2000/svg';
const svgAttributes = {
  viewBox: '0 0 24 24', width: '20', height: '20',
  'aria-hidden': 'true', focusable: 'false', fill: 'none', stroke: 'currentColor',
  'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'data-dojo-icon': '',
};

export function dojoIconMarkup(name) {
  const attributes = Object.entries(svgAttributes).map(([key, value]) => `${key}="${value}"`).join(' ');
  return `<svg ${attributes}>${icons[name]}</svg>`;
}

export function createDojoIcon(document, name) {
  const svg = document.createElementNS?.(svgNamespace, 'svg') ?? document.createElement('svg');
  for (const [key, value] of Object.entries(svgAttributes)) svg.setAttribute(key, value);
  svg.innerHTML = icons[name];
  return svg;
}

const actionIcons = {
  path: 'back',
  'idea-prev': 'back',
  try: 'play',
  hint: 'hint',
  takeback: 'undo',
  'take-back': 'undo',
  undo: 'undo',
  'retry-reply': 'again',
  'retry-choice': 'again',
  'start-over': 'again',
  'play-again': 'again',
  again: 'again',
  retry: 'again',
  restart: 'again',
  resign: 'flag',
  choose: 'check',
  opponent: 'opponent',
  challenge: 'tactic',
  attacks: 'attacks',
  'library-more': 'dots',
  'from-first': 'back',
  'watch-prev': 'back',
  'watch-next': 'chev',
};

export function dojoActionIcon(action) {
  return actionIcons[action] ?? 'next';
}
