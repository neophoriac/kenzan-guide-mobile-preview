import { mountBoardMoment } from './board-moment.mjs';
import libraryUi from './copy/library/ui.mjs';
import { createShogiMarkLegend } from '../board-mark-legend.mjs';
import { libraryCopy, libraryRecordYear, librarySourceTitle } from './library-copy.mjs';
import { mountDojoHintHistory } from './hint-history.mjs';
import { canFocus, focusLessonControl, lessonScrollDelta } from './focus.mjs';
import { isShogiGamePage } from './lesson-layout.mjs';
import { createDojoIcon, dojoActionIcon, dojoIconMarkup } from './icons.mjs';
import { setDojoSquareText } from './square-text.mjs';

const { lesson: lessonUi, row: rowUi, tools } = libraryUi;
const outcomeLabel = line => rowUi.outcome[line.outcome];
const typeLabel = (line, copy) => line.type === 'game'
  ? rowUi.type.game(libraryRecordYear(copy.record)) : rowUi.type[line.type];
const segmentLabel = (row, copy) => lessonUi.stepper.segment({
  name: copy.lines[row.rowId].name, type: typeLabel(row, copy), outcome: outcomeLabel(row),
});

function setControlLabel(control, text) {
  setDojoSquareText(control.querySelector?.('[data-dojo-button-label]') ?? control, text, true);
}

function control(document, id, label, value, icon) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.dojoAction = id;
  if (value !== undefined) button.value = value;
  if (icon) {
    const text = document.createElement('span');
    text.setAttribute('data-dojo-button-label', '');
    button.append(createDojoIcon(document, icon), text);
  }
  if (label) setControlLabel(button, label);
  return button;
}

function setDisabled(control, disabled) {
  control.setAttribute('aria-disabled', String(Boolean(disabled)));
}

