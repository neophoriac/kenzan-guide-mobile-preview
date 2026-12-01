import { ui } from './copy/index.mjs';
import { createDojoIcon } from './icons.mjs';
import { isShogiGamePage } from './lesson-layout.mjs';
import { renderRankPlate } from './rank-plate.mjs';

const copy = ui.path;

function element(tag, name, text) {
  const node = document.createElement(tag);
  if (name) node.setAttribute('data-dojo-' + name, '');
  if (text) node.textContent = text;
  return node;
}

function addButtonIcon(control, icon) {
  const label = element('span', 'path-button-label', control.textContent);
  control.replaceChildren(createDojoIcon(document, icon), label);
  return label;
}

function button(id, value, label, icon) {
  const control = element('button', null, label);
  control.type = 'button';
  control.dataset.dojoAction = id;
  control.dataset.dojoValue = value;
  if (icon) addButtonIcon(control, icon);
  return control;
}

function seal(text) {
  const glyph = element('span', 'seal', text);
  glyph.lang = 'ja';
  return glyph;
}

function chapterButton(chapter, selected, stamp, sensei) {
  const control = button('chapter-select', chapter.id);
  control.dataset.dojoChapter = chapter.id;
  control.toggleAttribute('data-dojo-complete', chapter.complete);
  control.toggleAttribute('data-dojo-chapter-flash', stamp);
  if (selected) control.setAttribute('aria-current', 'true');
  const smallSeal = seal(chapter.seal);
  smallSeal.setAttribute('aria-hidden', 'true');
  smallSeal.toggleAttribute('data-dojo-stamping', stamp);
  const values = { done: chapter.completed, total: chapter.skills.length };
  const title = element('span', 'chapter-title', sensei ? chapter.title : chapter.id + ' · ' + chapter.title);
  const count = element('span', 'chapter-count', copy.chapterCount(values));
  count.className = 'sr-only';
  const shortCount = element('span', 'chapter-count-short', copy.chapterCountShort(values));
  shortCount.setAttribute('aria-hidden', 'true');
  const bar = element('span', 'chapter-progress');
  bar.setAttribute('aria-hidden', 'true');
  const fill = element('span', 'chapter-progress-fill');
  fill.style.inlineSize = (values.done / values.total * 100) + '%';
  bar.append(fill);
  control.append(smallSeal, title, count, shortCount, bar);
  return control;
}

function mastery(count) {
  const dots = element('span', 'mastery');
  dots.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 3; index++) {
    const dot = element('span', 'mastery-dot');
    dot.toggleAttribute('data-dojo-filled', index < count);
    dots.append(dot);
  }
  return dots;
}

function chapterDetail(chapter, location, stamp, sensei) {
  const sealGlyph = seal(chapter.seal);
  sealGlyph.setAttribute('role', 'img');
  const sealLabel = copy.sealLabel({ seal: chapter.seal, reading: chapter.sealReading });
  sealGlyph.setAttribute('aria-label', sealLabel);
  sealGlyph.title = sealLabel;
  sealGlyph.toggleAttribute('data-dojo-stamping', stamp);
  const heading = element('div', 'chapter-heading');
  heading.toggleAttribute('data-dojo-complete', chapter.complete);
  const title = element('h6', 'chapter-title', chapter.title);
  title.tabIndex = -1;
  heading.append(title, sealGlyph);
  const list = element('ul', 'skill-list');
  for (const skill of chapter.skills) {
    const row = element('li', 'skill-row');
    const action = button('skill', skill.id);
    const status = copy.status[skill.status];
    const chevron = sensei ? createDojoIcon(document, 'chev') : element('span', 'skill-chevron');
    chevron.setAttribute('aria-hidden', 'true');
    action.setAttribute('aria-label', copy.lessonName({
      title: skill.title, status, mastery: copy.mastery({ count: skill.cleanSolves }),
    }));
    action.append(element('span', 'skill-name', skill.title), mastery(skill.cleanSolves),
      element('span', 'skill-status', status), chevron);
    if (location?.skillId === skill.id) action.setAttribute('aria-current', 'step');
    row.append(action);
    if (skill.problemCount) {
      row.append(button('problems', skill.id, copy.extraProblems({ count: skill.problemCount }), sensei ? 'tactic' : undefined));
    }
    list.append(row);
  }
  const note = element('p', 'mastery-note', copy.masteryNote);
  const start = button('chapter-start', chapter.id, copy[chapter.action], sensei ? 'next' : undefined);
  if (sensei) start.setAttribute('data-dojo-primary', '');
  const children = [heading, element('p', 'chapter-summary', chapter.summary), list, note, start];
  if (chapter.complete && chapter.opponent) {
    const { id, name, rank } = chapter.opponent;
    const suggestion = element('div', 'opponent');
    suggestion.append(element('strong', null, copy.opponentLabel), element('p', null, copy.opponentNote),
      button('opponent', id, copy.opponentAction({ name, rank }), sensei ? 'opponent' : undefined));
    children.push(suggestion);
  }
  return children;
}

