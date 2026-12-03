import { observeShogiProgress } from './progress-line.mjs';
import { mountTaskCardChoices } from './task-card-choices.mjs';
import { taskChoiceLayout, taskReplyLayout, taskReplyVisibility } from './task-card-placement.mjs';

const mirrored = 'data-shogi-task-reply-mirrored';
const collapsed = 'data-shogi-task-response-collapsed';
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

function hasVisibleResponse(node) {
  if (node.nodeType === 3) return Boolean(node.textContent.trim());
  if (node.nodeType !== 1 || node.hidden || node.hasAttribute(mirrored) || node.matches('.sr-only, template')) return false;
  if (node.ownerDocument.defaultView.getComputedStyle(node).display === 'none') return false;
  return node.matches('progress, svg, img, input, select, button') || [...node.childNodes].some(hasVisibleResponse);
}

function attachRail({ instruction: card, response, taskCard: { choices } }) {
  const task = card.querySelector('[data-shogi-task-text]');
  const answers = mountTaskCardChoices(card, task, response, choices);
  const update = () => answers.place(choices.group.hidden ? undefined : 'rail');
  const changes = new card.ownerDocument.defaultView.MutationObserver(update);
  changes.observe(choices.group, { attributes: true, attributeFilter: ['hidden'] });
  update();
  return () => {
    changes.disconnect();
    answers.disconnect();
  };
}

function attach({ instruction: card, response, taskCard: { reply: readReply, progress, choices } }) {
  const task = card.querySelector('[data-shogi-task-text]');
  const { ownerDocument: document } = card;
  const window = document.defaultView;
  const lifetime = new AbortController();
  const mirrors = new Set();
  const surfaces = response.querySelectorAll('[data-shogi-responses], [data-dojo-feedback-panel]');
  const answers = choices && mountTaskCardChoices(card, task, response, choices);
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
    // panelOnly nodes leave the panel whenever the card shows a reply, even a clipped one.
    const { text, label, sources = [], panelOnly = [] } = readReply();
    const style = window.getComputedStyle(card);
    const bounds = card.getBoundingClientRect();
    const width = bounds.width - numeric(style, 'paddingLeft') - numeric(style, 'paddingRight');
    const height = bounds.height - numeric(style, 'paddingTop') - numeric(style, 'paddingBottom');
    if (width <= 0 || height <= 0) return;
    const rem = numeric(window.getComputedStyle(document.documentElement), 'fontSize');
    const activeAnswers = answers && !choices.group.hidden ? choices.group.textContent : '';
    const key = JSON.stringify([width, height, rem, task.innerHTML, activeAnswers, label, text]);
    if (signature !== key) {
      signature = key;
      let fit;
      let replyHeight = 0;
      if (text || activeAnswers) {
        taskSample.replaceChildren(...[...task.childNodes].map(child => child.cloneNode(true)));
      }
      const taskLine = numeric(window.getComputedStyle(taskSample), 'lineHeight');
      function measureAt(inlineSize) {
        taskSample.style.inlineSize = Math.max(0, inlineSize) + 'px';
        return measureTask(taskSample, taskLine);
      }
      let textWidth = width;
      if (activeAnswers) {
        const sizes = answers.measure();
        const taskWidth = width - sizes.answerWidth - rem;
        const taskHeight = taskWidth > 0 ? measureAt(taskWidth).taskHeight : 0;
        const choice = taskChoiceLayout({ width, height, ...sizes, gap: rem, taskHeight });
        answers.place(choice.placement === 'card' ? 'card' : 'cue');
        textWidth = choice.taskWidth ?? width - answers.cueWidth - rem;
      } else {
        answers?.place(undefined);
      }
      if (text) {
        const gap = 1.1 * rem;
        fit = taskReplyLayout({
          width: textWidth, height, ...measureAt(textWidth), allowSide: !activeAnswers,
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
    setMirroredSources([...(hidePanelReply ? sources : []), ...(slot.hidden ? [] : panelOnly)]);
    for (const surface of surfaces) {
      surface.toggleAttribute(collapsed, ![...surface.childNodes].some(hasVisibleResponse));
    }
  }

  function schedule() {
    if (frame === undefined && !lifetime.signal.aborted) frame = window.requestAnimationFrame(fit);
  }

  const resize = new window.ResizeObserver(schedule);
  resize.observe(card);
  const changes = new window.MutationObserver(schedule);
  for (const target of [task, response, choices?.group].filter(Boolean)) {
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
    for (const surface of surfaces) surface.removeAttribute(collapsed);
    answers?.disconnect();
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
    if (!signal.aborted && workspace?.taskCard && !phone.matches) {
      if (instructions === 'top') detach = attach(workspace);
      else if (workspace.taskCard.choices) detach = attachRail(workspace);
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
