import { isShogiGamePage } from './lesson-layout.mjs';
import { canFocus, focusLessonControl, revealBoardAboveBar, revealStickyLessonControl, revealViewportControl } from './focus.mjs';

export function mountDojoLessonChrome(root, { signal, lesson, board, glossary }) {
  if (isShogiGamePage(root)) {
    return { setVisible() {}, isGlossaryOpen: glossary.isGlossaryOpen, feedbackChanged() {} };
  }
  const document = root.ownerDocument;
  const window = document.defaultView;
  const pane = root.querySelector('[data-dojo-lesson]');
  const bar = pane.querySelector('[data-dojo-feedback-actions]');
  const feedback = pane.querySelector('[data-dojo-feedback]');
  const actions = pane.querySelector('[data-dojo-actions]');
  const grid = pane.querySelector('[data-dojo-grid]');
  const back = pane.querySelector('[data-dojo-action="path"]');
  const rail = pane.querySelector('[data-dojo-rail]');
  const instruction = pane.querySelector('[data-dojo-instruction]');
  const phone = window.matchMedia('(width<37.5rem)');
  const viewport = window.visualViewport;
  const token = Symbol();
  let visible = false;
  let inViewport = false;
  let bridge;
  let railBridge;
  let releaseRail;
  let blockedControl;
  let revealFocused = false;
  let revealBoard = false;
  let frame;

  const phoneLessonVisible = () => visible && inViewport && phone.matches;

  function clearSticky() {
    if (!pane.hasAttribute('data-dojo-sticky')) return;
    pane.removeAttribute('data-dojo-sticky');
    pane.style.removeProperty('--dojo-bar-height');
    pane.style.removeProperty('--dojo-bar-bottom');
  }

  function updateSticky() {
    frame = undefined;
    const ensureVisible = revealFocused;
    const feedbackChanged = revealBoard;
    revealFocused = false;
    revealBoard = false;
    if (!phoneLessonVisible()) return clearSticky();
    const active = document.activeElement;
    if (active !== blockedControl) blockedControl = undefined;
    const layoutHeight = document.documentElement.clientHeight || window.innerHeight;
    const height = viewport?.height ?? layoutHeight;
    const rem = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
    if (blockedControl || height < 28 * rem || (!feedback.textContent && actions.hidden)) return clearSticky();

    if (!pane.hasAttribute('data-dojo-sticky')) pane.setAttribute('data-dojo-sticky', '');
    const barHeight = bar.getBoundingClientRect().height;
    if (!barHeight || barHeight > height * .4) return clearSticky();
    const bottom = Math.max(0, layoutHeight - height - (viewport?.offsetTop ?? 0));
    pane.style.setProperty('--dojo-bar-height', Math.ceil(barHeight) + 'px');
    pane.style.setProperty('--dojo-bar-bottom', bottom + 'px');

    if (feedbackChanged && !glossary.isGlossaryOpen()) revealBoardAboveBar(grid, bar);
    if (pane.contains(active) && canFocus(active) && !revealStickyLessonControl(active, bar, ensureVisible)) {
      blockedControl = active;
      clearSticky();
      revealViewportControl(active);
    }
  }

  function schedule() {
    if (phoneLessonVisible() && frame === undefined) frame = window.requestAnimationFrame(updateSticky);
  }

  function focusLesson() {
    if (glossary.isGlossaryOpen() || lesson.focusPrimary() || lesson.focusCurrentStep()) return;
    if (canFocus(back)) focusLessonControl(back);
    else board.focus();
  }

  function updatePhone() {
    const nextRailBridge = visible && inViewport && !phone.matches && rail ? window.kenzanGuideChrome : undefined;
    if (railBridge !== nextRailBridge) {
      releaseRail?.();
      railBridge = nextRailBridge;
      releaseRail = railBridge?.protectLessonRail?.(rail, instruction, focusLesson);
    }
    const next = phoneLessonVisible() ? window.kenzanGuideChrome : undefined;
    if (bridge !== next) {
      bridge?.releaseSuppression(token);
      bridge = next;
      const displaced = bridge?.requestSuppression(token);
      if (displaced) focusLesson();
    }
    if (phoneLessonVisible()) schedule();
    else {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      blockedControl = undefined;
      revealFocused = false;
      revealBoard = false;
      clearSticky();
    }
  }

  const sizes = new window.ResizeObserver(schedule);
  sizes.observe(bar);
  phone.addEventListener('change', updatePhone, { signal });
  viewport?.addEventListener('resize', schedule, { signal });
  viewport?.addEventListener('scroll', schedule, { signal });
  window.addEventListener('resize', updatePhone, { signal });
  document.addEventListener('focusin', () => {
    if (!phoneLessonVisible()) return;
    revealFocused = true;
    schedule();
  }, { signal });
  document.addEventListener('focusout', () => { if (visible && blockedControl) schedule(); }, { signal });

  const intersection = new window.IntersectionObserver(entries => {
    if (!visible || signal.aborted) return;
    const entered = entries.at(-1)?.isIntersecting ?? false;
    if (entered === inViewport) return;
    inViewport = entered;
    updatePhone();
  });

  function setVisible(value) {
    if (visible === value) return;
    visible = value;
    inViewport = false;
    if (visible) intersection.observe(pane);
    else {
      intersection.unobserve(pane);
      intersection.takeRecords();
    }
    updatePhone();
  }

  signal.addEventListener('abort', () => {
    setVisible(false);
    sizes.disconnect();
    intersection.disconnect();
  }, { once: true });
  return {
    setVisible, isGlossaryOpen: glossary.isGlossaryOpen,
    feedbackChanged() {
      if (!phoneLessonVisible()) return;
      revealBoard = true;
      schedule();
    },
  };
}
