import { verticalGestureVelocity } from '../../atlas/gesture-math.js';
import { createDojoIcon } from './dojo/icons.mjs';
import { phoneCardStop } from './phone-card-stops.mjs';
import { observeShogiProgress } from './progress-line.mjs';

const closeRequest = 'kenzan:close-shogi-phone-card';
export const shogiPhoneCardActivation = 'kenzan:activate-shogi-phone-card-control';
const interactive = 'button, a, input, select, textarea, summary, label, [contenteditable="true"]';
const focusable = 'button, a[href], input, select, textarea, summary, [tabindex]';
const cardCopy = {
  label: 'Task and controls',
  expand: 'Show all controls',
  collapse: 'Show fewer controls',
  readAll: 'Read all',
  back: 'Back to the board',
};

/** CSS-pixel sizing for the text in the peek. The board owns the available room. */
export function fitPhoneCard(room, wanted, { normal, tight, line, safe, answerHeight = 0 }) {
  const height = ({ handle, controls, gap, padding }, task, response) =>
    handle + Math.max(controls, answerHeight) + padding + safe + (task + response) * line +
      gap * (Number(task > 0) + Number(response > 0));
  const compact = height(normal, 1, 1) > room;
  const metrics = compact ? tight : normal;
  const fit = (response, minimum) => {
    let task = Math.max(1, wanted);
    while (task > minimum && height(metrics, task, response) > room) task--;
    return { task, response, height: height(metrics, task, response) };
  };
  const withReply = fit(height(metrics, wanted, 2) <= room ? 2 : 1, 0);
  const withoutReply = fit(0, 1);
  // Both variants allocate the same space before the action row. A new
  // response may use a line of copy, without shifting the controls.
  const envelope = Math.min(room, Math.max(withReply.height, withoutReply.height));
  return { compact, withReply, withoutReply, peek: Math.max(0, envelope - metrics.handle - safe) };
}

export function createPhoneCardReadingGate() {
  const opened = new Set();
  let previous;
  return (task, cut, state, canOpen) => {
    if (task === previous) return;
    previous = task;
    if (!cut && state === 'reading') return 'peek';
    if (!task || !cut || !canOpen || state !== 'peek' || opened.has(task)) return;
    opened.add(task);
    return 'reading';
  };
}

export function phoneCardReadingLayout({ taskHeight, responseHeight, fit, line, handle, safe, padding, gap, answerHeight }) {
  return {
    cut: taskHeight > fit.task * line + .5 || responseHeight > fit.response * line + .5,
    needed: handle + safe + padding + gap + taskHeight + responseHeight
      + (taskHeight && responseHeight ? gap : 0) + 44 + (answerHeight ? gap + answerHeight : 0),
  };
}

