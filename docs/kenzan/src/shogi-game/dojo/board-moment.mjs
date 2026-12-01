import { canFocus } from './focus.mjs';
import { isShogiGamePage } from './lesson-layout.mjs';

export function mountBoardMoment(pane, signal) {
  if (!isShogiGamePage(pane)) return;
  const document = pane.ownerDocument;
  const game = pane.closest('[data-shogi-game]');
  const layer = document.createElement('div');
  const blocked = new Set();
  const headingId = pane.hasAttribute('data-dojo-library-lesson') ? 'dojo-library-moment' : 'dojo-course-moment';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-modal', 'true');
  layer.setAttribute('aria-labelledby', headingId);
  layer.hidden = true;
  pane.querySelector('.shogi-board-bezel').append(layer);
  let dismiss;
  let activeHeading;

  function buttons() {
    return [...layer.querySelectorAll('button')].filter(button =>
      button.getAttribute('aria-disabled') !== 'true' && canFocus(button));
  }

  function focusPrimary() {
    if (layer.hidden) return false;
    const controls = buttons();
    const target = controls.find(button => button.hasAttribute('data-dojo-primary'))
      ?? controls[0] ?? activeHeading;
    target?.focus({ preventScroll: true });
    return Boolean(target);
  }

  function hide() {
    if (layer.hidden) return;
    layer.hidden = true;
    activeHeading.removeAttribute('id');
    activeHeading.removeAttribute('tabindex');
    activeHeading = undefined;
    dismiss = undefined;
    for (const element of blocked) element.inert = false;
    blocked.clear();
  }

  function show(kind, content, heading, onDismiss) {
    if (!layer.hidden && layer.firstElementChild === content) return;
    hide();
    activeHeading = heading;
    heading.id = headingId;
    heading.tabIndex = -1;
    layer.dataset.dojoBoardMoment = kind;
    layer.replaceChildren(content);
    dismiss = onDismiss;
    layer.hidden = false;
    for (let node = layer; node !== game; node = node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling === node || sibling.inert || sibling.hasAttribute('aria-live') || sibling.getAttribute('role') === 'status') continue;
        sibling.inert = true;
        blocked.add(sibling);
      }
    }
    focusPrimary();
  }

  layer.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (key === 'escape') {
      event.preventDefault();
      event.stopPropagation();
      dismiss?.();
    }
    if (key !== 'tab') return;
    const controls = buttons();
    const edge = event.shiftKey ? controls[0] : controls.at(-1);
    if (edge && event.target !== edge && controls.includes(event.target)) return;
    event.preventDefault();
    (event.shiftKey ? controls.at(-1) : controls[0])?.focus();
  }, { signal });
  signal.addEventListener('abort', hide, { once: true });
  return { show, hide, focusPrimary, get active() { return !layer.hidden; } };
}