export function mountLibraryLineStepper(root, { signal, onSelect, illustrated = false, solvedLabel }) {
  const document = root.ownerDocument;
  const more = control(document, 'library-more', undefined, undefined, illustrated ? 'dots' : undefined);
  const menu = document.createElement('div');
  const direct = document.createElement('div');
  const selectedDescription = document.createElement('span');
  selectedDescription.className = 'sr-only';
  selectedDescription.id = 'dojo-library-selected-overflow-line';
  more.setAttribute('aria-haspopup', 'menu');
  more.setAttribute('aria-expanded', 'false');
  more.setAttribute('aria-controls', 'dojo-library-line-menu');
  menu.setAttribute('role', 'menu');
  menu.setAttribute('aria-label', lessonUi.stepper.label);
  menu.setAttribute('data-dojo-library-line-menu', '');
  menu.id = 'dojo-library-line-menu';
  menu.hidden = true;
  direct.setAttribute('data-dojo-library-segments', '');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', lessonUi.stepper.label);
  root.append(direct, more, menu, selectedDescription);

  let identity, current, selection, blocked, namedLayout, compactLayout, overflowCount, rowNumbers;
  const buttons = new Map();
  const badgeStates = new WeakMap();

  function close(restoreFocus = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    more.setAttribute('aria-expanded', 'false');
    if (restoreFocus && !more.hidden) focusLessonControl(more);
  }

  function focusMenuItem(item) {
    focusLessonControl(item);
    if (!item || document.activeElement !== item || !(menu.scrollHeight > menu.clientHeight)) return;
    const top = menu.getBoundingClientRect().top + menu.clientTop;
    const distance = lessonScrollDelta(item.getBoundingClientRect(), { top, bottom: top + menu.clientHeight });
    if (distance) menu.scrollBy({ top: distance, behavior: 'instant' });
  }

  function open(end = false) {
    if (blocked || more.hidden) return;
    menu.hidden = false;
    more.setAttribute('aria-expanded', 'true');
    const selected = buttons.get(current.familyRowId ?? current.rowId);
    focusMenuItem(selected?.parentNode === menu ? selected : (end ? menu.lastElementChild : menu.firstElementChild));
  }

  more.addEventListener('click', () => menu.hidden ? open() : close(true), { signal });
  root.addEventListener('keydown', event => {
    if (event.target === more && menu.hidden && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      open(event.key === 'ArrowUp');
      return;
    }
    if (menu.hidden || !root.contains(event.target)) return;
    if (event.key.toLowerCase() === 'escape') {
      event.preventDefault();
      close(true);
    } else if (menu.contains(event.target)) {
      if (event.key.toLowerCase() === 'tab') {
        close(true);
        return;
      }
      const items = Array.from(menu.children);
      const index = items.indexOf(event.target);
      const next = {
        ArrowDown: (index + 1) % items.length,
        ArrowUp: (index + items.length - 1) % items.length,
        Home: 0,
        End: items.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      focusMenuItem(items[next]);
    }
  }, { signal });

  document.addEventListener('pointerdown', event => {
    if (!root.contains(event.target)) close(menu.contains(document.activeElement));
  }, { signal });

  function render(lesson, line, copy, busy, named = false, completed, compact = false) {
    let moveFocus = false;
    if (identity !== lesson || namedLayout !== named || compactLayout !== compact) {
      moveFocus = identity === lesson && root.contains(document.activeElement);
      identity = lesson;
      namedLayout = named;
      compactLayout = compact;
      root.toggleAttribute('data-dojo-library-named', named);
      close();
      buttons.clear();
      direct.replaceChildren();
      menu.replaceChildren();
      const rows = Object.values(lesson.lines).filter(row => row.selectable);
      rowNumbers = new Map(rows.map(({ rowId }, index) => [rowId, index + 1]));
      let limit = rows.length > 5 ? 4 : rows.length;
      if (named && rows.length > 1) limit = 0;
      overflowCount = rows.length - limit;
      rows.forEach((row, index) => {
        const overflow = index >= limit;
        const title = segmentLabel(row, copy);
        const primary = row.type === 'game' || row.type === 'kenzan' ? lessonUi.stepper.game : lessonUi.stepper.main;
        const label = overflow || named ? copy.lines[row.rowId].name : index === 0 ? primary : String(index + 1);
        const button = control(document, 'line', label, row.rowId);
        button.title = title;
        button.setAttribute('aria-label', title);
        if (overflow) {
          button.setAttribute('role', 'menuitemradio');
          button.tabIndex = -1;
        }
        (overflow ? menu : direct).append(button);
        buttons.set(row.rowId, button);
        button.addEventListener('click', () => {
          if (blocked) return;
          if (overflow) close(true);
          onSelect(row.rowId, button);
        }, { signal });
      });
      more.hidden = overflowCount === 0;
      current = undefined;
    }
    const active = line.familyRowId ?? line.rowId;
    if (illustrated) for (const [id, button] of buttons) {
      const row = lesson.lines[id];
      const done = Boolean(completed?.includes(row.completionId));
      if (badgeStates.get(button) === done) continue;
      badgeStates.set(button, done);
      button.toggleAttribute('data-dojo-complete', done);
      button.setAttribute('aria-label', done ? `${button.title}, ${solvedLabel}` : button.title);
      if (done) {
        const badge = document.createElement('span');
        badge.setAttribute('data-dojo-step-badge', '');
        badge.setAttribute('aria-hidden', 'true');
        badge.append(createDojoIcon(document, 'check'));
        button.append(badge);
      } else button.querySelector('[data-dojo-step-badge]')?.remove();
    }
    if (line !== current) {
      current = line;
      for (const [id, button] of buttons) {
        if (button.parentNode === menu) button.setAttribute('aria-checked', String(active === id));
        else if (active === id) button.setAttribute('aria-current', illustrated ? 'step' : 'true');
        else button.removeAttribute('aria-current');
      }
      const target = buttons.get(active);
      const overflow = target?.parentNode === menu;
      selection = overflow ? more : target;
      if (overflow) {
        setControlLabel(more, compact ? String(rowNumbers.get(active)) : copy.lines[line.rowId].name);
        more.setAttribute('aria-current', illustrated ? 'step' : 'true');
        more.title = segmentLabel(line, copy);
        if (compact) more.setAttribute('aria-label', more.title);
        else more.removeAttribute('aria-label');
        selectedDescription.textContent = more.title;
        more.setAttribute('aria-describedby', selectedDescription.id);
      } else {
        if (overflowCount) setControlLabel(more, lessonUi.stepper.more(overflowCount));
        more.removeAttribute('aria-current');
        more.removeAttribute('aria-describedby');
        more.removeAttribute('title');
        more.removeAttribute('aria-label');
        selectedDescription.textContent = '';
      }
    }
    blocked = busy;
    for (const button of [...buttons.values(), more]) setDisabled(button, busy);
    if (moveFocus) focusLessonControl(selection);
  }

  return { render, close, current: () => selection };
}

function disclosure(document, hook, label, shared, icon) {
  const details = document.createElement('details');
  details.setAttribute('data-dojo-library-' + hook, '');
  if (shared) details.setAttribute('data-dojo-' + shared, '');
  const summary = document.createElement('summary');
  setDojoSquareText(summary, label, true);
  if (icon) summary.prepend(createDojoIcon(document, icon));
  details.append(summary);
  return details;
}

function actionGroup(document, parent, definitions, bindings) {
  const prior = new Map(Array.from(parent.children, control => [bindings.get(control)?.key, control]));
  const keep = new Set();
  definitions.forEach((definition, index) => {
    const key = JSON.stringify([definition.id, definition.value]);
    const button = prior.get(key) ?? control(document, definition.id, undefined, undefined,
      definition.icon ?? dojoActionIcon(definition.id));
    bindings.set(button, { ...definition, key });
    setControlLabel(button, definition.label);
    button.querySelector('[data-dojo-library-action-description]')?.remove();
    if (definition.description) {
      const description = document.createElement('span');
      description.setAttribute('data-dojo-library-action-description', '');
      description.textContent = definition.description;
      button.append(description);
    }
    setDisabled(button, definition.disabled);
    button.toggleAttribute('data-dojo-primary', Boolean(definition.primary));
    if (parent.children[index] !== button) parent.insertBefore(button, parent.children[index] ?? null);
    keep.add(button);
  });
  for (const child of [...parent.children]) if (!keep.has(child)) child.remove();
}

function listProse(document, list, values) {
  if (values.length === list.children.length &&
      values.every((value, index) => value === list.children[index].textContent)) return;
  list.replaceChildren(...values.filter(Boolean).map(value => {
    const item = document.createElement('li');
    setDojoSquareText(item, value);
    return item;
  }));
}


export function renderLibrarySources(sourceList, line) {
  const document = sourceList.ownerDocument;
  const { sourceKind, evidence, span, ledgerTitle, receiptTitle } = lessonUi.card;
  const { source } = line;
  const native = line.type === 'kenzan';
  const hasRecordSpan = line.type !== 'teaching' || Boolean(source.authoredFrom);
  const kind = native ? source.archive ? sourceKind.receipt : sourceKind.ledger
    : hasRecordSpan ? sourceKind[source.authoredFrom ? 'analysis' : line.type] : sourceKind.idea;
  const citations = line.sources.map(citation => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = [kind, evidence[source.evidence]].filter(Boolean).join(' · ');
    item.append(label);
    if (native) {
      const title = document.createElement('span');
      title.textContent = source.archive ? receiptTitle({ opponent: source.opponent, first: source.opponent && line.startTurn })
        : ledgerTitle({ challenge: source.challenge, first: line.startTurn, game: source.line });
      item.append(title);
    } else {
      const link = document.createElement('a');
      link.href = citation.url;
      link.target = '_blank';
      link.rel = 'noopener';
      setDojoSquareText(link, librarySourceTitle(citation), true);
      item.append(link);
    }
    if (hasRecordSpan) {
      const range = document.createElement('span');
      range.textContent = span({ from: source.from, to: source.authoredFrom ? source.authoredFrom - 1 : source.to });
      item.append(range);
    }
    return item;
  });
  if (source.authoredFrom) {
    const item = document.createElement('li');
    const type = document.createElement('span');
    type.textContent = rowUi.type.teaching;
    const range = document.createElement('span');
    range.textContent = span({ from: source.authoredFrom, to: source.to });
    item.append(type, range);
    citations.push(item);
  }
  sourceList.replaceChildren(...citations);
}

