import { verticalGestureVelocity, verticalReleaseTarget } from '../../atlas/gesture-math.js';

const closeRequest = 'kenzan:close-shogi-phone-card';
export const shogiPhoneCardActivation = 'kenzan:activate-shogi-phone-card-control';
const interactive = 'button, a, input, select, textarea, summary, label, [contenteditable="true"]';
const focusable = 'button, a[href], input, select, textarea, summary, [tabindex]';
const cardCopy = {
  label: 'Task and controls',
  expand: 'Show all controls',
  collapse: 'Show fewer controls',
  note: 'Swipe up to read all',
};

/** CSS-pixel sizing for the text in the peek. The board owns the available room. */
export function fitPhoneCard(room, wanted, { normal, tight, line, safe }) {
  const height = ({ handle, controls, gap, padding, note }, task, response, showNote = false) =>
    handle + controls + padding + safe + (task + response) * line +
      gap * (Number(task > 0) + Number(response > 0) + Number(showNote)) + (showNote ? note : 0);
  const compact = height(normal, 1, 1) > room;
  const metrics = compact ? tight : normal;
  const fit = (response, minimum) => {
    let task = Math.max(1, wanted);
    while (task > minimum && height(metrics, task, response) > room) task--;
    const note = task < wanted && height(metrics, task, response, true) <= room;
    return { task, response, note, height: height(metrics, task, response, note) };
  };
  const withReply = fit(height(metrics, wanted, 2) <= room ? 2 : 1, 0);
  const withoutReply = fit(0, 1);
  // Both variants allocate the same space before the action row. A new
  // response may use a line of copy, without shifting the controls.
  const envelope = Math.min(room, Math.max(withReply.height, withoutReply.height));
  return { compact, withReply, withoutReply, peek: Math.max(0, envelope - metrics.handle - safe) };
}

export function closeShogiPhoneCard(control) {
  const card = control?.closest('[data-shogi-phone-card][data-state="expanded"]');
  if (!card) return false;
  const { Event } = card.ownerDocument.defaultView;
  return !card.dispatchEvent(new Event(closeRequest, { cancelable: true }));
}

function phoneNode(document, tag, role) {
  const element = document.createElement(tag);
  element.setAttribute('data-shogi-phone-card' + (role ? '-' + role : ''), '');
  return element;
}

function taskText(task) {
  const text = task.querySelector('[data-shogi-task-text]') ?? task;
  return [...text.childNodes].map(node => node.nodeName === 'BR' ? '\n' : node.textContent).join('').trim();
}

function measureTaskLines(slot, tasks, width, line) {
  if (!tasks.length || width <= 0) return 1;
  const { ownerDocument: document } = slot;
  const probe = phoneNode(document, 'div', 'measure');
  probe.inert = true;
  probe.style.inlineSize = width + 'px';
  for (const text of tasks) {
    const sample = phoneNode(document, 'span', 'task');
    sample.textContent = text;
    probe.append(sample);
  }
  slot.append(probe);
  const height = probe.getBoundingClientRect().height;
  probe.remove();
  return Math.max(1, Math.ceil(height / line));
}

