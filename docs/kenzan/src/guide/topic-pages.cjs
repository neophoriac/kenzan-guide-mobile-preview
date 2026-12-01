const assert = require('node:assert/strict');
const { parseGuide } = require('./search-data.cjs');
const { flattenTopicDisclosures } = require('./topic-disclosures.cjs');
const { groups, tools } = require('./topics.cjs');

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');

function visit(node, callback) {
  if (typeof node === 'string') return;
  callback(node);
  for (const child of node.parts) visit(child, callback);
}

function byId(tree) {
  const nodes = new Map();
  visit(tree, node => { if (node.attrs.id) nodes.set(node.attrs.id, node); });
  return nodes;
}

function edit(html, changes) {
  for (const { start, end, text = '' } of changes.sort((a, b) => b.start - a.start)) {
    html = html.slice(0, start) + text + html.slice(end);
  }
  return html;
}

// Several legacy disclosures contain whole, independent topics. Keep their IDs
// on the first topic, and lift each subsequent heading with the copy it owns.
function splitDisclosure(html, id, first, ...rest) {
  const nodes = byId(parseGuide(html));
  const parent = nodes.get(id);
  const starts = rest.map(key => nodes.get(key).start);
  const parts = starts.map((start, index) => html.slice(start, starts[index + 1] ?? parent.close));
  assert(nodes.get(first).start < starts[0] && starts.at(-1) < parent.close, `Invalid topic split in ${id}`);
  return [edit(html, [{ start: starts[0], end: parent.close }]), new Map(rest.map((key, index) => [key, parts[index]]))];
}

const questIndexStatus = `<svg class="chapter-quest-status" viewBox="0 0 16 16" aria-hidden="true">
  <circle cx="8" cy="8" r="6.25"/><path d="m4.75 8 2.15 2.25 4.35-4.5"/>
</svg>`;
const questIndexMissable = `<svg class="chapter-quest-missable" viewBox="0 0 16 16" aria-hidden="true" fill="none"
  stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 2.3 14.5 13H1.5Z M8 6.1v2.6 M8 10.65h.01"/>
</svg><span class="sr-only">Missable</span>`;

function renderChapterIndex(chapter, windows, nodes) {
  const quests = chapter.groups.flatMap(group => group.quests);
  return `<nav class="chapter-quest-index" aria-label="Substory index" data-chapter-quest-index>
    <h3>Substory index</h3>
    ${windows.map(({ id, title }) => `<div data-chapter-index-window>
      <h4>${escape(title)}</h4>
      <ul class="chapter-quest-index-list">
        ${quests.filter(quest => id === 'story-window-' + quest.window).map(({ id, name }) => {
          const missable = Object.hasOwn(nodes.get('quest-' + id).attrs, 'data-missable');
          return `<li data-chapter-index-quest="${id}">
            <a href="#quest-${id}" data-chapter-quest-link><span class="quest-number">#${id}</span>
              <span>${escape(name)}</span>${questIndexStatus}${missable ? questIndexMissable : ''}
              <span class="sr-only" data-chapter-index-status>Incomplete</span>
            </a>
          </li>`;
        }).join('\n')}
      </ul>
    </div>`).join('\n')}
  </nav>`;
}