export function renderLibraryRecord(element, record) {
  element.hidden = !record;
  element.textContent = record ? lessonUi.card.record(record) : '';
}

export function renderLibraryStart(startsAt, fromFirst, line, startMove = line.firstMove + line.checkpoint) {
  const hasEarlierMoves = line.leadIn.length > 0 || startMove > line.firstMove;
  startsAt.hidden = fromFirst.hidden = !hasEarlierMoves;
  startsAt.textContent = hasEarlierMoves ? lessonUi.card.startsAt(startMove) : '';
}

export function mountLibraryDisclosures(pane, instruction, belowBoard, group, side, phoneTools) {
  const { ownerDocument: document } = pane;
  const openByLayout = new Map();
  let current;

  function stacked() {
    return document.defaultView.getComputedStyle(pane).getPropertyValue('--dojo-library-stacked').trim() === '1';
  }

  function update(lessonId, narrow = stacked()) {
    const key = lessonId + ':' + narrow;
    if (key === current) return;
    const details = Array.from(group.children);
    if (current) openByLayout.set(current, details.map(item => item.open));
    current = key;
    const destination = side ?? (narrow ? belowBoard : instruction);
    const before = narrow ? phoneTools : null;
    const moving = destination !== group.parentNode ||
      (phoneTools && group.nextElementSibling !== before);
    const focused = document.activeElement;
    const movingFocus = moving && group.contains(focused);
    if (moving) {
      if (before) destination.insertBefore(group, before);
      else destination.append(group);
    }
    const saved = openByLayout.get(key);
    details.forEach((item, index) => { item.open = saved?.[index] ?? (index === 0 && !narrow); });
    if (movingFocus) {
      const target = canFocus(focused) ? focused : focused.closest('details')?.firstElementChild;
      if (canFocus(target)) target.focus({ preventScroll: true });
    }
  }

  return { stacked, update };
}

