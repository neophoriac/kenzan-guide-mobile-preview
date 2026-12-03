import ui from './copy/ui.mjs';

export function dojoLessonCards(workspace, bar, response, watchTaskIdentity) {
  const library = workspace.hasAttribute('data-dojo-library-lesson');
  const choices = !library && response.querySelector('[data-dojo-choices]');
  const title = bar.querySelector('[data-dojo-lesson-heading]');
  const back = bar.querySelector('[data-dojo-action="path"]');
  const desktopBack = back.getAttribute('aria-label');
  const legend = response.querySelector(library ? '[data-dojo-library-legend]' : '[data-dojo-legend]');
  const progressBox = workspace.querySelector('[data-dojo-search-progress]');
  const progressElement = progressBox?.querySelector('progress');
  const progress = progressElement && { box: progressBox, element: progressElement };

  function shown(selector) {
    return [...response.querySelectorAll(selector)].find(node => {
      const hidden = node.closest('[hidden]');
      return !hidden || !response.contains(hidden);
    });
  }

  const copyText = node => node?.textContent.trim() || '';

  function readReply() {
    const feedback = shown('[data-dojo-feedback]');
    const hint = shown('[data-dojo-hint-history]');
    const feedbackText = copyText(feedback);
    const hintText = copyText(hint);
    if (hintText && (library || !feedbackText)) {
      return { text: hintText, label: hint.getAttribute('aria-label'), sources: [hint] };
    }

    if (library) {
      const heading = shown('[data-dojo-library-feedback-heading]');
      const headingText = copyText(heading);
      const sources = [headingText && heading, feedbackText && feedback].filter(Boolean);
      return {
        text: feedbackText || headingText, label: feedbackText ? headingText : '', sources,
        phoneText: [headingText, feedbackText].filter(Boolean).join(' '),
      };
    }

    if (feedbackText) {
      const line = feedback.closest('[data-dojo-feedback-line]') ?? feedback;
      return { text: feedbackText, sources: [line] };
    }

    if (watchTaskIdentity?.()) {
      const note = shown('[data-dojo-note]');
      const counter = shown('[data-dojo-frame-tally]');
      return { text: copyText(note), label: copyText(counter), sources: [counter, note].filter(Boolean) };
    }

    return { text: '' };
  }

  const phone = {
    title,
    legend,
    taskIdentity: watchTaskIdentity,
    autoRead: () => true,
    progress,
    onLayout(layout) {
      // The Library's Back control continues to name and reach the Library.
      if (library) return;
      back.setAttribute('aria-label', layout?.narrow ? ui.lesson.phoneBackLabel : desktopBack);
    },
    responseText() {
      const { text, phoneText } = readReply();
      return phoneText ?? text;
    },
    actions() {
      const primary = shown('[data-dojo-primary]') ?? shown('[data-dojo-action="watch-next"]');
      const previous = shown('[data-dojo-frame-previous], [data-dojo-action="watch-prev"]');
      const secondary = previous ?? shown('[data-dojo-action="hint"]');
      const actions = primary ? [{ button: primary, primary: true }] : [];
      if (secondary && secondary !== primary) actions.push({ button: secondary, primary: false, iconOnly: secondary === previous });
      return actions;
    },
  };
  const taskCard = { reply: readReply, progress };
  if (choices) {
    phone.choices = () => choices.hidden ? [] : [...choices.querySelectorAll('button')];
    phone.choiceLabel = ui.lesson.choicesLabel;
    taskCard.choices = { group: choices, label: ui.lesson.choicesHeading, cue: ui.lesson.choicesCue };
  }
  return { phone, taskCard };
}

