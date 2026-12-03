import { ui } from './copy/index.mjs';
import libraryUi from './copy/library/ui.mjs';
import { closeShogiPhoneCard, shogiPhoneCardActivation } from '../phone-card.mjs';
import { mountDojoHintHistory } from './hint-history.mjs';
import { isShogiGamePage } from './lesson-layout.mjs';
import { canFocus, focusLessonControl } from './focus.mjs';
import { createDojoIcon, dojoActionIcon } from './icons.mjs';
import { setDojoSquareText } from './square-text.mjs';

function setText(node, text = '') {
  if (node.textContent !== text) node.textContent = text;
}

function showText(node, text) {
  setText(node, text ?? '');
  node.hidden = !text;
}

function showProse(node, text) {
  setDojoSquareText(node, text ?? '');
  node.hidden = !text;
}

function makeAction(document, action, disabled, choiceIndex) {
  const { id, value, label, primary, emphasis } = action;
  const choice = choiceIndex !== undefined;
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.dojoAction = choice ? 'choose' : id;
  if (choice || value !== undefined) button.dataset.dojoValue = value ?? id;
  if (id === 'skip-puzzle') button.setAttribute('aria-describedby', 'dojo-skip-puzzle-note');
  button.disabled = Boolean(disabled || action.disabled);
  button.toggleAttribute('data-dojo-primary', Boolean(primary));
  button.toggleAttribute('data-dojo-emphasis', Boolean(emphasis));
  if (id === 'step') setDojoSquareText(button, label, true);
  else {
    const text = document.createElement('span');
    setDojoSquareText(text, label, true);
    if (choice) {
      const key = String.fromCharCode(65 + choiceIndex);
      const letter = document.createElement('span');
      letter.setAttribute('data-dojo-choice-letter', '');
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = key;
      text.setAttribute('data-dojo-choice-label', '');
      button.setAttribute('aria-keyshortcuts', key);
      button.replaceChildren(letter, text);
    } else button.replaceChildren(createDojoIcon(document, dojoActionIcon(id)), text);
  }
  return button;
}

function makeStep(document, entry, disabled) {
  const item = document.createElement('li');
  const button = makeAction(document, { id: 'step', value: entry.id, label: entry.label }, disabled);
  button.setAttribute('aria-label', entry.name);
  if (entry.current) button.setAttribute('aria-current', 'step');
  if (entry.complete) {
    const badge = document.createElement('span');
    badge.setAttribute('data-dojo-step-badge', '');
    badge.setAttribute('aria-hidden', 'true');
    badge.append(createDojoIcon(document, 'check'));
    button.append(badge);
  }
  item.toggleAttribute('data-dojo-complete', Boolean(entry.complete));
  item.toggleAttribute('data-dojo-current', Boolean(entry.current));
  item.append(button);
  return item;
}

export function courseStepGroups(phases) {
  const [watch, guided, ...practice] = phases;
  return practice.length ? [watch, guided, practice] : phases;
}

function makeStepperItem(document, entry, disabled) {
  if (!Array.isArray(entry)) return makeStep(document, entry, disabled);
  const group = document.createElement('li');
  group.setAttribute('data-dojo-practice-group', '');
  const label = document.createElement('span');
  label.textContent = ui.lesson.step.practiceGroup;
  label.setAttribute('aria-hidden', 'true');
  const steps = document.createElement('ol');
  steps.setAttribute('aria-label', ui.lesson.step.practiceGroup);
  steps.append(...entry.map(step => makeStep(document, step, disabled)));
  group.append(label, steps);
  return group;
}

function setFrameButton(button, action, disabled) {
  button.hidden = !action;
  if (!action) return;
  if (button.dataset.dojoAction !== action.id) {
    button.replaceChildren(createDojoIcon(button.ownerDocument, dojoActionIcon(action.id)), button.querySelector('span'));
    button.dataset.dojoAction = action.id;
  }
  button.disabled = Boolean(disabled || action.disabled);
  button.toggleAttribute('data-dojo-primary', Boolean(action.primary));
  setDojoSquareText(button.querySelector('span'), action.label, true);
}

function usable(element) {
  return element && !element.matches(':disabled') && !element.closest('[hidden], [inert]');
}

