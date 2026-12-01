import { observeShogiProgress } from './progress-line.mjs';
import { taskReplyLayout, taskReplyVisibility } from './task-card-placement.mjs';

const mirrored = 'data-shogi-task-reply-mirrored';
const placement = 'data-shogi-task-reply-placement';
const mounted = 'data-shogi-task-card-extras';

function node(document, role) {
  const element = document.createElement('div');
  element.setAttribute('data-shogi-task-card-' + role, '');
  return element;
}

function writeReply(target, label, text) {
  target.textContent = text;
  if (!label) return;
  const strong = target.ownerDocument.createElement('strong');
  strong.textContent = label;
  target.prepend(strong, ' · ');
}

function measureTask(task, lineHeight) {
  const bounds = task.getBoundingClientRect();
  const range = task.ownerDocument.createRange();
  range.selectNodeContents(task);
  const lines = new Map();
  for (const rect of range.getClientRects()) {
    if (!rect.width) continue;
    const line = Math.floor((rect.top + rect.height / 2 - bounds.top) / lineHeight);
    const [left, right] = lines.get(line) ?? [rect.left, rect.right];
    lines.set(line, [Math.min(rect.left, left), Math.max(rect.right, right)]);
  }
  const widest = Math.max(0, ...[...lines.values()].map(([left, right]) => right - left));
  return {
    taskWidth: Math.ceil(widest),
    taskHeight: bounds.height,
    taskLines: Math.round(bounds.height / lineHeight),
  };
}

function attach({ instruction: card, response, taskCard: { reply: readReply, progress } }) {
  const task = card.querySelector('[data-shogi-task-text]');
  const { ownerDocument: document } = card;
  const window = document.defaultView;
  const lifetime = new AbortController();
  const mirrors = new Set();
  let frame;
  let signature;
  let hidePanelReply = false;

  const slot = node(document, 'reply-slot');
  const reply = node(document, 'reply');
  slot.setAttribute('aria-hidden', 'true');
  slot.hidden = true;
  slot.append(reply);
  const probe = node(document, 'reply-measure');
  const taskSample = task.cloneNode(false);
  taskSample.removeAttribute('id');
  const replySample = node(document, 'reply');
  probe.inert = true;
  probe.setAttribute('aria-hidden', 'true');
  probe.append(taskSample, replySample);
  card.setAttribute(mounted, '');
  card.append(slot, probe);

  let line;
  let disconnectProgress;
  if (progress?.box && progress.element) {
    line = node(document, 'progress');
    line.setAttribute('aria-hidden', 'true');
    card.append(line);
    disconnectProgress = observeShogiProgress(progress, line);
  }

  function setMirroredSources(sources) {
    const next = new Set(sources);
    for (const source of mirrors) {
      if (next.has(source)) continue;
      source.removeAttribute(mirrored);
      mirrors.delete(source);
    }
    for (const source of next) {
      if (mirrors.has(source)) continue;
      source.setAttribute(mirrored, '');
      mirrors.add(source);
    }
  }

  const numeric = (style, property) => Number.parseFloat(style[property]) || 0;

  function fit() {
    frame = undefined;
    if (!card.style.getPropertyValue('--shogi-task-height')) return;
    const { text, label, sources = [] } = readReply();
    const style = window.getComputedStyle(card);
    const width = card.clientWidth - numeric(style, 'paddingLeft') - numeric(style, 'paddingRight');
    const height = card.clientHeight - numeric(style, 'paddingTop') - numeric(style, 'paddingBottom');
    if (width <= 0 || height <= 0) return;
    const rem = numeric(window.getComputedStyle(document.documentElement), 'fontSize');
    const key = JSON.stringify([width, height, rem, task.innerHTML, label, text]);
    if (signature !== key) {
      signature = key;
      let fit;
      let replyHeight = 0;
      if (text) {
        taskSample.style.inlineSize = width + 'px';
        taskSample.replaceChildren(...[...task.childNodes].map(child => child.cloneNode(true)));
        const taskLine = numeric(window.getComputedStyle(taskSample), 'lineHeight');
        const gap = 1.1 * rem;
        fit = taskReplyLayout({
          width, height, ...measureTask(taskSample, taskLine),
          sideMinimum: 16 * rem, gap, sideInset: gap + 1, lineHeight: 24, belowGap: 2,
        });
        if (fit) {
          replySample.style.inlineSize = fit.width + 'px';
          writeReply(replySample, label, text);
          replyHeight = replySample.getBoundingClientRect().height;
        }
      }
      const visible = taskReplyVisibility(fit, replyHeight, 24);
      hidePanelReply = visible.hidePanelReply;
      slot.hidden = !visible.show;
      if (visible.show) {
        card.setAttribute(placement, fit.placement);
        slot.toggleAttribute('data-shogi-task-reply-clipped', visible.clipped);
        if (fit.placement === 'side') {
          const taskWidth = width - fit.width - 2.2 * rem - 1;
          card.style.setProperty('--shogi-task-card-column', taskWidth + 'px');
        }
        slot.style.setProperty('--shogi-task-card-reply-lines', fit.lines);
        writeReply(reply, label, text);
      } else {
        card.removeAttribute(placement);
      }
    }
    setMirroredSources(hidePanelReply ? sources : []);
  }

  function schedule() {
    if (frame === undefined && !lifetime.signal.aborted) frame = window.requestAnimationFrame(fit);
  }

  const resize = new window.ResizeObserver(schedule);
  resize.observe(card);
  const changes = new window.MutationObserver(schedule);
  for (const target of [task, response]) {
    changes.observe(target, { subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['hidden', 'aria-label'] });
  }
  function fontsChanged() {
    signature = undefined;
    schedule();
  }
  window.addEventListener('resize', schedule, { signal: lifetime.signal });
  document.fonts?.addEventListener('loadingdone', fontsChanged, { signal: lifetime.signal });
  document.fonts?.ready.then(fontsChanged);
  schedule();

  return () => {
    lifetime.abort();
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    resize.disconnect();
    changes.disconnect();
    disconnectProgress?.();
    setMirroredSources([]);
    card.removeAttribute(placement);
    card.removeAttribute(mounted);
    card.style.removeProperty('--shogi-task-card-column');
    slot.remove();
    probe.remove();
    line?.remove();
  };
}

export function mountTaskCardExtras(root, signal) {
  const phone = root.ownerDocument.defaultView.matchMedia('(max-width: 700px)');
  let workspace;
  let instructions = 'top';
  let detach;

  function update() {
    detach?.();
    detach = undefined;
    if (!signal.aborted && workspace?.taskCard && instructions === 'top' && !phone.matches) {
      detach = attach(workspace);
    }
  }
  phone.addEventListener('change', update, { signal });
  signal.addEventListener('abort', update, { once: true });

  return {
    setWorkspace(next) {
      if (workspace === next) return;
      workspace = next;
      update();
    },
    setInstructionPlacement(next) {
      if (instructions === next) return;
      instructions = next;
      update();
    },
  };
}
