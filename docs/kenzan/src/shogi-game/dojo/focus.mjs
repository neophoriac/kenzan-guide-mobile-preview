export function canFocus(element) {
  return element?.isConnected && !element.matches(':disabled') &&
    !element.closest('[hidden], [inert]') && element.getClientRects().length > 0 &&
    element.ownerDocument.defaultView.getComputedStyle(element).visibility === 'visible';
}

function range(first, second) {
  return { top: Math.min(first.top, second.top), bottom: Math.max(first.bottom, second.bottom) };
}

function hasRoom(box, viewport) {
  return box.bottom - box.top <= viewport.bottom - viewport.top;
}

export function lessonScrollDelta(box, viewport) {
  if (box.top < viewport.top) return box.top - viewport.top;
  if (box.bottom > viewport.bottom) return box.bottom - viewport.bottom;
  return 0;
}

function usableViewport(window, document) {
  const screen = window.visualViewport;
  const styles = window.getComputedStyle(document.documentElement);
  const offset = screen?.offsetTop ?? 0;
  const top = offset + (Number.parseFloat(styles.scrollPaddingTop) || 0);
  const dock = Number.parseFloat(styles.getPropertyValue('--completion-dock-reserve')) || 0;
  const bottomPadding = Number.parseFloat(styles.scrollPaddingBottom) || dock + 8;
  const bottom = offset + (screen?.height ?? document.documentElement.clientHeight) - bottomPadding;
  return { top, bottom };
}

export function revealStickyLessonControl(element, bar, ensureVisible) {
  if (bar.contains(element)) return true;
  const document = element.ownerDocument;
  const window = document.defaultView;
  const viewport = usableViewport(window, document);
  const barBounds = bar.getBoundingClientRect();
  viewport.bottom = Math.min(viewport.bottom, barBounds.top - 4);
  const bounds = element.getBoundingClientRect();
  if (!ensureVisible && (bounds.bottom <= viewport.bottom || bounds.top >= barBounds.bottom)) return true;
  if (!hasRoom(bounds, viewport)) return false;
  const distance = lessonScrollDelta(bounds, viewport);
  if (!distance) return true;
  window.scrollBy({ top: distance, behavior: 'instant' });
  const revealed = element.getBoundingClientRect();
  return revealed.top >= viewport.top - 1 && revealed.bottom <= viewport.bottom + 1;
}

export function revealViewportControl(element) {
  const document = element.ownerDocument;
  const window = document.defaultView;
  const distance = lessonScrollDelta(element.getBoundingClientRect(), usableViewport(window, document));
  if (distance) window.scrollBy({ top: distance, behavior: 'instant' });
}

export function revealBoardAboveBar(board, bar) {
  if (!board.getClientRects().length) return;
  const document = board.ownerDocument;
  const window = document.defaultView;
  const viewport = usableViewport(window, document);
  const occluder = bar.getBoundingClientRect();
  const bounds = board.getBoundingClientRect();
  if (bounds.bottom <= occluder.top || bounds.bottom > occluder.bottom || bounds.top >= occluder.top) return;
  viewport.bottom = Math.min(viewport.bottom, occluder.top - 4);
  if (hasRoom(bounds, viewport) && bounds.bottom > viewport.bottom) {
    window.scrollBy({ top: bounds.bottom - viewport.bottom, behavior: 'instant' });
  }
}

export function focusLessonControl(element) {
  if (!element) return;
  const glossary = element.closest('[data-shogi-game]')?.querySelector('[data-dojo-glossary-dialog][open]');
  if (glossary && !glossary.contains(element)) return;
  element.focus({ preventScroll: true });
  const pane = element.closest('[data-dojo-lesson]');
  if (!pane?.getClientRects().length || pane.hasAttribute?.('data-dojo-sticky') || pane.closest?.('#shogi-game')) return;

  const document = element.ownerDocument;
  const window = document.defaultView;
  const viewport = usableViewport(window, document);
  const target = element.getBoundingClientRect();
  const board = pane.querySelector('[data-dojo-grid]');
  const feedback = pane.querySelector('[data-dojo-feedback]');
  let visible = target;
  if (board.getClientRects().length && feedback.textContent && !element.closest('[data-dojo-instruction], [data-dojo-lesson-bar]')) {
    const boardTop = board.getBoundingClientRect().top;
    const message = feedback.getBoundingClientRect();
    const evidence = range({ top: boardTop, bottom: boardTop }, message);
    const together = range(evidence, target);

    if (hasRoom(together, viewport)) visible = together;
    else if (hasRoom(evidence, viewport)) visible = evidence;
    else if (hasRoom(range(message, target), viewport)) visible = range(message, target);
  }
  const distance = lessonScrollDelta(visible, viewport);
  if (distance) window.scrollBy({ top: distance, behavior: 'instant' });
}

