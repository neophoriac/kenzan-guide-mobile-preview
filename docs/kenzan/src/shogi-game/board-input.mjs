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

  // On a touch screen the dragged piece rides above the finger, larger, so the
  // finger never hides it; a wide disc marks the square under the finger.
  function moveGhost(drag, x, y) {
    const { width, height } = drag.rect;
    drag.position = drag.lifted
      ? { left: x - width / 2, top: y - height * 1.75 }
      : { left: drag.rect.left + x - drag.x, top: drag.rect.top + y - drag.y };
    drag.ghost.style.translate = `${drag.position.left}px ${drag.position.top}px`;
  }

  function placeReticle(drag, target) {
    if (!drag.reticle) return;
    drag.reticle.hidden = !target;
    if (!target) return;
    const { boardRect } = drag;
    const index = [...Array(81).keys()].find(cell => squareAt(cell) === target);
    const cellWidth = boardRect.width / 9;
    const cellHeight = boardRect.height / 9;
    const size = Math.max(cellWidth, cellHeight) * 2.4;
    const centerX = boardRect.left + (index % 9 + .5) * cellWidth;
    const centerY = boardRect.top + (Math.floor(index / 9) + .5) * cellHeight;
    drag.reticle.style.width = drag.reticle.style.height = `${size}px`;
    drag.reticle.style.translate = `${centerX - size / 2}px ${centerY - size / 2}px`;
    drag.reticle.toggleAttribute('data-shogi-legal', drag.move.has(target));
  }

  function ghostBox(drag) {
    return new DOMRect(drag.position.left, drag.position.top, drag.rect.width, drag.rect.height);
  }

  function clearPress() {
    const current = press;
    press = undefined;
    if (!current) return;
    if (surface.hasPointerCapture(current.id)) surface.releasePointerCapture(current.id);
    current.reticle?.remove();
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
    press = { ...intent, origin, button, image, id: event.pointerId, x: event.clientX, y: event.clientY,
      lifted: event.pointerType === 'touch' };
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
      if (current.lifted) {
        current.ghost.setAttribute('data-shogi-lifted', '');
        const filter = current.ghost.style.filter;
        current.ghost.style.filter = `${filter && filter !== 'none' ? filter + ' ' : ''}drop-shadow(0 .4rem .5rem rgb(0 0 0 / .45))`;
        current.reticle = document.createElement('div');
        current.reticle.className = 'shogi-touch-target';
        current.reticle.hidden = true;
        document.body.append(current.reticle);
      }
      document.body.append(current.ghost);
      current.button.classList.add('shogi-drag-origin');
      surface.setPointerCapture(event.pointerId);
      showTargets('drag', current.move, current.origin);
    }
    moveGhost(current, event.clientX, event.clientY);
    const target = squareAtPoint(current.boardRect, event.clientX, event.clientY, squareAt);
    if (target !== current.target) {
      current.target = target;
      placeReticle(current, target);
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
    const from = ghostBox(current);
    current.ghost.removeAttribute('data-shogi-lifted');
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

  // A long press on a piece must not select text or open the context menu;
  // either would cancel the drag on a touch screen.
  surface.addEventListener('selectstart', event => event.preventDefault(), { signal });
  surface.addEventListener('contextmenu', event => {
    if (press || event.target.closest(BUTTON)) event.preventDefault();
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
