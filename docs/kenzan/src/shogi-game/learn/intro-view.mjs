import { setSquareText } from '../square-reference.mjs';

const VIEWPORT_GUTTER = 12;

function fitCenter(center, size, start, end) {
  return Math.min(Math.max(center, start + size / 2), end - size / 2);
}

function trackBoardPosition(dialog, board) {
  const { defaultView: window, documentElement: page } = dialog.ownerDocument;
  const viewport = window.visualViewport;
  const tracking = new AbortController();
  const events = { signal: tracking.signal, passive: true };
  let frame;

  function position(revealBoard = false) {
    let boardBounds = board.getBoundingClientRect();
    const pageStyle = window.getComputedStyle(page);
    const screenHeight = viewport?.height ?? page.clientHeight;
    const topGap = Number.parseFloat(pageStyle.scrollPaddingTop) || 0;
    const bottomGap = Number.parseFloat(pageStyle.scrollPaddingBottom)
      || Number.parseFloat(pageStyle.getPropertyValue('--completion-dock-reserve')) || 0;
    const useScrollPadding = topGap + bottomGap < screenHeight / 2;
    const left = (viewport?.offsetLeft ?? 0) + VIEWPORT_GUTTER;
    const right = left + (viewport?.width ?? page.clientWidth) - 2 * VIEWPORT_GUTTER;
    const top = (viewport?.offsetTop ?? 0) + Math.max(VIEWPORT_GUTTER, useScrollPadding ? topGap : 0);
    const bottom = (viewport?.offsetTop ?? 0) + screenHeight - Math.max(VIEWPORT_GUTTER, useScrollPadding ? bottomGap : 0);
    dialog.style.setProperty('--shogi-intro-width', `${Math.min(boardBounds.width, right - left)}px`);
    dialog.style.setProperty('--shogi-intro-height', `${bottom - top}px`);
    const { width, height } = dialog.getBoundingClientRect();
    const boardY = boardBounds.top + boardBounds.height / 2;
    if (revealBoard && Math.abs(fitCenter(boardY, height, top, bottom) - boardY) > 1) {
      board.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
      boardBounds = board.getBoundingClientRect();
    }
    const x = fitCenter(boardBounds.left + boardBounds.width / 2, width, left, right);
    const y = fitCenter(boardBounds.top + boardBounds.height / 2, height, top, bottom);
    dialog.style.setProperty('--shogi-intro-x', `${x}px`);
    dialog.style.setProperty('--shogi-intro-y', `${y}px`);
  }

  function schedule() {
    if (frame !== undefined) return;
    frame = window.requestAnimationFrame(() => {
      frame = undefined;
      if (dialog.open) position();
    });
  }

  position(true);
  const sizes = new window.ResizeObserver(schedule);
  sizes.observe(board);
  sizes.observe(dialog);
  window.addEventListener('scroll', schedule, { ...events, capture: true });
  window.addEventListener('resize', schedule, events);
  viewport?.addEventListener('resize', schedule, events);
  viewport?.addEventListener('scroll', schedule, events);
  return () => {
    tracking.abort();
    sizes.disconnect();
    if (frame !== undefined) window.cancelAnimationFrame(frame);
  };
}

export function renderLessonSources(list, references) {
  const document = list.ownerDocument;
  list.replaceChildren(...references.map(({ title, url }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    setSquareText(link, title, true);
    item.append(link);
    return item;
  }));
}

export function mountLessonIntro(root, signal) {
  const trigger = root.querySelector('[data-shogi-learn-intro-open]');
  const dialog = root.querySelector('[data-shogi-learn-intro]');
  const board = root.querySelector('[data-shogi-grid]');
  const start = dialog.querySelector('[data-shogi-intro-start]');
  const sources = dialog.querySelector('details');
  const get = name => dialog.querySelector(`[data-shogi-intro-${name}]`);
  let stopPositioning;
  function stop() {
    stopPositioning?.();
    stopPositioning = undefined;
  }
  function close() {
    stop();
    if (dialog.open) dialog.close();
  }

  function open(automatic) {
    if (dialog.open || signal.aborted) return false;
    sources.open = false;
    start.textContent = automatic ? 'Start lesson' : 'Got it!';
    dialog.showModal();
    stop();
    stopPositioning = trackBoardPosition(dialog, board);
    return true;
  }

  trigger.addEventListener('click', () => open(false), { signal });
  start.addEventListener('click', close, { signal });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') event.stopPropagation();
  }, { signal });
  dialog.addEventListener('close', () => { if (!dialog.open) stop(); }, { signal });
  signal.addEventListener('abort', close, { once: true });

  return {
    open,
    close,
    render({ title, goal, notes, references }) {
      trigger.hidden = !notes;
      setSquareText(get('title'), title);
      setSquareText(get('goal'), goal);
      for (const name of ['benefit', 'watch', 'insight']) {
        const text = get(name);
        text.parentElement.hidden = !notes?.[name];
        setSquareText(text, notes?.[name] ?? '');
      }
      sources.hidden = !references.length;
      renderLessonSources(get('links'), references);
    },
  };
}