function arrangeGuideTopics(markup, chapters) {
  const main = byId(parseGuide(markup)).get('guide');
  const topbar = main.parts.find(node => node.attrs?.class === 'guide-topbar');
  const announcement = main.parts.find(node => node.attrs?.id === 'guide-topic-announcement');
  const filters = main.parts.find(node => node.attrs?.id === 'guide-filter-home');
  const chromeItems = [topbar, announcement, filters];
  const chrome = chromeItems.map(node => markup.slice(node.start, node.end)).join('\n');
  let content = edit(markup.slice(0, main.close), chromeItems).slice(markup.indexOf('>', main.start) + 1);
  const detached = new Map();
  for (const [id, first, ...rest] of [
    ['minigame-mahjong-and-kabuki', 'minigame-mahjong', 'minigame-kabuki'],
    ['minigame-gambling', 'minigame-koi-koi', 'minigame-cho-han', 'minigame-cee-lo'],
    ['minigame-yujo', 'parlor-konpira', 'parlor-tokkuri', 'parlor-karuta', 'parlor-tosenkyo'],
  ]) {
    const [remaining, parts] = splitDisclosure(content, id, first, ...rest);
    content = remaining;
    for (const [key, part] of parts) detached.set(key, part);
  }
  const nodes = byId(parseGuide(content));
  const moves = new Map([
    ['collectibles-wild-turtle', ''], ['training-inventions', ''], ['minigame-training-mastery', ''],
    ['minigame-turtle-racing', ''], ['minigame-shogi', ''], ['minigame-mahjong-and-kabuki', ''],
    ['shogi-board', '<p><a class="guide-play-shogi" href="#shogi-game">Open the Shogi game</a></p>'],
    ['minigame-gambling', ''], ['minigame-yujo', ''], ['weapon-tools', ''], ['weapon-share-dialog', ''],
    ['weapon-tree-expanded', ''],
    ['turtle-race-planner', '<p id="turtle-planner-link"><a href="#turtle-race-planner">Open the race planner</a> · <a href="#turtle-planner-explained">How the planner works</a></p>'],
    ['turtle-planner-explained', ''],
  ]);
  for (const id of moves.keys()) assert(nodes.get(id)?.close, `Missing movable guide content: ${id}`);
  function extract(node) {
    return edit(content.slice(node.start, node.end), [...moves].filter(([id]) => {
      const child = nodes.get(id);
      if (child.start <= node.start || child.end >= node.end) return false;
      for (let parent = child.parent; parent !== node; parent = parent.parent) {
        if (moves.has(parent.attrs.id)) return false;
      }
      return true;
    }).map(([id, text]) => ({ start: nodes.get(id).start - node.start, end: nodes.get(id).end - node.start, text })));
  }
  const chapterData = new Map(chapters.map(chapter => [chapter.anchor, chapter]));
  const grouped = groups.map(group => ({ ...group, topics: group.topics.map(topic => {
    const chapter = chapterData.get(topic.id);
    if (!chapter) return topic;
    const quests = chapter.groups.flatMap(({ quests }) => quests);
    const windows = [...new Set(quests.map(quest => quest.window))].sort((a, b) =>
      Number(a.split('-')[1]) - Number(b.split('-')[1]));
    return { ...topic, count: quests.length, sections: windows.map(window => ({
      id: `story-window-${window}`, title: window.replace('-', '.'),
    })) };
  }) }));
  const ordered = [...tools.filter(tool => !tool.view && !tool.shared).map(tool => ({ ...tool, group: 'Tools' })),
    ...grouped.flatMap(group => group.topics.map(topic => ({ ...topic, group: group.title })))];
  const readingOrder = ordered.filter(topic => !topic.screen);
  const consumed = new Set();
  const pages = ordered.map(({ id, group, title, parts = [id], minigame, sections, filter, screen }) => {
    let body = parts.map(part => {
      const node = nodes.get(part);
      assert(node || detached.has(part), `Missing guide topic content: ${part}`);
      consumed.add(part);
      return detached.get(part) ?? extract(node);
    }).join('\n');
    if (screen) return `<article id="${id}" class="guide-topic" data-guide-topic="${id}">
      <header class="guide-topic-header sr-only"><h1 tabindex="-1">${escape(title)}</h1></header>
      ${body}
    </article>`;
    const chapter = chapterData.get(id);
    if (chapter) {
      const { start, close, parts } = nodes.get(id);
      const overview = parts.find(node => node.attrs?.class === 'chapter-overview');
      const firstGroup = parts.find(node => node.attrs?.class === 'quest-group');
      body = content.slice(start, overview.end) + renderChapterIndex(chapter, sections, nodes)
        + content.slice(overview.end, firstGroup.start) + sections.map(section => {
        const window = section.id.slice('story-window-'.length);
        const questGroups = chapter.groups.map(({ type, quests }) => {
          const current = quests.filter(quest => quest.window === window);
          return current.length ? `<section class="quest-group" aria-label="${type}">
            <h4 class="group-title">${type}</h4>${current.map(quest =>
              `<span id="index-quest-${quest.id}"></span>` + extract(nodes.get('quest-' + quest.id))).join('\n')}
          </section>` : '';
        }).join('\n');
        return `<section class="story-window" id="${section.id}"><h3>${section.title}</h3>${questGroups}</section>`;
      }).join('\n') + content.slice(close, nodes.get(id).end);
    }
    if (id === 'minigame-turtle-racing') {
      const wild = nodes.get('collectibles-wild-turtle');
      consumed.add(wild.attrs.id);
      body = body.replace(/<div id="my-turtles"[^<>]*>/,
        heading => content.slice(wild.start, wild.end) + '\n' + heading);
    }
    if (id === 'weapon-completion') {
      for (const { id, title, before } of sections) {
        if (before) body = body.replace(new RegExp(`(<details[^>]+id="${before}"[^>]*>)`),
          `<h3 id="${id}" class="guide-weapon-section-heading">${escape(title)}</h3>$1`);
      }
    }
    if (id === 'overview') {
      body = body.replace('<h2 id="substories" data-completion-section="substories">Substories by chapter</h2>', '')
        .replace('<h2>Substories by chapter</h2>', '<h2 id="substories" data-completion-section="substories">Substories by chapter</h2>');
    }
    const { intro, body: contentBody } = leadTopic(flattenTopicDisclosures(body, id), id, title);
    const index = readingOrder.findIndex(topic => topic.id === id);
    const previous = readingOrder[index - 1];
    const next = readingOrder[index + 1];
    const pageLink = (topic, label, relation) => topic
      ? `<a href="#${topic.id}" rel="${relation}"><small>${label}</small>${escape(topic.title)}</a>` : '';
    return `<article class="guide-topic" data-guide-topic="${id}"${minigame ? ' data-minigame-topic=""' : ''}>
      <header class="guide-topic-header">
        <div class="guide-crumbs">${escape(group)} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg> ${escape(title)}</div>
        <h1 tabindex="-1">${escape(title)}</h1>
        ${intro}
      </header>
      ${filter ? `<div data-topic-filters="${filter}"></div>` : ''}
      <div class="guide-topic-body">${contentBody}</div>
      <nav class="guide-topic-pagination" aria-label="Previous and next topics">
        ${pageLink(previous, 'Previous', 'prev')}${pageLink(next, 'Next', 'next')}
      </nav>
    </article>`;
  }).join('\n');
  for (const child of parseGuide(content).parts) {
    if (typeof child !== 'string') assert(consumed.has(child.attrs.id), `Unassigned guide content: ${child.attrs.id}`);
    else assert(!child.trim(), `Unassigned guide text: ${child.slice(0, 60)}`);
  }
  const registry = { tools, groups: grouped };
  return { markup: markup.slice(0, markup.indexOf('>', main.start) + 1) + chrome + pages + markup.slice(main.close),
    registry };
}

