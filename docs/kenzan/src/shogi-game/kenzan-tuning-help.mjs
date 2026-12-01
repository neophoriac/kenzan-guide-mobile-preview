export function mountKenzanTuningHelp(root, signal) {
  let active = null;

  function close() {
    if (!active) return;
    active.tooltip.hidden = true;
    active.tooltip.removeAttribute('data-below');
    active.button.setAttribute('aria-expanded', 'false');
    active = null;
  }

  for (const heading of root.querySelectorAll('[data-shogi-tuning-help]')) {
    const button = heading.querySelector('button');
    const tooltip = heading.querySelector('[role="tooltip"]');

    function show(pinned = false) {
      if (active?.button === button) {
        active.pinned ||= pinned;
        return;
      }
      close();
      active = { heading, button, tooltip, pinned };
      tooltip.hidden = false;
      tooltip.toggleAttribute('data-below', tooltip.getBoundingClientRect().top < 0);
      button.setAttribute('aria-expanded', 'true');
    }

    heading.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || active?.pinned || active?.button.matches(':focus-visible')) return;
      show();
    }, { signal });
    heading.parentElement.addEventListener('pointerleave', () => {
      if (active?.button === button && !active.pinned && !button.matches(':focus-visible')) close();
    }, { signal });
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) show();
    }, { signal });
    button.addEventListener('click', () => {
      if (active?.button === button && active.pinned) close();
      else show(true);
    }, { signal });
  }

  function closeOutside(event) {
    if (active && !active.heading.contains(event.target)) close();
  }

  document.addEventListener('pointerdown', closeOutside, { signal });
  document.addEventListener('focusin', closeOutside, { signal });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  }, { signal });
  signal.addEventListener('abort', close, { once: true });
  return close;
}
