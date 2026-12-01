import { dojoLessonCards } from './phone-lesson.mjs';

export function isShogiGamePage(node) {
  return Boolean(node.closest?.('#shogi-game'));
}

export function createDojoLessonLayout(workspace, { expand, focusFallback, watchTaskIdentity }) {
  const instruction = workspace.querySelector('[data-dojo-instruction]');
  const response = workspace.querySelector('[data-dojo-rail]');
  if (isShogiGamePage(workspace)) {
    const bar = workspace.querySelector('[data-dojo-lesson-bar]');
    const actions = response.querySelector('[data-dojo-feedback-actions]');
    const feedback = actions.querySelector('[data-dojo-feedback-panel]');
    const watchControls = instruction.querySelector('[data-dojo-frame-tools]');
    const prompt = instruction.querySelector('[data-dojo-prompt]');
    const supplemental = workspace.ownerDocument.createElement('div');
    supplemental.setAttribute('data-shogi-responses', '');
    instruction.setAttribute('data-shogi-task-card', '');
    prompt.setAttribute('data-shogi-task-text', '');
    instruction.prepend(prompt);
    supplemental.append(...[...instruction.children].filter(child => child !== prompt && child !== watchControls));
    if (watchControls) {
      supplemental.append(watchControls.querySelector('[data-dojo-frame-tally]'));
      actions.prepend(watchControls);
    }
    supplemental.append(feedback);
    response.prepend(supplemental);
    supplemental.querySelector('[data-dojo-library-goal]')?.setAttribute('hidden', '');
    const { phone, taskCard } = dojoLessonCards(workspace, bar, response, watchTaskIdentity);
    return { bar, instruction, response, phone, taskCard, layoutTargets: [bar, instruction, response], onLayout: phone.onLayout };
  }
  const document = workspace.ownerDocument;
  const window = document.defaultView;
  const fitAttribute = 'data-dojo-rail-fits';
  const surfaceHeight = '--dojo-outside-content-height';

  function onLayout(layout) {
    const prior = expand.getAttribute(fitAttribute);
    const fit = layout ? String(layout.sideRailFits) : null;
    const moveFocus = fit === 'false' && prior !== fit && document.activeElement === expand;
    if (fit === null) expand.removeAttribute(fitAttribute);
    else if (prior !== fit) expand.setAttribute(fitAttribute, fit);

    if (layout?.sideRail) {
      // Both sticky slots need identical boxes so they stay together when scrolling.
      const gap = Number.parseFloat(window.getComputedStyle(workspace).rowGap) || 0;
      const height = instruction.getBoundingClientRect().height + gap + response.getBoundingClientRect().height;
      const value = height + 'px';
      if (workspace.style.getPropertyValue(surfaceHeight) !== value) workspace.style.setProperty(surfaceHeight, value);
    } else {
      workspace.style.removeProperty(surfaceHeight);
    }

    if (moveFocus) focusFallback();
  }

  return { layoutTargets: [instruction, response], onLayout };
}