function leadTopic(body, id, title) {
  const tree = parseGuide(body);
  const first = tree.parts.find(node => node.tag);
  const children = ['section', 'div', 'details'].includes(first.tag) ? first.parts : tree.parts;
  const heading = children.find(node => /^h[234]$/.test(node.tag)
    && node.parts.join('').replaceAll('&amp;', '&').trim().toLowerCase() === title.toLowerCase());
  const changes = heading ? [{ start: heading.start + 3, end: heading.start + 3, text: ' data-topic-source-heading=""' }] : [];
  let lede;
  if (!['completion-tracker', 'minigame-shogi', 'weapon-tools'].includes(id)) {
    for (const child of children) {
      if (child.tag === 'p' && !child.attrs.class?.includes('quest-meta')) { lede = child; break; }
      if (child.attrs?.class === 'collectible-intro') {
        lede = child.parts.find(node => node.tag === 'p');
        if (lede) break;
      }
      if (child.tag === 'table' || child.attrs?.class === 'table-wrap') break;
    }
  }
  let intro = '';
  if (lede) {
    intro = `<div class="guide-topic-lede">${body.slice(lede.start, lede.end)}</div>`;
    changes.push({ start: lede.start, end: lede.end });
  }
  return { intro, body: edit(body, changes) };
}

function topicAnchors(markup, sources, registry) {
  const anchors = Object.create(null);
  const destinations = new Set();
  const defaultTopic = registry.groups[0].topics[0].id;
  const mapTopic = registry.tools.find(tool => tool.view === 'map').id;
  function add(id, owner) {
    assert(!Object.hasOwn(anchors, id), `Duplicate guide anchor #${id}`);
    anchors[id] = owner;
  }
  function scan(node, owner = defaultTopic) {
    if (typeof node === 'string') return;
    owner = node.attrs['data-guide-topic'] ?? owner;
    if (node.attrs.id) add(node.attrs.id, node.attrs['data-guide-tool'] ?? owner);
    const href = node.attrs.href;
    if (href?.startsWith('#') || href?.startsWith('?')) {
      const hash = href.split('#')[1];
      if (hash) destinations.add(decodeURIComponent(hash));
    }
    for (const child of node.parts) scan(child, owner);
    const source = sources.get(node.attrs['data-lazy-details'] ?? node.attrs['data-checklist-content']);
    if (source) scan(parseGuide(typeof source === 'string' ? source :
      source.flat(Infinity).filter(item => typeof item === 'string').join('\n')), owner);
  }
  add(mapTopic, mapTopic);
  scan(parseGuide(markup));
  for (const tool of registry.tools) {
    for (const id of [...(tool.lazyAnchors ?? []), ...(tool.legacyAnchors ?? [])]) add(id, tool.id);
  }
  for (const { topics } of registry.groups) for (const topic of topics) {
    assert.equal(anchors[topic.id], topic.id, `Missing route #${topic.id}`);
    for (const { id } of topic.sections ?? []) assert.equal(anchors[id], topic.id, `Missing section #${id} in ${topic.id}`);
  }
  for (const tool of registry.tools) assert.equal(anchors[tool.id], tool.id, `Missing tool route #${tool.id}`);
  for (const id of destinations) assert(anchors[id] || id.startsWith(mapTopic + '?'), `Unresolved guide link #${id}`);
  return anchors;
}

function withTopicRegistry(markup, sources, registry) {
  const anchors = topicAnchors(markup, sources, registry);
  return `${markup}\n<script type="application/json" id="guide-topic-registry">${json({ ...registry, anchors })}</script>`;
}

module.exports = { arrangeGuideTopics, topicAnchors, withTopicRegistry, escape };
