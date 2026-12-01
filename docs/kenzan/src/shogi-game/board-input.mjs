const BUTTON = '.shogi-square, .shogi-hand-piece';

function squareAtPoint(rect, x, y, squareAt) {
  if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) return '';
  const file = Math.floor((x - rect.left) * 9 / rect.width);
  const rank = Math.floor((y - rect.top) * 9 / rect.height);
  return squareAt(rank * 9 + file);
}

export function mountBoardInput({ surface, board, squareAt, getIntent, showTargets, onDrop, signal,
  dataAttribute = name => `data-${name}` }) {
  let press;
  let suppressClick = false;
  let returning;

  function moveGhost(drag, left, top) {
    drag.ghost.style.translate = `${left}px ${top}px`;
  }

  function clearPress() {
    const current = press;
    press = undefined;
    if (!current) return;
    if (surface.hasPointerCapture(current.id)) surface.releasePointerCapture(current.id);
    current.button.classList.remove('shogi-drag-origin');
    showTargets();
  }

  function cancel() {
    if (press?.ghost) suppressClick = true;
    press?.ghost?.remove();
    if (returning) {
      returning.motion.cancel();
      returning.ghost.remove();
      returning.button.classList.remove('shogi-drag-returning');
    }
    returning = undefined;
    clearPress();
  }

  surface.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancel();
    suppressClick = false;
    const button = event.target.closest(BUTTON);
    const pieceSide = button?.getAttribute(dataAttribute('piece-side'));
    if (!pieceSide) return;
    const origin = button.getAttribute(dataAttribute('square')) ?? `${button.getAttribute(dataAttribute('piece-type'))}*`;
    const intent = getIntent(origin, pieceSide);
    if (!intent) return;
    const image = button.querySelector('img');
    press = { ...intent, origin, button, image, id: event.pointerId, x: event.clientX, y: event.clientY };
    if (intent.inspect) showTargets('inspect', intent.inspect, origin);
  }, { signal });

  window.addEventListener('pointermove', event => {
    const current = press;
    if (!current?.move?.size || event.pointerId !== current.id) return;
    if (!current.ghost) {
      const distance = Math.hypot(event.clientX - current.x, event.clientY - current.y);
      if (distance < (event.pointerType === 'touch' ? 8 : 4)) return;
      current.rect = current.image.getBoundingClientRect();
      current.boardRect = board.getBoundingClientRect();
      current.ghost = current.image.cloneNode();
      current.ghost.classList.add('shogi-drag-piece');
      current.ghost.style.filter = getComputedStyle(current.image).filter;
      current.ghost.style.width = `${current.rect.width}px`;
      current.ghost.style.height = `${current.rect.height}px`;
      document.body.append(current.ghost);
      current.button.classList.add('shogi-drag-origin');
      surface.setPointerCapture(event.pointerId);
      showTargets('drag', current.move, current.origin);
    }
    const left = current.rect.left + event.clientX - current.x;
    const top = current.rect.top + event.clientY - current.y;
    moveGhost(current, left, top);
    const target = squareAtPoint(current.boardRect, event.clientX, event.clientY, squareAt);
    if (target !== current.target) {
      current.target = target;
      showTargets('drag', current.move, current.origin, target);
    }
  }, { signal });

  window.addEventListener('pointerup', event => {
    const current = press;
    if (event.pointerId !== current?.id) return;
    clearPress();
    if (!current.ghost) return;
    suppressClick = true;
    const target = squareAtPoint(current.boardRect, event.clientX, event.clientY, squareAt);
    const from = current.ghost.getBoundingClientRect();
    if (current.move.has(target) && onDrop(current.origin, target, from)) {
      current.ghost.remove();
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.ghost.remove();
      return;
    }
    current.button.classList.add('shogi-drag-returning');
    const motion = current.ghost.animate({ translate: [
      `${from.left}px ${from.top}px`, `${current.rect.left}px ${current.rect.top}px`,
    ] }, { duration: 150, easing: 'ease-out', fill: 'forwards' });
    motion.finished.catch(() => {}).finally(() => {
      current.ghost.remove();
      if (returning?.ghost !== current.ghost) return;
      returning = undefined;
      current.button.classList.remove('shogi-drag-returning');
    });
    returning = { ghost: current.ghost, button: current.button, motion };
  }, { signal });

  surface.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true, signal });
  window.addEventListener('pointercancel', event => {
    if (event.pointerId === press?.id) cancel();
  }, { signal });
  surface.addEventListener('lostpointercapture', event => {
    if (event.target === surface && event.pointerId === press?.id) cancel();
  }, { signal });
  window.addEventListener('blur', cancel, { signal });
  window.addEventListener('scroll', () => { if (press?.ghost) cancel(); }, { capture: true, signal });
  window.addEventListener('resize', cancel, { signal });
  signal.addEventListener('abort', cancel, { once: true });
  return { cancel };
}