export function mountPathView(root, { onAction, signal, chapterLinks }) {
  const pane = root.querySelector('[data-dojo-path]');
  const chapters = pane.querySelector('[data-dojo-chapters]');
  const detail = pane.querySelector('[data-dojo-chapter-detail]');
  const announcementNode = pane.querySelector('[data-dojo-announcement]');
  const actionNode = id => pane.querySelector('[data-dojo-action="' + id + '"]');
  const continueButton = actionNode('continue');
  const placement = actionNode('placement');
  const placementActions = pane.querySelector('[data-dojo-placement-actions]');
  const finishPlacement = actionNode('placement-finish');
  const discardPlacement = actionNode('placement-discard');
  const review = actionNode('review');
  const notes = pane.querySelector('[data-dojo-path-note]');
  const sensei = isShogiGamePage(pane);
  const plateHost = sensei ? element('div', 'rank-slot') : undefined;
  const labels = new Map();
  if (sensei) {
    pane.querySelector('[data-dojo-path-title]').after(element('p', 'path-tagline', copy.tagline), plateHost);
    for (const [control, icon] of [[continueButton, 'next'], [placement, 'path'], [finishPlacement, 'check'],
      [discardPlacement, 'close'], [review, 'again']]) {
      labels.set(control, addButtonIcon(control, icon));
    }
  }

  const setLabel = (control, text) => { (labels.get(control) ?? control).textContent = text; };
  let currentRank;
  let currentList;
  let currentDetail;
  let currentNotes;
  pane.addEventListener('click', event => {
    const control = event.target.closest('button[data-dojo-action]');
    if (control && !control.disabled) onAction(control.dataset.dojoAction, control.dataset.dojoValue);
  }, { signal });
  pane.addEventListener('focusin', event => event.target.scrollIntoView?.({ block: 'nearest' }), { signal });

  function focus(id = 'continue', value) {
    const buttons = [...pane.querySelectorAll('[data-dojo-action="' + id + '"]')];
    const target = buttons.find(control => !control.hidden && (value === undefined || control.dataset.dojoValue === String(value)))
      ?? [...pane.querySelectorAll('[data-dojo-path-actions] button')].find(control => !control.hidden)
      ?? chapters.querySelector('[aria-current]');
    target?.focus();
    return Boolean(target);
  }

  function focusChapterHeading() {
    const style = pane.ownerDocument.defaultView.getComputedStyle(pane);
    if (style.getPropertyValue('--dojo-path-stacked').trim() !== '1') return false;
    const title = detail.querySelector('h6[data-dojo-chapter-title]');
    if (!title) return false;
    title.focus({ preventScroll: true });
    // Bring the chapter's lessons into view, not just its heading.
    detail.scrollIntoView?.({ block: 'nearest', behavior: 'instant' });
    return true;
  }

  function render({ parts, location, selectedChapter, continueLabel, canPlace, placementRun, reviewCount,
    stamped = [], headerNotes = [], announcement = '' }, { focusChapter = false } = {}) {
    const focused = pane.contains(document.activeElement) ? document.activeElement : null;
    continueButton.hidden = !continueLabel;
    setLabel(continueButton, continueLabel ?? '');
    const allChapters = parts.flatMap(part => part.chapters);
    if (plateHost) {
      const cleared = allChapters.filter(chapter => chapter.complete).length;
      if (cleared !== currentRank) {
        currentRank = cleared;
        const plate = renderRankPlate(document, cleared);
        plate.append(continueButton);
        plateHost.replaceChildren(plate);
        if (focused === continueButton && !continueButton.hidden) continueButton.focus({ preventScroll: true });
      }
    }
    placement.hidden = !canPlace;
    placementActions.hidden = !placementRun;
    discardPlacement.hidden = !placementRun;
    finishPlacement.hidden = !placementRun || Boolean(placementRun.primary);
    if (placementRun) {
      const { id, n, total } = placementRun;
      discardPlacement.dataset.dojoValue = id;
      finishPlacement.dataset.dojoValue = id;
      if (!finishPlacement.hidden) setLabel(finishPlacement, copy.finishSkipAhead({ n, total }));
    }
    if (placementRun?.primary) continueButton.dataset.dojoValue = placementRun.id;
    else delete continueButton.dataset.dojoValue;
    review.hidden = !reviewCount;
    if (reviewCount) setLabel(review, copy.review({ count: reviewCount }));
    if (announcementNode.textContent !== announcement) announcementNode.textContent = announcement;
    const noteKey = JSON.stringify(headerNotes);
    if (noteKey !== currentNotes) {
      currentNotes = noteKey;
      notes.replaceChildren(...headerNotes.map(label => element('p', null, label)));
    }
    const listKey = JSON.stringify([parts.map(part => part.chapters.map(({ id, completed, complete }) => [id, completed, complete])),
      selectedChapter, stamped]);
    if (listKey !== currentList) {
      currentList = listKey;
      chapters.replaceChildren(...parts.map(part => {
        const section = element('section', 'part');
        section.append(element('h5', 'part-title', part.title), ...part.chapters.map(chapter =>
          chapterButton(chapter, chapter.id === selectedChapter, stamped.includes(chapter.id), sensei)));
        return section;
      }));
    }
    const chapter = allChapters.find(value => value.id === selectedChapter);
    const detailKey = JSON.stringify([chapter, location?.skillId, stamped.includes(selectedChapter)]);
    if (detailKey !== currentDetail) {
      currentDetail = detailKey;
      if (chapter) {
        const children = chapterDetail(chapter, location, stamped.includes(selectedChapter), sensei);
        if (chapterLinks) children.push(chapterLinks(chapter.id));
        detail.replaceChildren(...children);
      }
    }
    if (focusChapter && focusChapterHeading()) return;
    if (focused && (!focused.isConnected || focused.hidden)) {
      if (focused.hasAttribute('data-dojo-chapter-title') && focusChapterHeading()) return;
      focus(focused.dataset.dojoAction, focused.dataset.dojoValue);
    }
  }

  return { render, focus, setVisible: visible => { pane.hidden = !visible; } };
}
