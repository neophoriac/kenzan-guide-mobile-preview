const assert = require('node:assert/strict');
const { parseGuide } = require('./search-data.cjs');

// The route already opens the content in these panels. Keep independent
// tables and optional references collapsible inside their topics.
const inlinePanels = new Map([
  ['turtle-race-planner', {}],
  ['minigame-turtle-racing', { summary: 'subtitle' }],
  ['minigame-shogi', { summary: 'subtitle' }],
  ['minigame-mahjong', { id: 'minigame-mahjong-and-kabuki' }],
  ['minigame-koi-koi', { id: 'minigame-gambling' }],
  ['parlor-konpira', { id: 'minigame-yujo', summary: 'context' }],
  ['armor-reference', { summary: 'count' }],
  ['accessories-reference', { summary: 'count' }],
  ['items-valuables', { summary: 'count' }],
  ['training-inventions', { summary: 'count' }],
  ['locker-keys', { id: 'locker-key-table', summary: 'section' }],
  ['sideshow-performances', { id: 'sideshow-checklist', summary: 'section' }],
]);

function* descendants(parent) {
  for (const child of parent.parts) {
    if (typeof child === 'string') continue;
    yield child;
    yield* descendants(child);
  }
}

function summaryReplacement(html, summary, style) {
  const openingEnd = html.indexOf('>', summary.start) + 1;
  const copy = html.slice(openingEnd, summary.close);
  if (style === 'section') return '<h3>' + copy + '</h3>';
  if (style === 'count') {
    const count = summary.parts.find(node => node.tag === 'small' || node.tag === 'span');
    assert(count?.close, 'Expected a count in an inline topic summary');
    return '<p class="quest-meta">' + html.slice(count.start, count.end) + '</p>';
  }
  if (style === 'subtitle') return '<p class="quest-meta">' + copy.slice(copy.indexOf(' · ') + 3) + '</p>';
  if (style === 'context') return '<p class="quest-meta">' + copy + '</p>';
  return '';
}

function flattenTopicDisclosures(html, topic) {
  const rule = inlinePanels.get(topic);
  if (!rule) return html;

  const nodes = [...descendants(parseGuide(html))];
  const id = rule.id ?? topic;
  const block = nodes.find(node => node.attrs.id === id);
  const summary = block?.parts.find(node => node.tag === 'summary');
  assert(block?.tag === 'details' && block.close && summary?.close, 'Expected a topic disclosure for ' + id);
  assert(!block.attrs['data-lazy-details'], 'An inline topic cannot discard its own deferred content: ' + id);
  const openingEnd = html.indexOf('>', block.start) + 1;
  const opening = html.slice(block.start, openingEnd).replace(/^<details\b/, '<section').replace(/\sopen(?=[\s>])/, '');
  const edits = [
    { start: block.start, end: openingEnd, text: opening },
    { start: summary.start, end: summary.end, text: summaryReplacement(html, summary, rule.summary) },
    { start: block.close, end: block.end, text: '</section>' },
  ];

  if (topic === 'locker-keys') {
    // The title and first paragraph linked to the same map pin. Keep one
    // actionable link and move the title's anchor to it.
    const heading = nodes.find(node => node.attrs.id === 'locker-keys-title');
    const headingLink = heading?.parts.find(node => node.tag === 'a');
    const mapLink = headingLink && nodes.find(node => node.tag === 'a' && node !== headingLink &&
      node.attrs.href === headingLink.attrs.href && !node.attrs.id);
    assert(mapLink, 'Expected the matching map link in the Storage lockers introduction');
    edits.push({ start: heading.start, end: heading.end, text: '' },
      { start: mapLink.start + 2, end: mapLink.start + 2, text: ' id="locker-keys-title"' });
  }

  for (const { start, end, text } of edits.sort((a, b) => b.start - a.start)) {
    html = html.slice(0, start) + text + html.slice(end);
  }
  return html;
}

module.exports = { flattenTopicDisclosures };

