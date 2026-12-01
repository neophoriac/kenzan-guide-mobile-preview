import ui from './copy/ui.mjs';

export function dojoPhoneLesson(workspace, bar, response) {
  const library = workspace.hasAttribute('data-dojo-library-lesson');
  const title = bar.querySelector('[data-dojo-lesson-heading]');
  const back = bar.querySelector('[data-dojo-action="path"]');
  const desktopBack = back.getAttribute('aria-label');
  const legend = response.querySelector(library ? '[data-dojo-library-legend]' : '[data-dojo-legend]');

  function shown(selector) {
    return [...response.querySelectorAll(selector)].find(node => {
      const hidden = node.closest('[hidden]');
      return !hidden || !response.contains(hidden);
    });
  }

  return {
    title,
    legend,
    onLayout(layout) {
      // The Library's Back control continues to name and reach the Library.
      if (library) return;
      back.setAttribute('aria-label', layout?.narrow ? ui.lesson.phoneBackLabel : desktopBack);
    },
    responseText() {
      const read = selector => shown(selector)?.textContent.trim() || '';
      const feedback = read('[data-dojo-feedback]');
      const hint = read('[data-dojo-hint-history]');
      if (!library) return feedback || hint;
      const heading = read('[data-dojo-library-feedback-heading]');
      return hint || [heading, feedback].filter(Boolean).join(' ');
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
}