export function mountLibraryLessonView(host, { tableTemplate, signal, onAction, dojoUi }) {
  const document = host.ownerDocument;
  const shogiPage = isShogiGamePage(host);
  const pane = document.createElement('section');
  pane.setAttribute('data-dojo-lesson', '');
  pane.setAttribute('data-dojo-library-lesson', '');
  pane.setAttribute('aria-labelledby', 'dojo-library-lesson-title');
  pane.hidden = true;
  pane.innerHTML = `<header data-dojo-lesson-bar>
    <div data-dojo-lesson-identity>
      <button type="button" data-dojo-action="path">
        ${dojoIconMarkup('back')}<span></span>
      </button>
      <div data-dojo-lesson-heading>
        <h4 data-dojo-title id="dojo-library-lesson-title" tabindex="-1"></h4>
        <p data-dojo-breadcrumb></p>
      </div>
    </div>
    <div data-dojo-library-stepper></div>
  </header>
  <div data-dojo-instruction-slot>
    <div data-dojo-instruction>
      <div data-dojo-library-meta><p data-dojo-library-line-type></p><span data-dojo-library-proof hidden></span></div>
      <div data-dojo-library-goal><strong></strong><p data-dojo-prompt></p></div>
      <div data-dojo-library-disclosures></div>
    </div>
  </div>
  <div data-dojo-library-below-board></div>
  <div data-dojo-rail-slot>
    <div data-dojo-rail data-dojo-lesson-response>
      <div data-dojo-lesson-live class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
      <div data-dojo-feedback-actions>
        <div data-dojo-feedback-panel hidden>
          <strong data-dojo-library-feedback-heading></strong>
          <ul data-dojo-hint-history hidden></ul>
          <p data-dojo-feedback></p>
        </div>
        <div data-dojo-actions hidden></div>
      </div>
      <div data-dojo-library-earlier-hints></div>
      <div data-dojo-library-playback>
        <div data-dojo-library-modes role="group"></div>
        <div data-dojo-library-watch hidden>
          <span data-dojo-library-watch-position></span>
        </div>
      </div>
      <div data-dojo-library-done hidden>
        <h5></h5><p></p>
        <p data-dojo-library-excerpt-note hidden></p>
        <section data-dojo-library-done-replies hidden><strong></strong><div></div></section>
        <div data-dojo-library-done-actions></div>
        <div data-dojo-library-done-groups></div>
      </div>
      <div data-dojo-tools></div>
    </div>
  </div>`;
  const get = hook => pane.querySelector('[data-dojo-' + hook + ']');
  const lib = hook => get('library-' + hook);
  const back = pane.querySelector('[data-dojo-action="path"]');
  back.setAttribute('aria-label', lessonUi.backToLibrary);
  back.querySelector('span').textContent = lessonUi.back;
  pane.insertBefore(tableTemplate.content.cloneNode(true), lib('below-board'));

  const stepper = mountLibraryLineStepper(lib('stepper'), { signal,
    illustrated: isShogiGamePage(host), solvedLabel: dojoUi.lesson.stepSolved,
    onSelect: (rowId, button) => onAction('line', rowId, button) });
  const proof = lib('proof');
  proof.textContent = rowUi.proof;
  proof.title = rowUi.proofHelp;
  lib('goal').querySelector('strong').textContent = lessonUi.card.goal;
  const about = disclosure(document, 'about', lessonUi.card.about);
  const whyLabel = document.createElement('strong');
  const why = document.createElement('p');
  const watchLabel = document.createElement('strong');
  const watch = document.createElement('p');
  whyLabel.textContent = lessonUi.card.why;
  watchLabel.textContent = lessonUi.card.watch;
  about.append(whyLabel, why, watchLabel, watch);
  const orientation = disclosure(document, 'orientation', lessonUi.card.orientation);
  const side = document.createElement('p');
  const recordLine = document.createElement('p');
  const startsAt = document.createElement('p');
  const fromFirst = control(document, 'from-first', lessonUi.card.fromFirst, undefined, 'back');
  orientation.append(side, recordLine, startsAt, fromFirst);
  const sources = disclosure(document, 'sources', lessonUi.card.sources);
  const sourceList = document.createElement('ul');
  sources.append(sourceList);
  const course = disclosure(document, 'course-basics', libraryUi.crossArea.courseBasics);
  const courseLinks = document.createElement('div');
  courseLinks.setAttribute('data-dojo-library-course-links', '');
  course.append(courseLinks);
  const disclosureGroup = lib('disclosures');
  disclosureGroup.append(about, orientation, sources, course);
  const disclosureSide = shogiPage ? get('rail') : undefined;
  const disclosures = mountLibraryDisclosures(pane, get('instruction'), lib('below-board'),
    disclosureGroup, disclosureSide, shogiPage ? get('tools') : null);

  const playback = lib('playback');
  const modes = lib('modes');
  modes.setAttribute('aria-label', lessonUi.modes.label);
  const play = control(document, 'mode', lessonUi.modes.play, 'play', 'play');
  const watchMode = control(document, 'mode', lessonUi.modes.watch, 'watch', 'watch');
  modes.append(play, watchMode);
  const previous = control(document, 'watch-prev', lessonUi.watch.previous, undefined, 'back');
  const next = control(document, 'watch-next', lessonUi.watch.next, undefined, 'chev');
  const watchPanel = lib('watch');
  watchPanel.prepend(previous);
  watchPanel.append(next);

  const moves = disclosure(document, 'moves', tools.reviewMoves, 'notes', 'moves');
  const timeline = document.createElement('ol');
  timeline.setAttribute('aria-label', tools.movesLabel);
  timeline.setAttribute('data-dojo-library-timeline', '');
  const tryHere = control(document, 'try', libraryUi.tryHere.button, undefined, 'play');
  moves.append(timeline, tryHere);
  const attacks = control(document, 'attacks', dojoUi.lesson.showAttacks, undefined, 'attacks');
  attacks.setAttribute('aria-keyshortcuts', 'A');
  const legendPanel = disclosure(document, 'legend', tools.legend, 'legend');
  legendPanel.append(createShogiMarkLegend(document));
  const boardWords = disclosure(document, 'board-words', dojoUi.board.notesTitle, 'notes', 'words');
  const noteList = document.createElement('ul');
  const attackSummary = document.createElement('p');
  const keys = document.createElement('p');
  keys.textContent = dojoUi.board.keys;
  boardWords.append(noteList, attackSummary, keys);
  const glossary = document.createElement('button');
  glossary.type = 'button';
  glossary.setAttribute('data-dojo-glossary-open', '');
  glossary.setAttribute('aria-haspopup', 'dialog');
  glossary.setAttribute('aria-controls', 'shogi-glossary');
  glossary.append(createDojoIcon(document, 'glossary'), dojoUi.path.glossary);
  get('tools').append(glossary, attacks, moves, boardWords, legendPanel);

  const bindings = new WeakMap();
  const actions = get('actions');
  const doneReplies = lib('done-replies');
  const doneActions = lib('done-actions');
  const doneGroups = lib('done-groups');
  const doneCard = lib('done');
  const doneSeat = document.createComment('library-done');
  doneCard.before(doneSeat);
  host.append(pane);
  const finish = mountBoardMoment(pane, signal);
  let wasDone = false;
  const excerptNote = lib('excerpt-note');
  doneCard.querySelector('h5').textContent = libraryUi.done.heading;
  const feedbackPanel = get('feedback-panel');
  const feedback = get('feedback');
  const feedbackHeading = lib('feedback-heading');
  const hintHistory = get('hint-history');
  const renderHintHistory = shogiPage ? mountDojoHintHistory(hintHistory) : undefined;
  const earlierHints = (renderHintHistory ? [] : [1, 2]).map(tier => {
    const details = disclosure(document, 'earlier-hint', libraryUi.hint.tier(tier));
    details.append(document.createElement('p'));
    lib('earlier-hints').append(details);
    return details;
  });
  const live = get('lesson-live');
  const title = get('title');
  const breadcrumb = get('breadcrumb');
  let currentLesson, currentLine, stepperModel, completedLines;
  let timelineInputs = [];
  let timelineButtons = [];
  let doneGroupLabels = [];

  pane.addEventListener('click', event => {
    const button = event.target.closest('button[data-dojo-action]');
    if (!button || button.getAttribute('aria-disabled') === 'true' || lib('stepper').contains(button)) return;
    const definition = bindings.get(button);
    onAction(button.dataset.dojoAction, definition ? definition.value : button.value, button);
  }, { signal });

  function refreshTimeline(items, busy) {
    if (items.length !== timelineInputs.length || items.some((item, index) => {
      const prior = timelineInputs[index];
      return item.ply !== prior.ply || item.label !== prior.label || item.number !== prior.number;
    })) {
      timelineInputs = items;
      timelineButtons = items.map(({ ply, number, label }) => {
        const item = document.createElement('li');
        const button = control(document, 'jump', label);
        button.setAttribute('data-dojo-library-move', '');
        if (Number.isInteger(number)) item.value = number;
        bindings.set(button, { value: ply });
        item.append(button);
        return button;
      });
      timeline.replaceChildren(...timelineButtons.map(button => button.parentNode));
    }
    for (const [index, { current, moment }] of items.entries()) {
      const button = timelineButtons[index];
      button.parentNode.toggleAttribute('data-dojo-library-moment', Boolean(moment));
      if (current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      setDisabled(button, busy);
    }
  }

  function refreshDone(done) {
    doneCard.hidden = !done;
    excerptNote.hidden = !done?.note;
    excerptNote.textContent = done?.note ?? '';
    if (!done) {
      closeFinish();
      wasDone = false;
      return;
    }
    setDojoSquareText(doneCard.querySelector('p'), done.finish);
    doneReplies.hidden = !done.replies;
    if (done.replies) {
      setDojoSquareText(doneReplies.firstElementChild, done.replies.label);
      actionGroup(document, doneReplies.lastElementChild, done.replies.actions, bindings);
    }
    actionGroup(document, doneActions, done.actions ?? [], bindings);
    const groups = done.groups ?? [];
    if (groups.length !== doneGroupLabels.length || groups.some(({ label }, index) => label !== doneGroupLabels[index])) {
      doneGroupLabels = groups.map(({ label }) => label);
      doneGroups.replaceChildren(...groups.map(({ label }) => {
        const section = document.createElement('section');
        const heading = document.createElement('strong');
        const body = document.createElement('div');
        setDojoSquareText(heading, label);
        section.append(heading, body);
        return section;
      }));
    }
    groups.forEach((group, index) =>
      actionGroup(document, doneGroups.children[index].lastElementChild, group.actions ?? [], bindings));
    if (finish && !wasDone) {
      doneCard.setAttribute('data-dojo-moment-card', '');
      finish.show('line', doneCard, doneCard.querySelector('h5'), () => {
        closeFinish();
        focus(doneCard.querySelector('[data-dojo-primary]')) || focusFallback();
      });
    }
    wasDone = true;
  }

  function closeFinish() {
    if (!finish?.active) return;
    finish.hide();
    doneSeat.after(doneCard);
    doneCard.removeAttribute('data-dojo-moment-card');
  }

  function focus(control) {
    if (!canFocus(control)) return false;
    focusLessonControl(control);
    return true;
  }

  function focusPrimary() {
    return finish?.focusPrimary() || [...pane.querySelectorAll('[data-dojo-primary]')].some(focus);
  }

  function focusCurrentStep() { return focus(stepper.current()); }
  function focusFallback() { return focusPrimary() || focusCurrentStep() || focus(back); }

  function focusEntry() {
    if (shogiPage || !disclosures.stacked()) return focusFallback();
    if (focus(title) && document.activeElement === title) {
      get('lesson-bar').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  function updateLayout() {
    if (!currentLesson) return;
    const narrow = disclosures.stacked();
    disclosures.update(currentLesson, narrow);
    if (stepperModel) stepper.render(...stepperModel, narrow && !shogiPage, completedLines, narrow && shogiPage);
  }

  function render(model) {
    const focused = document.activeElement;
    const before = pane.contains(focused);
    const { lesson, line, mode, busy, done, trial, context, proof: verified, attacks: showAttacks,
      feedback: message, feedbackHeading: heading, hintHistory: hints = [], timeline: items = [] } = model;
    const copy = libraryCopy[lesson.id];
    if (currentLesson !== lesson.id) {
      currentLesson = lesson.id;
      actionGroup(document, courseLinks, model.courseBasics ?? [], bindings);
      course.hidden = !courseLinks.children.length;
      moves.open = false;
      boardWords.open = false;
      legendPanel.open = false;
      title.textContent = copy.title;
      setDojoSquareText(get('prompt'), copy.goal);
      setDojoSquareText(why, copy.about.why);
      setDojoSquareText(watch, copy.about.watch);
      renderLibraryRecord(recordLine, copy.record);
    }
    if (currentLine !== line) {
      currentLine = line;
      setDojoSquareText(lib('line-type'), lessonUi.card.lineType({ type: typeLabel(line, copy), outcome: outcomeLabel(line) }));
      side.textContent = lessonUi.card.side[line.learnerSide];
      renderLibrarySources(sourceList, line);
    }
    const text = copy.lines[line.rowId];
    const caption = context ?? text.context ?? text.name;
    setDojoSquareText(breadcrumb, caption);
    breadcrumb.toggleAttribute('data-dojo-library-duplicate-context', caption === text.name);
    renderLibraryStart(startsAt, fromFirst, line, model.startMove);
    proof.hidden = !verified;
    stepperModel = [lesson, line, copy, busy];
    completedLines = model.completedLines;
    updateLayout();
    setDisabled(fromFirst, busy);
    play.setAttribute('aria-pressed', String(mode === 'play'));
    watchMode.setAttribute('aria-pressed', String(mode === 'watch'));
    playback.hidden = Boolean(trial);
    watchPanel.hidden = mode !== 'watch';
    const ply = model.watchPosition ?? model.positionPly ?? 0;
    const total = model.watchTotal ?? line.moves.length;
    lib('watch-position').textContent = ply
      ? lessonUi.watch.position(line.firstMove + ply - 1, line.firstMove + total - 1)
      : lessonUi.watch.start;
    setDisabled(previous, model.watchPreviousDisabled ?? ply <= 0);
    setDisabled(next, model.watchNextDisabled ?? ply >= total);

    setDojoSquareText(feedback, message);
    setDojoSquareText(feedbackHeading, heading);
    feedbackHeading.hidden = !heading;
    if (renderHintHistory) renderHintHistory(hints);
    else {
      listProse(document, hintHistory, hints);
      hintHistory.hidden = !hints.length;
      earlierHints.forEach((details, index) => {
        details.hidden = index >= hints.length - 1;
        if (details.hidden) details.open = false;
        else if (details.lastElementChild.textContent !== hints[index]) {
          setDojoSquareText(details.lastElementChild, hints[index]);
        }
      });
    }
    feedbackPanel.hidden = !message && !heading && !hints.length;
    actionGroup(document, actions, model.actions ?? [], bindings);
    actions.hidden = !actions.children.length;
    refreshDone(done);
    refreshTimeline(items, busy);
    tryHere.hidden = Boolean(trial);
    setDisabled(tryHere, busy || model.canTry === false);
    attacks.setAttribute('aria-pressed', String(Boolean(showAttacks)));
    listProse(document, noteList, model.notes ?? []);
    noteList.hidden = !noteList.children.length;
    setDojoSquareText(attackSummary, model.attackSummary);
    attackSummary.hidden = !model.attackSummary;
    const announcement = model.announcement ?? message ?? '';
    if (live.textContent !== announcement) live.textContent = announcement;
    if (before && !canFocus(focused)) {
      if (focused !== fromFirst || !focus(orientation.firstElementChild)) focusFallback();
    }
  }

  return {
    pane, render, focusPrimary, focusCurrentStep, focusFallback, focusEntry, updateLayout,
    setVisible(visible) {
      pane.hidden = !visible;
      if (!visible) {
        stepper.close();
        closeFinish();
        wasDone = false;
      }
    },
  };
}