export function phoneCardActionsVisible(state, hasAnswers) {
  return state === 'peek' || (state === 'reading' && hasAnswers);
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
  if (task.hidden || text.hidden) return '';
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
  tasks = [], taskIdentity, responseText = () => '', actions = () => [], choices = () => [], choiceLabel, progress,
  // Lessons raise a clipped instruction automatically; game status lines only show Read all.
  autoRead = () => false,
}, signal) {
  const { ownerDocument: document } = root;
  const window = document.defaultView;
  const lifetime = new AbortController();
  const listen = { signal: lifetime.signal };
  const slot = phoneNode(document, 'div', 'slot');
  const scrim = phoneNode(document, 'div', 'scrim');
  const card = phoneNode(document, 'section');
  const head = phoneNode(document, 'div', 'head');
  const handleRow = phoneNode(document, 'div', 'handle-row');
  const handle = phoneNode(document, 'button', 'handle');
  const readAll = phoneNode(document, 'button', 'read-all');
  const back = phoneNode(document, 'button', 'back');
  const peek = phoneNode(document, 'div', 'peek');
  const previewCopy = phoneNode(document, 'div', 'copy');
  const previewTask = phoneNode(document, 'div', 'task');
  const previewResponse = phoneNode(document, 'div', 'response');
  const previewActions = phoneNode(document, 'div', 'actions');
  const body = phoneNode(document, 'div', 'body');
  const tools = phoneNode(document, 'div', 'tools');
  const measure = phoneNode(document, 'div', 'measure');
  const taskSample = phoneNode(document, 'span', 'task');
  const responseSample = phoneNode(document, 'span', 'response');
  const readingTransition = createPhoneCardReadingGate();
  const homes = new Map();
  const background = new Map();
  const proxies = new Map();
  let state = 'peek';
  let offset = 0;
  const stops = { expanded: 0, reading: 0, peek: 0 };
  let drag;
  let suppressClickUntil = 0;
  let fitKey;
  let fitting;
  let answerHeight = 0;
  let appliedFit;
  let geometry;
  let cut = false;
  let frame;

  card.setAttribute('aria-label', cardCopy.label);
  card.dataset.state = 'peek';
  handle.type = 'button';
  handle.setAttribute('aria-label', cardCopy.expand);
  handle.setAttribute('aria-expanded', 'false');
  body.id = 'shogi-phone-card-details';
  handle.setAttribute('aria-controls', body.id);
  readAll.type = back.type = 'button';
  readAll.append(cardCopy.readAll, createDojoIcon(document, 'chev'));
  back.append(createDojoIcon(document, 'chev'), cardCopy.back);
  back.setAttribute('data-shogi-phone-card-action', '');
  readAll.hidden = back.hidden = true;
  for (const element of [previewTask, previewResponse]) {
    element.setAttribute('aria-live', 'polite');
    element.setAttribute('aria-atomic', 'true');
  }
  scrim.setAttribute('aria-hidden', 'true');
  measure.inert = true;
  measure.append(taskSample, responseSample);
  body.inert = true;
  previewCopy.append(previewTask, previewResponse);
  peek.append(previewCopy, previewActions, back);
  handleRow.append(handle, readAll);
  head.append(handleRow, peek);
  card.append(head, body);
  slot.append(scrim, card, measure);
  workspace.append(slot);

  let disconnectProgress;
  if (progress?.box && progress.element) {
    const indicator = phoneNode(document, 'div', 'progress');
    indicator.setAttribute('aria-hidden', 'true');
    card.prepend(indicator);
    disconnectProgress = observeShogiProgress(progress, indicator);
  }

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

  function syncAction({ button, primary, iconOnly, icon, choice = false }) {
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
    const labelNode = choice ? button.querySelector('[data-dojo-choice-label], [data-shogi-choice-label]') ?? button : button;
    const label = labelNode.textContent.trim();
    const name = button.getAttribute('aria-label') ?? label;
    const picture = choice ? null : icon ?? button.querySelector('svg');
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
    const shortcut = choice && button.getAttribute('aria-keyshortcuts');
    if (shortcut) proxy.setAttribute('aria-keyshortcuts', shortcut);
    else proxy.removeAttribute('aria-keyshortcuts');
    proxy.toggleAttribute('data-shogi-phone-card-choice', choice);
    proxy.toggleAttribute('data-primary', Boolean(primary));
    proxy.toggleAttribute('data-icon-only', !visibleLabel);
    return proxy;
  }

  function mirror() {
    const prompt = taskText(task);
    const response = responseText()?.trim() ?? '';
    if (previewTask.textContent !== prompt) previewTask.textContent = taskSample.textContent = prompt;
    if (previewResponse.textContent !== response) previewResponse.textContent = responseSample.textContent = response;
    previewTask.hidden = !prompt;
    previewResponse.hidden = !response;
    const answers = choices().filter(button => !button.hidden);
    previewActions.toggleAttribute('data-shogi-phone-card-choices', answers.length > 0);
    syncActionVisibility();
    if (answers.length && choiceLabel) {
      previewActions.setAttribute('role', 'group');
      previewActions.setAttribute('aria-label', choiceLabel);
    } else {
      previewActions.removeAttribute('role');
      previewActions.removeAttribute('aria-label');
    }
    const next = answers.length
      ? answers.map(button => syncAction({ button, choice: true }))
      : actions().filter(({ button }) => button && !button.hidden).slice(0, 3)
        .map((control, index) => syncAction({ primary: index === 0, ...control }));
    const old = [...previewActions.children];
    // Measure after the new copy and controls have reached the same frame.
    refreshFit();
    if (old.length === next.length && old.every((button, index) => button === next[index])) return;
    const focusIndex = old.indexOf(document.activeElement);
    previewActions.replaceChildren(...next);
    if (focusIndex >= 0) {
      const target = next[Math.min(focusIndex, next.length - 1)];
      (target && !target.disabled && !previewActions.hidden ? target : state === 'reading' ? back : handle)
        .focus({ preventScroll: true });
    }
    for (const button of proxies.keys()) {
      if (!button.isConnected) proxies.delete(button);
    }
  }

  function syncActionVisibility() {
    previewActions.hidden = !phoneCardActionsVisible(state, previewActions.hasAttribute('data-shogi-phone-card-choices'));
  }

  function write(position) {
    offset = position;
    card.style.translate = `0px ${position}px`;
    scrim.style.opacity = String(Number(state === 'expanded'));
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

  function display(next, { animate = true, restoreFocus = true, primary = false } = {}) {
    slot.toggleAttribute('data-settling', animate);
    if (next !== state) {
      const wasExpanded = state === 'expanded';
      state = next;
      const expanded = state === 'expanded';
      const reading = state === 'reading';
      card.dataset.state = state;
      handle.setAttribute('aria-expanded', String(expanded));
      handle.setAttribute('aria-label', expanded ? cardCopy.collapse : cardCopy.expand);
      body.inert = !expanded;
      back.hidden = !reading;
      syncActionVisibility();
      readAll.hidden = state !== 'peek' || !cut;
      if (state !== 'peek') {
        if (window.getComputedStyle(root).overflowY === 'auto') {
          root.scrollTop += slot.getBoundingClientRect().bottom - root.getBoundingClientRect().bottom;
        }
      }
      if (expanded) {
        card.setAttribute('role', 'dialog');
        card.setAttribute('aria-modal', 'true');
        setBackground();
      } else if (wasExpanded) {
        card.removeAttribute('role');
        card.removeAttribute('aria-modal');
        restoreBackground();
        body.scrollTop = 0;
      }
      if (!reading) previewCopy.scrollTop = 0;
      if (restoreFocus) {
        const target = primary ? previewActions.querySelector(':is([data-primary], [data-shogi-phone-card-choice]):not(:disabled)')
          : reading ? back : handle;
        (target ?? handle).focus({ preventScroll: true });
      }
    }
    write(stops[state]);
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
    display(cancelled ? state : phoneCardStop(stops, ended.state, offset, speed));
  }

  function startDrag(lane, id, y, time) {
    if (drag || stops.peek <= 0) return;
    suppressClickUntil = 0;
    drag = { lane, id, y, state, samples: [{ y, time }] };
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
    write(Math.max(0, Math.min(stops.peek, drag.offset + delta)));
    return true;
  }

  function close(options) {
    if (state === 'peek') return false;
    if (drag) finishDrag(true);
    display('peek', options);
    return true;
  }

  card.addEventListener(closeRequest, event => {
    if (close()) event.preventDefault();
  }, listen);
  slot.addEventListener('pointerdown', () => { if (!drag) suppressClickUntil = 0; }, { ...listen, capture: true });
  workspace.addEventListener('pointerdown', event => {
    if (state === 'reading' && !card.contains(event.target)) close({ animate: false, restoreFocus: false });
  }, { ...listen, capture: true });
  head.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest(interactive) && !handle.contains(event.target)) return;
    if (state === 'reading' && card.hasAttribute('data-reading-scroll') && previewCopy.contains(event.target)) return;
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
    if (state !== 'expanded' || body.scrollTop > 1 || event.target.closest(interactive)) return;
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
    else if (handle.contains(event.target)) display(state === 'expanded' ? 'peek' : 'expanded');
    else if (back.contains(event.target)) close({ primary: true });
    else if (state === 'peek' && cut && (readAll.contains(event.target) || previewCopy.contains(event.target))) display('reading');
  }, { ...listen, capture: true });
  scrim.addEventListener('click', () => close(), listen);
  document.addEventListener('keydown', event => {
    if (state === 'peek' || event.defaultPrevented || event.target.closest?.('dialog[open]')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (state === 'expanded' && event.key === 'Tab') {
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
    if (previewActions.hasAttribute('data-shogi-phone-card-choices')) {
      // Expanded uses the originals in the body. Keep the last peek row
      // height until the proxies are visible again.
      const measured = Math.ceil(previewActions.getBoundingClientRect().height);
      answerHeight = measured || answerHeight || number('answer-controls');
    } else {
      answerHeight = 0;
    }
    const key = [room, width, height, safe, answerHeight].join();
    if (!width || !height) return;
    const refit = key !== fitKey;
    if (refit) {
      fitKey = key;
      if (drag) finishDrag(true);
      const line = number('line');
      const metrics = prefix => ({ handle: number(prefix + '-handle'), controls: number(prefix + '-controls'),
        gap: number(prefix + '-gap'), padding: number(prefix + '-padding') });
      const textWidth = Math.max(0, width - number('inline-padding') * 2);
      const normal = metrics('normal');
      const tight = metrics('tight');
      const wanted = measureTaskLines(slot, tasks, textWidth, line);
      fitting = fitPhoneCard(room, wanted, { normal, tight, line, safe, answerHeight });
      const full = Math.max(height, room);
      geometry = { room, height, full, line, safe, metrics: fitting.compact ? tight : normal };
      measure.style.inlineSize = textWidth + 'px';
      slot.removeAttribute('data-settling');
      card.toggleAttribute('data-compact', fitting.compact);
      card.style.setProperty('--shogi-phone-card-height', full + 'px');
      card.style.setProperty('--shogi-phone-card-peek', fitting.peek + 'px');
      if (answerHeight) card.style.setProperty('--shogi-phone-card-controls', answerHeight + 'px');
      else card.style.removeProperty('--shogi-phone-card-controls');
      stops.peek = full - room;
    }
    applyFit();
    if (!fitReading() && refit) display(state, { animate: false, restoreFocus: false });
    card.setAttribute('data-measured', '');
  }

  function applyFit() {
    if (!fitting) return;
    const sizes = previewResponse.hidden ? fitting.withoutReply : fitting.withReply;
    if (sizes === appliedFit) return;
    appliedFit = sizes;
    card.style.setProperty('--shogi-phone-card-task-lines', sizes.task);
    card.style.setProperty('--shogi-phone-card-response-lines', sizes.response);
    previewTask.toggleAttribute('data-omitted', !sizes.task);
  }

  function fitReading() {
    if (!geometry || !appliedFit) return false;
    const { room, height, full, line, safe, metrics: { handle: handleHeight, gap, padding } } = geometry;
    const prompt = taskSample.textContent;
    const taskHeight = previewTask.hidden ? 0 : taskSample.getBoundingClientRect().height;
    const responseHeight = previewResponse.hidden ? 0 : responseSample.getBoundingClientRect().height;
    const layout = phoneCardReadingLayout({
      taskHeight, responseHeight, fit: appliedFit, line, handle: handleHeight, safe, padding, gap, answerHeight,
    });
    cut = layout.cut;
    readAll.hidden = state !== 'peek' || !cut;
    const { needed } = layout;
    const readingHeight = Math.min(height, Math.max(room, needed));
    stops.reading = Math.min(stops.peek, full - readingHeight);
    card.style.setProperty('--shogi-phone-card-reading', Math.max(0, readingHeight - handleHeight - safe) + 'px');
    card.toggleAttribute('data-reading-scroll', needed > height);
    const identity = prompt && (taskIdentity?.() ?? prompt);
    const next = readingTransition(identity, cut, state, autoRead() && !drag && !root.querySelector('dialog[open]'));
    const animate = card.hasAttribute('data-measured');
    if (next === 'peek') {
      close({ animate, restoreFocus: document.activeElement === back, primary: true });
    } else if (next === 'reading') {
      display(next, { animate, restoreFocus: false });
    } else if (state === 'reading' && !drag) {
      write(stops.reading);
    }
    return Boolean(next);
  }

  function refreshFit() {
    if (frame === undefined && !listen.signal.aborted) frame = window.requestAnimationFrame(fit);
  }

  const resize = new window.ResizeObserver(refreshFit);
  resize.observe(slot);
  resize.observe(root);
  resize.observe(previewActions);
  window.addEventListener('resize', refreshFit, listen);
  window.visualViewport?.addEventListener('resize', refreshFit, listen);
  document.fonts?.ready.then(() => { fitKey = undefined; refreshFit(); });
  const observer = new window.MutationObserver(mirror);
  for (const element of [task, panel]) observer.observe(element, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['hidden', 'disabled', 'aria-disabled', 'aria-label', 'aria-keyshortcuts', 'title', 'data-dojo-primary', 'data-dojo-action'],
  });
  mirror();
  refreshFit();

  function destroy() {
    if (listen.signal.aborted) return;
    lifetime.abort();
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    disconnectProgress?.();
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
