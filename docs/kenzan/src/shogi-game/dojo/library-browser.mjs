import ui from './copy/library/ui.mjs';
import { createDojoIcon } from './icons.mjs';
import { libraryCopy, libraryRecordYear, librarySourceTitle } from './library-copy.mjs';
import { libraryPlans, planProgress, renderLibraryPlan } from './library-plans.mjs';
import { libraryTactics, renderTacticFinder } from './library-tactics.mjs';
import { ladderBeaten, ladderPlans, libraryOpponentIds, renderOpponentGuide } from './library-opponents.mjs';
import { ladderOpponent, ladderPlan } from './library-ladder.mjs';
import { libraryRowStatus } from './library-row-status.mjs';

const { home, row } = ui;
const defaultPlan = Object.keys(libraryPlans)[0];
const defaultTopic = Object.keys(home.topics)[0];
const browseGroups = [
  { kind: 'plan', icon: 'plans', label: home.groups.plans, items: ui.plans, initial: 'plan:' + defaultPlan },
  { kind: 'topic', icon: 'topics', label: home.groups.topics, items: home.topics, initial: 'topic:' + defaultTopic },
  { kind: 'tactics', icon: 'tactic', label: home.groups.tactics, items: Object.fromEntries(Object.keys(libraryTactics).map(id => [id, ui.tactics[id]])), initial: 'tactics' },
  { kind: 'opponents', icon: 'opponent', label: home.groups.opponents, initial: 'opponents',
    items: Object.fromEntries(libraryOpponentIds.map(id => [id, ladderOpponent(id) ?? ui.opponents[id]])) },
];
const folded = value => value.normalize('NFKD').replace(/\p{Mark}/gu, '').toLowerCase();

export function findLibraryContinue(lessons, getRecord, isPlayed) {
  let latest;
  let latestTime = -Infinity;
  for (const { id } of Object.values(lessons)) {
    const time = getRecord(id)?.openedAt ?? -Infinity;
    if (time > latestTime && !isPlayed(id)) {
      latest = id;
      latestTime = time;
    }
  }
  if (latest) return { id: latest, options: { resume: true } };
  for (const [planId, plan] of Object.entries(libraryPlans)) {
    const { done, next } = planProgress(plan, isPlayed);
    if (done && next) return { id: next, options: { planId } };
  }
}

export function createLibrarySearch(lessons) {
  const tacticsByLesson = new Map();
  for (const [tacticId, { tags, related = [] }] of Object.entries(libraryTactics)) {
    for (const key of [...tags, ...related]) {
      const id = key.split(':')[0];
      if (!tacticsByLesson.has(id)) tacticsByLesson.set(id, new Set());
      tacticsByLesson.get(id).add(ui.tactics[tacticId].name);
    }
  }
  const entries = Object.values(lessons).map(lesson => {
    const { id, topic, lines } = lesson;
    const { title, goal, about, record } = libraryCopy[id];
    const sources = Object.values(lines).flatMap(line => line.type === 'kenzan'
      ? [line.source?.challenge ?? ui.lesson.card.receiptTitle({ opponent: line.source?.opponent })] : line.sources.map(librarySourceTitle));
    const keywords = [id, home.topics[topic].name, title, goal, about.why, about.watch,
      record?.black, record?.white, record?.event, ...sources, ...(tacticsByLesson.get(id) ?? [])];
    return [id, folded(keywords.filter(Boolean).join(' '))];
  });
  return query => {
    const words = folded(query.trim()).split(/\s+/);
    return entries.filter(([, keywords]) => words.every(word => keywords.includes(word))).map(([id]) => id);
  };
}