export function mountLessonView(root, { onAction, signal, isGlossaryOpen = () => false }) {
  const pane = root.querySelector('[data-dojo-lesson]');
  const document = pane.ownerDocument;
  const get = name => pane.querySelector(`[data-dojo-${name}]`);
  const back = pane.querySelector('[data-dojo-action="path"]');
  if (pane.closest?.('#shogi-game')) back.querySelector('span').textContent = ui.path.title;
  const attacks = pane.querySelector('[data-dojo-action="attacks"]');
  const choices = get('choices');
  const actions = get('actions');
  const leadingActions = get('leading-actions');
  const trailingActions = get('trailing-actions');
  const hint = actions.querySelector('[data-dojo-action="hint"]');
  const hintList = get('hint-history');
  const renderHintHistory = isShogiGamePage(pane) ? mountDojoHintHistory(hintList) : undefined;
  const skipNote = get('skip-puzzle-note');
  const frameTools = get('frame-tools');
  const framePrevious = get('frame-previous');
  const frameNext = get('frame-next');
  const phasesElement = get('phases');
  const queueProgress = get('queue-progress');
  const noteList = get('note-list');
  const movesPanel = get('course-moves');
  const legend = get('legend');
  const sourceLink = get('source');
  const liveRegion = get('lesson-live');
  const donePips = get('done-pips');
  const masteryDots = [...donePips.querySelectorAll('[data-dojo-mastery-dot]')];
  const updates = new WeakMap();
  let announcedKey;
  let legendScope;
  let timeline = { moves: [], ply: 0, disabled: false };

  function choiceButtons() {
    return !choices || choices.hidden ? [] : [...choices.querySelectorAll('button')];
  }

  function reachableChoice(answer) {
    if (!answer || answer.disabled) return;
    if (canFocus(answer)) return answer;
    const key = answer.getAttribute('aria-keyshortcuts');
    const proxy = [...pane.querySelectorAll('[data-shogi-phone-card-choice]')].find(button =>
      button.getAttribute('aria-keyshortcuts') === key);
    if (canFocus(proxy)) return proxy;
  }

  function choiceForShortcut(key) {
    if (!/^[a-z]$/.test(key)) return;
    return reachableChoice(choiceButtons().find(button => button.getAttribute('aria-keyshortcuts') === key.toUpperCase()));
  }

  function actionButton(id, value) {
    const matchesValue = button => value === undefined || button.dataset.dojoValue === String(value);
    if (id === 'choose') return reachableChoice(choiceButtons().find(matchesValue));
    return [...pane.querySelectorAll('button[data-dojo-action]')].find(button =>
      button.dataset.dojoAction === id && matchesValue(button) && usable(button));
  }

  const currentStep = () => phasesElement.querySelector('[data-dojo-current] button');
  const primaryAction = () => [actions.querySelector('[data-dojo-primary]'), frameNext, framePrevious]
    .find(button => usable(button) && button.hasAttribute('data-dojo-primary'));

  function focusTarget(target) {
    if (isGlossaryOpen() || !usable(target)) return false;
    focusLessonControl(target);
    return true;
  }

  function focusFallback() {
    const firstAction = [...actions.querySelectorAll('button'), frameNext, framePrevious].find(usable);
    return focusTarget(primaryAction() ?? actionButton('choose') ?? firstAction ?? [currentStep(), back].find(usable));
  }

  function activateControl(event) {
    const button = event.target.closest('button[data-dojo-action]');
    if (event.type === shogiPhoneCardActivation) {
      if (!button) return;
      event.preventDefault();
      const body = button.closest('[data-shogi-phone-card-body][inert]');
      if (!body || button.disabled || button.getAttribute('aria-disabled') === 'true' || button.closest('[hidden]') ||
          button.closest('[inert]') !== body || body.parentElement.closest('[inert]')) return;
    } else if (!usable(button)) return;
    const { dojoAction, dojoValue } = button.dataset;
    if (dojoAction === 'history-ply') closeShogiPhoneCard(button);
    onAction(dojoAction, dojoValue);
  }
  pane.addEventListener('click', activateControl, { signal });
  pane.addEventListener(shogiPhoneCardActivation, activateControl, { signal });

  function refreshList(element, values, create, extra) {
    const key = JSON.stringify([values, extra]);
    if (updates.get(element) === key) return;
    updates.set(element, key);
    element.replaceChildren(...values.map(create));
  }

  function listProse(text) {
    const item = document.createElement('li');
    setDojoSquareText(item, text);
    return item;
  }

  function renderMoves() {
    if (!movesPanel?.open) return;
    const { moves, ply, disabled } = timeline;
    const list = movesPanel.querySelector('ol');
    const entries = moves.length ? [libraryUi.lesson.watch.start, ...moves] : [];
    refreshList(list, entries, (label, index) => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.dojoAction = 'history-ply';
      button.dataset.dojoValue = String(index);
      setDojoSquareText(button, label, true);
      row.append(button);
      return row;
    });
    [...list.querySelectorAll('button')].forEach((button, index) => {
      button.disabled = disabled;
      if (index === ply) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    movesPanel.querySelector('p').hidden = Boolean(moves.length);
  }

  movesPanel?.addEventListener('toggle', renderMoves, { signal });

  function announce(message) {
    if (message === undefined) return;
    const { key, text } = typeof message === 'string' ? { text: message } : message;
    if (key !== announcedKey || text !== liveRegion.textContent) {
      announcedKey = key;
      liveRegion.replaceChildren(document.createTextNode(text ?? ''));
    }
  }


  function render({ title, breadcrumb, prompt, tally, par, feedback, phase, phases = [], queue,
    actions: available = [], choices: answers = [], showAttacks = null, notes = [], source,
    done = false, doneNote, variantNote, opponent, disabled = false, announcement,
    stepAnnouncement, attackSummary, mastered, withoutHelpNote, hintHistory = [],
    hintDetails = [], feedbackIsHint = false,
    doneSeal, doneTitle, stepsLeft, chapterDone, suggestedOpponent, masteryLine, playChapterSeal,
    masteryCount = 0, solved = false, placementIntro, legendScope: scope, legendOpen = false,
    moves = [], historyPly = moves.length, historyDisabled = false }) {
    const focused = document.activeElement;
    const prior = pane.contains(focused) ? focused.dataset.dojoAction : undefined;
    const priorValue = prior && focused.dataset.dojoValue;
    const idea = phase === 'idea';
    setText(get('title'), title);
    setDojoSquareText(get('breadcrumb'), breadcrumb);
    showProse(get('prompt'), done ? '' : prompt);
    showProse(get('placement-intro'), placementIntro);
    get('done-heading').hidden = !done;
    get('done-heading').toggleAttribute('data-dojo-complete', Boolean(chapterDone));
    get('done-seal').toggleAttribute('data-dojo-chapter-stamping', Boolean(chapterDone && playChapterSeal));
    setText(get('done-title'), doneTitle);
    setText(get('done-seal'), done ? doneSeal : '');
    showProse(get('done-steps-left'), stepsLeft);
    showProse(get('chapter-done'), chapterDone);
    const suggestion = get('chapter-suggested-opponent');
    suggestion.hidden = !suggestedOpponent;
    refreshList(get('chapter-opponent-action'), suggestedOpponent ? [suggestedOpponent] : [],
      definition => makeAction(document, definition, disabled), disabled);
    donePips.hidden = !done;
    for (const [index, dot] of masteryDots.entries()) dot.toggleAttribute('data-dojo-filled', index < masteryCount);
    const tallyText = idea || opponent ? '' : tally;
    showText(get('tally'), tallyText);
    get('tally-row').hidden = !tallyText;
    showText(get('par-note'), !idea && !opponent && par ? (par === true ? ui.tally.parNote : par) : '');
    if (!idea && !opponent && par) get('tally').setAttribute('aria-describedby', 'dojo-par-note');
    else get('tally').removeAttribute('aria-describedby');
    showProse(get('without-help'), done ? withoutHelpNote : '');
    showText(get('cpu-level'), idea || done ? '' : opponent);

    frameTools.hidden = !idea;
    setText(get('frame-tally'), idea ? tally : '');
    setFrameButton(framePrevious, idea && available.find(({ id }) => id === 'idea-prev'), disabled);
    setFrameButton(frameNext, idea && available.find(({ id }) => id === 'idea-next' || id === 'try'), disabled);
    phasesElement.hidden = Boolean(queue);
    refreshList(phasesElement, queue ? [] : courseStepGroups(phases), (entry, index) => {
      const item = makeStepperItem(document, entry, disabled);
      if (index) {
        const separator = createDojoIcon(document, 'chev');
        separator.setAttribute('data-dojo-step-separator', '');
        item.append(separator);
      }
      return item;
    }, disabled);
    queueProgress.hidden = !queue;
    if (queue) {
      queueProgress.max = queue.total;
      queueProgress.value = queue.index;
    }

    if (renderHintHistory) renderHintHistory(hintDetails);
    else {
      hintList.hidden = !hintHistory.length;
      refreshList(hintList, hintHistory, listProse);
    }
    const message = renderHintHistory && feedbackIsHint ? '' : feedback;
    setDojoSquareText(get('feedback'), message);
    const feedbackLine = get('feedback-line');
    feedbackLine.hidden = !message;
    feedbackLine.toggleAttribute('data-dojo-solved', solved);
    get('solved-icon').toggleAttribute('hidden', !solved || !message);
    showProse(get('mastery-line'), masteryLine);
    get('mastered-stamp').hidden = !mastered;
    const hasHints = renderHintHistory ? hintDetails.length : hintHistory.length;
    get('feedback-panel').hidden = !message && !hasHints && !mastered;
    showProse(get('done-note'), done ? doneNote : '');
    showProse(get('side-note'), variantNote);
    back.disabled = disabled;
    attacks.disabled = disabled;
    attacks.hidden = done || showAttacks === null;
    attacks.setAttribute('aria-pressed', String(Boolean(showAttacks)));

    choices.hidden = !answers.length;
    refreshList(choices, answers, (definition, index) => makeAction(document, definition, disabled, index), disabled);
    if (answers.length) {
      attacks.removeAttribute('aria-keyshortcuts');
      attacks.removeAttribute('title');
    } else if (!attacks.hasAttribute('aria-keyshortcuts')) {
      attacks.setAttribute('aria-keyshortcuts', 'A');
      attacks.setAttribute('title', ui.lesson.shortcut({ key: 'A' }));
    }
    const railActions = idea ? [] : available;
    skipNote.hidden = !railActions.some(({ id }) => id === 'skip-puzzle');
    const hintIndex = railActions.findIndex(({ id }) => id === 'hint');
    const hintAction = railActions[hintIndex];
    hint.hidden = !hintAction;
    hint.disabled = Boolean(disabled || hintAction?.disabled);
    hint.toggleAttribute('data-dojo-primary', Boolean(hintAction?.primary));
    if (hintAction) {
      let label = hint.querySelector('span');
      if (!label) {
        label = document.createElement('span');
        hint.replaceChildren(createDojoIcon(document, 'hint'), label);
      }
      setDojoSquareText(label, hintAction.label, true);
    }
    actions.hidden = !railActions.length;
    const makeRailAction = definition => makeAction(document, definition, disabled);
    refreshList(leadingActions, hintAction ? railActions.slice(0, hintIndex) : railActions, makeRailAction, disabled);
    refreshList(trailingActions, hintAction ? railActions.slice(hintIndex + 1) : [], makeRailAction, disabled);

    if (legendScope !== scope) {
      legendScope = scope;
      legend.open = legendOpen;
    }
    legend.hidden = false;
    legend.toggleAttribute('inert', disabled);
    get('notes').toggleAttribute('inert', disabled);
    movesPanel?.toggleAttribute('inert', disabled);
    timeline = { moves, ply: historyPly, disabled: historyDisabled };
    renderMoves();
    showProse(get('note'), idea ? notes[0] : '');
    const labels = [...new Set(idea ? notes.slice(1) : notes)];
    noteList.hidden = !labels.length;
    refreshList(noteList, labels, listProse);
    showProse(get('attack-summary'), attackSummary);
    sourceLink.hidden = !source?.url;
    if (source?.url) {
      sourceLink.href = source.url;
      setDojoSquareText(sourceLink, source.label ?? source.title ?? ui.board.sourceDefault, true);
    }

    announce(announcement ?? stepAnnouncement);
    if (prior && (!focused.isConnected || !usable(focused))) {
      if (idea && prior === 'idea-prev' && focusTarget(frameNext)) return;
      if (!focusTarget(actionButton(prior, priorValue))) focusFallback();
    }
  }

  return {
    render,
    setVisible(visible) {
      pane.hidden = !visible;
      if (!visible) legendScope = undefined;
    },
    focus(id = 'path', value) { return focusTarget(actionButton(id, value)) || focusFallback(); },
    choiceForShortcut,
    focusFallback,
    focusPrimary() { return focusTarget(primaryAction()); },
    focusCurrentStep() { return focusTarget(currentStep()); },
    isGlossaryOpen,
  };
}