export function mountShogiPhoneCard(root, {
  workspace, task, panel, title, extras = [], extrasBefore, legend,
  tasks = [], responseText = () => '', actions = () => [],
}, signal) {
  const { ownerDocument: document } = root;
  const window = document.defaultView;
  const lifetime = new AbortController();
  const listen = { signal: lifetime.signal };
  const slot = phoneNode(document, 'div', 'slot');
  const scrim = phoneNode(document, 'div', 'scrim');
  const card = phoneNode(document, 'section');
  const head = phoneNode(document, 'div', 'head');
  const handle = phoneNode(document, 'button', 'handle');
  const peek = phoneNode(document, 'div', 'peek');
  const previewCopy = phoneNode(document, 'div', 'copy');
  const previewTask = phoneNode(document, 'div', 'task');
  const previewResponse = phoneNode(document, 'div', 'response');
  const note = phoneNode(document, 'p', 'note');
  const previewActions = phoneNode(document, 'div', 'actions');
  const body = phoneNode(document, 'div', 'body');
  const tools = phoneNode(document, 'div', 'tools');
  const homes = new Map();
  const background = new Map();
  const proxies = new Map();
  let expanded = false;
  let offset = 0;
  let peekStop = 0;
  let drag;
  let suppressClickUntil = 0;
  let fitKey;
  let fitting;
  let appliedFit;
  let frame;

  card.setAttribute('aria-label', cardCopy.label);
  card.dataset.state = 'peek';
  handle.type = 'button';
  handle.setAttribute('aria-label', cardCopy.expand);
  handle.setAttribute('aria-expanded', 'false');
  body.id = 'shogi-phone-card-details';
  handle.setAttribute('aria-controls', body.id);
  for (const element of [previewTask, previewResponse]) {
    element.setAttribute('aria-live', 'polite');
    element.setAttribute('aria-atomic', 'true');
  }
  scrim.setAttribute('aria-hidden', 'true');
  note.textContent = cardCopy.note;
  note.hidden = true;
  body.inert = true;
  previewCopy.append(previewTask, previewResponse, note);
  peek.append(previewCopy, previewActions);
  head.append(handle, peek);
  card.append(head, body);
  slot.append(scrim, card);
  workspace.append(slot);

  function move(element, destination, before = null) {
    if (!element) return;
    const seat = document.createComment('shogi phone card');
    element.before(seat);
    homes.set(element, seat);
    destination.insertBefore(element, before);
  }

  if (title) {
    const heading = phoneNode(document, 'div', 'title');
    body.append(heading);
    move(title, heading);
  }
  move(task, body);
  move(panel, body);
  if (extras.length) {
    if (extrasBefore?.parentNode) extrasBefore.before(tools);
    else body.append(tools);
    for (const extra of extras) move(extra, tools);
  }
  move(legend, body);

  function syncAction({ button, primary, iconOnly, icon }) {
    let proxy = proxies.get(button);
    if (!proxy) {
      proxy = phoneNode(document, 'button', 'action');
      proxy.type = 'button';
      proxy.addEventListener('click', () => {
        const event = new window.Event(shogiPhoneCardActivation, { bubbles: true, cancelable: true });
        if (button.dispatchEvent(event)) button.click();
      }, listen);
      proxies.set(button, proxy);
    }
    const label = button.textContent.trim();
    const name = button.getAttribute('aria-label') ?? label;
    const picture = icon ?? button.querySelector('svg');
    const visibleLabel = iconOnly && picture ? '' : label || name;
    const signature = (picture?.outerHTML ?? '') + '\n' + visibleLabel;
    if (proxy.dataset.content !== signature) {
      proxy.replaceChildren();
      if (picture) proxy.append(picture.cloneNode(true));
      if (visibleLabel) proxy.append(document.createTextNode(visibleLabel));
      proxy.dataset.content = signature;
    }
    proxy.disabled = button.disabled || button.getAttribute('aria-disabled') === 'true';
    proxy.title = button.title || name;
    proxy.setAttribute('aria-label', name);
    proxy.toggleAttribute('data-primary', primary);
    proxy.toggleAttribute('data-icon-only', !visibleLabel);
    return proxy;
  }

  function mirror() {
    const prompt = taskText(task);
    const response = responseText() ?? '';
    if (previewTask.textContent !== prompt) previewTask.textContent = prompt;
    if (previewResponse.textContent !== response) previewResponse.textContent = response;
    applyFit();
    const controls = actions().filter(({ button }) => button && !button.hidden).slice(0, 3);
    const next = controls.map((control, index) => syncAction({ primary: index === 0, ...control }));
    const old = [...previewActions.children];
    if (old.length === next.length && old.every((button, index) => button === next[index])) return;
    const focusIndex = old.indexOf(document.activeElement);
    previewActions.replaceChildren(...next);
    if (focusIndex >= 0 && !expanded) {
      const target = next[Math.min(focusIndex, next.length - 1)];
      (target && !target.disabled ? target : handle).focus({ preventScroll: true });
    }
    for (const button of proxies.keys()) {
      if (!button.isConnected) proxies.delete(button);
    }
  }

  function write(position) {
    offset = position;
    card.style.translate = `0px ${position}px`;
    scrim.style.opacity = peekStop ? String(1 - position / peekStop) : String(Number(expanded));
  }

  function restoreBackground() {
    for (const [element, inert] of background) {
      if (!inert) element.inert = false;
    }
    background.clear();
  }

  function setBackground() {
    for (let node = slot; node !== root && node.parentElement; node = node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling === node || sibling.matches('dialog') || sibling.getAttribute('aria-live')) continue;
        background.set(sibling, sibling.inert);
        sibling.inert = true;
      }
    }
  }

  function display(next, { animate = true, restoreFocus = true } = {}) {
    slot.toggleAttribute('data-settling', animate);
    if (next !== expanded) {
      expanded = next;
      card.dataset.state = next ? 'expanded' : 'peek';
      handle.setAttribute('aria-expanded', String(next));
      handle.setAttribute('aria-label', next ? cardCopy.collapse : cardCopy.expand);
      body.inert = !next;
      if (next) {
        if (window.getComputedStyle(root).overflowY === 'auto') {
          root.scrollTop += slot.getBoundingClientRect().bottom - root.getBoundingClientRect().bottom;
        }
        card.setAttribute('role', 'dialog');
        card.setAttribute('aria-modal', 'true');
        setBackground();
      } else {
        card.removeAttribute('role');
        card.removeAttribute('aria-modal');
        restoreBackground();
        body.scrollTop = 0;
      }
      if (restoreFocus) handle.focus({ preventScroll: true });
    }
    write(expanded ? 0 : peekStop);
  }

  function finishDrag(cancelled) {
    if (!drag) return;
    const ended = drag;
    drag = undefined;
    if (ended.lane === 'pointer' && head.hasPointerCapture(ended.id)) head.releasePointerCapture(ended.id);
    slot.removeAttribute('data-dragging');
    if (!ended.moved) return;
    suppressClickUntil = window.performance.now() + 500;
    const speed = cancelled ? 0 : verticalGestureVelocity(ended.samples, ended.samples.at(-1).time);
    display(cancelled ? expanded : verticalReleaseTarget(offset, peekStop, speed) === 'open');
  }

  function startDrag(lane, id, y, time) {
    if (drag || peekStop <= 0) return;
    suppressClickUntil = 0;
    drag = { lane, id, y, samples: [{ y, time }] };
  }

  function trackDrag(y, time, threshold = 5) {
    const delta = y - drag.y;
    if (!drag.moved && Math.abs(delta) < threshold) return false;
    if (!drag.moved) {
      drag.moved = true;
      const [, translateY] = window.getComputedStyle(card).translate.split(/\s+/);
      drag.offset = Number.isFinite(parseFloat(translateY)) ? parseFloat(translateY) : offset;
      slot.removeAttribute('data-settling');
      slot.setAttribute('data-dragging', '');
      if (drag.lane === 'pointer') head.setPointerCapture(drag.id);
    }
    if (time >= drag.samples.at(-1).time) {
      drag.samples.push({ y, time });
      if (drag.samples.length > 20) drag.samples.shift();
    }
    write(Math.max(0, Math.min(peekStop, drag.offset + delta)));
    return true;
  }

  function close(options) {
    if (!expanded) return false;
    if (drag) finishDrag(true);
    display(false, options);
    return true;
  }

  card.addEventListener(closeRequest, event => {
    if (close()) event.preventDefault();
  }, listen);
  slot.addEventListener('pointerdown', () => { if (!drag) suppressClickUntil = 0; }, { ...listen, capture: true });
  head.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest(interactive) && !handle.contains(event.target)) return;
    startDrag('pointer', event.pointerId, event.clientY, event.timeStamp);
  }, listen);
  window.addEventListener('pointermove', event => {
    if (drag?.lane === 'pointer' && drag.id === event.pointerId) trackDrag(event.clientY, event.timeStamp);
  }, listen);
  for (const type of ['pointerup', 'pointercancel']) {
    window.addEventListener(type, event => {
      if (drag?.lane !== 'pointer' || drag.id !== event.pointerId) return;
      if (drag.moved && type === 'pointerup') trackDrag(event.clientY, event.timeStamp);
      finishDrag(type !== 'pointerup');
    }, listen);
  }
  head.addEventListener('lostpointercapture', event => {
    if (event.target === head && drag?.lane === 'pointer' && drag.id === event.pointerId) finishDrag(true);
  }, listen);
  body.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) { finishDrag(true); return; }
    if (!expanded || body.scrollTop > 1 || event.target.closest(interactive)) return;
    const touch = event.touches[0];
    startDrag('touch', touch.identifier, touch.clientY, event.timeStamp);
  }, { ...listen, passive: true });
  body.addEventListener('touchmove', event => {
    if (drag?.lane !== 'touch') return;
    const touch = event.touches[0];
    if (event.touches.length !== 1 || touch.identifier !== drag.id || !event.cancelable ||
        !drag.moved && touch.clientY < drag.y) { finishDrag(true); return; }
    if (trackDrag(touch.clientY, event.timeStamp, 1)) event.preventDefault();
  }, { ...listen, passive: false });
  for (const type of ['touchend', 'touchcancel']) {
    body.addEventListener(type, event => {
      if (drag?.lane !== 'touch') return;
      const touch = [...event.changedTouches].find(candidate => candidate.identifier === drag.id);
      if (type === 'touchend' && drag.moved && touch) trackDrag(touch.clientY, event.timeStamp);
      finishDrag(type !== 'touchend');
    }, listen);
  }

  card.addEventListener('click', event => {
    if (event.detail && window.performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (event.target.closest('[data-shogi-guide-search]')) close({ animate: false, restoreFocus: false });
    else if (handle.contains(event.target) || !expanded && event.target.closest(
      '[data-shogi-phone-card-task], [data-shogi-phone-card-response], [data-shogi-phone-card-note]')) display(!expanded);
  }, { ...listen, capture: true });
  scrim.addEventListener('click', () => close(), listen);
  root.addEventListener('keydown', event => {
    if (!expanded || event.defaultPrevented || event.target.closest('dialog[open]')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'Tab') {
      const reachable = [...card.querySelectorAll(focusable)].filter(element =>
        element.tabIndex >= 0 && !element.disabled && element.getAttribute('aria-disabled') !== 'true' &&
        element.getClientRects().length && window.getComputedStyle(element).visibility === 'visible');
      const edge = event.shiftKey ? reachable[0] : reachable.at(-1);
      if (event.target === edge) {
        event.preventDefault();
        (event.shiftKey ? reachable.at(-1) : reachable[0])?.focus({ preventScroll: true });
      }
    }
  }, listen);

  function fit() {
    frame = undefined;
    const room = slot.clientHeight;
    const width = slot.clientWidth;
    const viewport = window.visualViewport;
    const height = Math.round(Math.min(root.clientHeight, viewport?.height ?? window.innerHeight) * .82);
    const style = window.getComputedStyle(card);
    const number = name => parseFloat(style.getPropertyValue('--shogi-phone-card-' + name)) || 0;
    const safe = parseFloat(style.paddingBottom) || 0;
    const key = [room, width, height, safe].join();
    if (key === fitKey || !width || !height) return;
    fitKey = key;
    if (drag) finishDrag(true);
    const line = number('line');
    const metrics = prefix => ({ handle: number(prefix + '-handle'), controls: number(prefix + '-controls'),
      gap: number(prefix + '-gap'), padding: number(prefix + '-padding'), note: number('note-height') });
    const wanted = measureTaskLines(slot, tasks, width - number('inline-padding') * 2, line);
    fitting = fitPhoneCard(room, wanted, { normal: metrics('normal'), tight: metrics('tight'), line, safe });
    slot.removeAttribute('data-settling');
    card.toggleAttribute('data-compact', fitting.compact);
    card.style.setProperty('--shogi-phone-card-height', Math.max(height, room) + 'px');
    card.style.setProperty('--shogi-phone-card-peek', fitting.peek + 'px');
    applyFit();
    peekStop = Math.max(0, height - room);
    display(expanded, { animate: false, restoreFocus: false });
    card.setAttribute('data-measured', '');
  }

  function applyFit() {
    const response = Boolean(previewResponse.textContent.trim());
    previewResponse.hidden = !response;
    if (!fitting) return;
    const sizes = response ? fitting.withReply : fitting.withoutReply;
    if (sizes === appliedFit) return;
    appliedFit = sizes;
    card.style.setProperty('--shogi-phone-card-task-lines', sizes.task);
    card.style.setProperty('--shogi-phone-card-response-lines', sizes.response);
    previewTask.toggleAttribute('data-omitted', !sizes.task);
    note.hidden = !sizes.note;
  }

  function refreshFit() {
    if (frame === undefined && !listen.signal.aborted) frame = window.requestAnimationFrame(fit);
  }

  const resize = new window.ResizeObserver(refreshFit);
  resize.observe(slot);
  resize.observe(root);
  window.addEventListener('resize', refreshFit, listen);
  window.visualViewport?.addEventListener('resize', refreshFit, listen);
  document.fonts?.ready.then(() => { fitKey = undefined; refreshFit(); });
  const observer = new window.MutationObserver(mirror);
  for (const element of [task, panel]) observer.observe(element, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['hidden', 'disabled', 'aria-disabled', 'aria-label', 'title', 'data-dojo-primary', 'data-dojo-action'],
  });
  mirror();
  refreshFit();

  function destroy() {
    if (listen.signal.aborted) return;
    lifetime.abort();
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    if (drag?.lane === 'pointer' && head.hasPointerCapture(drag.id)) head.releasePointerCapture(drag.id);
    restoreBackground();
    for (const [element, seat] of homes) seat.replaceWith(element);
    tools.remove();
    slot.remove();
  }

  const controller = {
    close, destroy,
    setTasks(next = []) {
      if (tasks === next) return;
      tasks = next;
      fitKey = undefined;
      refreshFit();
    },
  };
  if (signal.aborted) destroy();
  else signal.addEventListener('abort', destroy, { once: true, ...listen });
  return controller;
}