export function mountLibraryBrowser(root, { state, lessons, progress, libraryStatus, isLibraryPlayed, signal, onLesson,
  skillTitle, routeName, openCourse, openMode, }) {
  const doc = root.ownerDocument;
  const getRecord = progress.getLibrary;
  const isPlayed = id => Boolean(lessons[id] && isLibraryPlayed(lessons[id], getRecord(id)));
  const search = createLibrarySearch(lessons);
  const groupButtons = new Map();
  const buttonLabels = new WeakMap();
  const selectedGroups = new Map();
  const navChoices = new Map();
  const lessonIds = Object.keys(lessons);
  const keySelector = '[data-dojo-library-key]';
  state.selection ??= 'plan:' + defaultPlan;
  state.query ??= '';
  root.setAttribute('data-dojo-library-home', '');

  function el(tag, attr, text) {
    const node = doc.createElement(tag);
    if (attr) node.setAttribute('data-dojo-library-' + attr, '');
    if (text) node.textContent = text;
    return node;
  }

  function button(action, text, key, activate, icon = 'next') {
    const node = el('button', null, text);
    node.type = 'button';
    node.dataset.dojoAction = action;
    node.dataset.dojoLibraryKey = key;
    node.addEventListener('click', activate);
    if (doc.createElementNS && text !== null) {
      const label = el('span', null, text);
      node.replaceChildren(createDojoIcon(doc, icon), label);
      buttonLabels.set(node, label);
    }
    return node;
  }

  function openLesson(id, options, key) {
    state.opener = key;
    onLesson(id, options);
  }

  const header = el('header', 'header');
  const actions = el('div', 'actions');
  const searchBox = el('div', 'search');
  const searchLabel = el('label', null, home.search.label);
  const searchInput = el('input', 'input');
  searchInput.type = 'search';
  searchInput.placeholder = home.search.placeholder;
  searchInput.value = state.query;
  if (doc.createElementNS) {
    const label = el('span', null, home.search.label);
    label.className = 'sr-only';
    searchLabel.replaceChildren(createDojoIcon(doc, 'search'), label);
  }
  searchLabel.append(searchInput);
  const clear = button('library-clear-search', home.search.clear, 'clear', () => clearSearch(true), 'close');
  searchBox.append(searchLabel, clear);
  const continueButton = button('library-continue', '', 'continue', () => {
    const destination = findLibraryContinue(lessons, getRecord, isPlayed);
    if (destination) openLesson(destination.id, destination.options, 'continue');
  });
  continueButton.setAttribute('data-dojo-primary', '');
  actions.append(continueButton, searchBox);
  header.append(el('h4', 'title', home.heading), el('p', 'lead', home.lead), actions);

  const groupBar = el('div', 'browse-groups');
  groupBar.setAttribute('role', 'group');
  groupBar.setAttribute('aria-label', home.heading);
  const panes = el('div', 'panes');
  panes.id = 'shogi-dojo-library-browse';
  const nav = el('nav', 'navigation');
  const pickerHost = el('div', 'pickers');
  const detail = el('section', 'detail');
  const title = el('h5', 'detail-title');
  title.tabIndex = -1;
  const intro = el('p', 'intro');
  const content = el('div', 'content');
  const live = el('p');
  live.className = 'sr-only';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-atomic', 'true');
  detail.append(title, intro, content);
  panes.append(nav, pickerHost, detail);
  root.replaceChildren(header, groupBar, live, panes);

  function select(selection, { focusDetail = false } = {}) {
    state.selection = selection;
    clearSearch(false);
    if (focusDetail) title.focus();
  }

  const beatenMarks = new Map();
  const pickerLabels = new Map();
  function navChoice(key, text, meta) {
    const node = button('library-select', text, key, () => select(key), 'chev');
    node.setAttribute('data-dojo-library-choice', '');
    if (meta) {
      // A ranked opponent shows its rank and, once won, a Beaten mark.
      const rank = el('span', 'choice-meta', meta);
      const beaten = el('span', 'choice-beaten', ui.opponent.ladder.beaten);
      beaten.hidden = true;
      node.append(rank, beaten);
      beatenMarks.set(key, beaten);
    }
    navChoices.set(key, node);
    return node;
  }

  // The opening-plan filter narrows the ranked opponents; the challenges always stay listed.
  state.opponentPlan ??= '';
  const planFilters = [];
  function planFilter() {
    const filter = el('select', 'plan-filter');
    filter.setAttribute('aria-label', ui.opponent.ladder.filter);
    const all = el('option', null, ui.opponent.ladder.filterAll(libraryOpponentIds.filter(ladderOpponent).length));
    all.value = '';
    filter.append(all);
    for (const { lesson, count } of ladderPlans()) {
      const option = el('option', null, ui.opponent.ladder.filterPlan({ title: libraryCopy[lesson].title, n: count }));
      option.value = lesson;
      filter.append(option);
    }
    filter.value = state.opponentPlan;
    filter.addEventListener('change', () => {
      state.opponentPlan = filter.value;
      // Keep the selected opponent among the results; the challenges are never filtered out.
      const [group, id] = state.selection.split(':');
      if (group === 'opponents' && ladderOpponent(id) && !opponentShown(id)) {
        state.selection = 'opponents:' + libraryOpponentIds.find(item => ladderOpponent(item) && opponentShown(item));
      }
      refresh();
      live.textContent = ui.opponent.ladder.filterResults(libraryOpponentIds.filter(item => ladderOpponent(item) && opponentShown(item)).length);
    }, { signal });
    planFilters.push(filter);
    return filter;
  }
  const opponentShown = id => !state.opponentPlan || !ladderOpponent(id) || ladderPlan(id) === state.opponentPlan;

  const groupPanels = browseGroups.map(({ kind, label, icon, items, initial }) => {
    const trigger = button('library-select-group', label, 'group:' + kind,
      () => select(selectedGroups.get(kind) ?? initial), icon);
    trigger.setAttribute('aria-controls', panes.id);
    groupButtons.set(kind, trigger);
    groupBar.append(trigger);

    const list = el('div', 'group-items');
    if (kind === 'opponents') list.append(planFilter());
    const picker = el('select', 'picker');
    picker.setAttribute('aria-label', label);
    if (initial === kind) {
      const option = el('option', null, label);
      option.value = kind;
      option.disabled = true;
      picker.append(option);
    }
    for (const [id, item] of Object.entries(items)) {
      const key = kind + ':' + id;
      list.append(navChoice(key, item.name, kind === 'opponents' && item.rank));
      const option = el('option', null, item.rank ? `${item.name} · ${item.rank}` : item.name);
      option.value = key;
      if (item.rank) pickerLabels.set(option, option.textContent);
      picker.append(option);
    }
    picker.addEventListener('change', () => select(picker.value), { signal });
    nav.append(list);
    const pickerGroup = kind === 'opponents' ? el('div', 'picker-group') : picker;
    if (kind === 'opponents') pickerGroup.append(planFilter(), picker);
    pickerHost.append(pickerGroup);
    return { kind, label, trigger, list, picker, pickerGroup };
  });

  function lessonRow(id, options = {}, key = 'lesson:' + id) {
    const lesson = lessons[id];
    const primary = lesson.lines[options.rowId ?? lesson.primary];
    const rowTitle = libraryCopy[id].title;
    const typeCopy = row.type[primary.type];
    const type = typeof typeCopy === 'function' ? typeCopy(libraryRecordYear(libraryCopy[id].record)) : typeCopy;
    const outcome = row.outcome[primary.outcome];
    const outcomeHelp = row.outcomeHelp[primary.outcome];
    const lines = row.lines(Object.values(lesson.lines).filter(line => line.selectable).length);
    // A row opened on one line (a ladder rehearsal) reports that line's progress, not the lesson's.
    const record = getRecord(id);
    const statusKey = options.rowId ? libraryRowStatus(primary, record) : libraryStatus(lesson, record);
    const status = row.status[statusKey];
    const control = button('library-lesson', null, key, () => openLesson(id, options, key));
    control.setAttribute('data-dojo-library-row', '');
    control.setAttribute('aria-label', row.label({ title: rowTitle, type, outcome, lines, status }));
    control.setAttribute('aria-description', outcomeHelp);
    const summary = el('span', 'summary');
    const details = el('span', 'metadata');
    const badge = el('span', 'type', type);
    badge.title = row.typeHelp[primary.type];
    const outcomeBadge = el('span', 'outcome', outcome);
    outcomeBadge.setAttribute('data-dojo-library-outcome', primary.outcome);
    outcomeBadge.title = outcomeHelp;
    details.append(badge, outcomeBadge, el('span', null, lines));
    summary.append(el('span', 'row-name', rowTitle), details);
    const statusLabel = el('span', 'status', status);
    statusLabel.dataset.dojoLibraryStatus = statusKey;
    // Started from the lesson-wide fallback describes the lesson, not this line.
    const rowStarted = (record.openedRows ?? []).includes(primary.rowId);
    const lineHelp = options.rowId && (statusKey !== 'started' || rowStarted);
    statusLabel.title = (lineHelp ? row.rowStatusHelp : row.statusHelp)[statusKey];
    control.append(summary, statusLabel);
    if (doc.createElementNS) control.append(createDojoIcon(doc, 'chev'));
    return control;
  }

  function showDetail(name, description, children) {
    title.textContent = name;
    intro.textContent = description ?? '';
    intro.hidden = !description;
    content.replaceChildren(...children);
    const cutoff = content.querySelector('[data-dojo-library-outcome="cutoff"]');
    cutoff?.closest('[data-dojo-library-summary]').append(el('span', 'outcome-help', row.outcomeHelp.cutoff));
  }

  function renderDetail(announce = false) {
    const query = state.query.trim();
    clear.hidden = !state.query;
    root.toggleAttribute('data-dojo-library-searching', Boolean(query));
    if (query) {
      detail.hidden = false;
      const ids = search(query);
      const count = home.search.results(ids.length);
      const message = ids.length ? count : home.search.empty(query);
      if (ids.length) showDetail(count, null, ids.map(id => lessonRow(id)));
      else {
        const link = el('a', 'browse-topics', home.search.emptyLink);
        link.href = '#shogi-dojo-library-browse';
        link.addEventListener('click', event => {
          event.preventDefault();
          select('topic:' + defaultTopic);
          groupButtons.get('topic').focus();
        });
        showDetail(message, null, [link]);
      }
      if (announce) live.textContent = message;
      return;
    }
    live.textContent = '';
    const [kind, id] = state.selection.split(':');
    detail.hidden = !id;
    if (!id) return;
    if (kind === 'topic') {
      const { name, blurb } = home.topics[id];
      showDetail(name, blurb, lessonIds.filter(lessonId => lessons[lessonId].topic === id).map(lessonId => lessonRow(lessonId)));
    } else {
      const section = { plan: renderLibraryPlan, tactics: renderTacticFinder, opponents: renderOpponentGuide }[kind];
      const model = section(id, { el, button, openLesson, lessons, lessonRow, isPlayed, getRecord, select, skillTitle,
        routeName, openCourse, openMode });
      showDetail(model.title, model.blurb, model.children);
    }
  }

  function clearSearch(focus = false) {
    state.query = '';
    searchInput.value = '';
    refresh();
    if (focus) searchInput.focus();
  }

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderDetail(true);
  }, { signal });
  searchInput.addEventListener('keydown', event => {
    if (event.key.toLowerCase() === 'escape' && state.query) {
      event.preventDefault();
      clearSearch(true);
    }
  }, { signal });
  root.addEventListener('focusin', event => event.target.scrollIntoView?.({ block: 'nearest' }), { signal });

  function findOpener(key) {
    return key && [...root.querySelectorAll(keySelector)].find(control => control.dataset.dojoLibraryKey === key && !control.hidden);
  }

  function focusPrimary() {
    const control = continueButton.hidden ? groupButtons.get(state.selection.split(':')[0]) : continueButton;
    control?.focus();
    return Boolean(control);
  }

  function restoreFocus() {
    const target = findOpener(state.opener);
    if (target) target.focus();
    else focusPrimary();
  }

  function refresh() {
    if (root.hidden) return;
    const active = doc.activeElement;
    const key = root.contains(active) && active.dataset?.dojoLibraryKey;
    const destination = findLibraryContinue(lessons, getRecord, isPlayed);
    continueButton.hidden = !destination;
    const continueLabel = buttonLabels.get(continueButton) ?? continueButton;
    continueLabel.textContent = destination ? home.continue(libraryCopy[destination.id].title) : '';
    const [kind, selectedId] = state.selection.split(':');
    // A selection from elsewhere (Back, Next opponent) clears a filter that would hide it.
    if (kind === 'opponents' && ladderOpponent(selectedId) && !opponentShown(selectedId)) state.opponentPlan = '';
    selectedGroups.set(kind, state.selection);
    for (const panel of groupPanels) {
      const activeGroup = panel.kind === kind;
      panel.trigger.setAttribute('aria-pressed', String(activeGroup));
      panel.list.hidden = panel.pickerGroup.hidden = panel.picker.hidden = !activeGroup;
      if (activeGroup) {
        nav.setAttribute('aria-label', panel.label);
        panel.picker.value = state.selection;
      }
    }
    for (const filter of planFilters) filter.value = state.opponentPlan;
    for (const [selection, node] of navChoices) {
      if (selection === state.selection) node.setAttribute('aria-current', 'true');
      else node.removeAttribute('aria-current');
      const [group, id] = selection.split(':');
      if (group !== 'opponents' || !ladderOpponent(id)) continue;
      node.hidden = !opponentShown(id);
      const beaten = beatenMarks.get(selection);
      if (beaten) beaten.hidden = !ladderBeaten(id, getRecord);
    }
    for (const [option, label] of pickerLabels) {
      const id = option.value.split(':')[1];
      option.hidden = !opponentShown(id);
      option.textContent = ladderBeaten(id, getRecord) ? ui.opponent.ladder.beatenOption({ label }) : label;
    }
    renderDetail();
    if (key && (!active.isConnected || active.hidden)) {
      const replacement = findOpener(key);
      if (replacement) replacement.focus();
      else focusPrimary();
    }
  }

  let shown = false;
  const unsubscribe = progress.subscribe(refresh);
  signal.addEventListener('abort', unsubscribe, { once: true });

  return {
    setVisible(visible) {
      root.hidden = !visible;
      if (!visible) return;
      refresh();
      if (!shown && doc.defaultView.getComputedStyle(root).getPropertyValue('--dojo-library-home-stacked').trim() === '1') {
        root.closest('[data-shogi-dojo]')?.querySelector('[data-dojo-header]')
          ?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      shown = true;
    },
    refresh,
    focusPrimary,
    restoreFocus,
  };
}
