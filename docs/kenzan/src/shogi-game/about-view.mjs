export function mountShogiAbout(root, signal) {
  const trigger = root.querySelector('[data-shogi-about-open]');
  const dialog = root.querySelector('[data-shogi-about]');
  const tabs = Array.from(dialog.querySelectorAll('[role="tab"]'));
  const panels = Array.from(dialog.querySelectorAll('[role="tabpanel"]'));
  let current = 0;

  function select(index) {
    if (index === current) return;
    tabs[current].setAttribute('aria-selected', 'false');
    tabs[current].tabIndex = -1;
    panels[current].hidden = true;
    current = index;
    tabs[current].setAttribute('aria-selected', 'true');
    tabs[current].tabIndex = 0;
    panels[current].hidden = false;
    tabs[current].focus({ preventScroll: true });
  }

  const close = () => dialog.close();
  trigger.addEventListener('click', () => {
    if (dialog.open) return;
    dialog.showModal();
    tabs[current].focus({ preventScroll: true });
  }, { signal });
  dialog.querySelector('[data-shogi-about-close]').addEventListener('click', close, { signal });
  dialog.addEventListener('close', () => {
    if (trigger.getClientRects().length) trigger.focus({ preventScroll: true });
  }, { signal });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      return;
    }
    if (event.target !== tabs[current]) return;
    const move = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (move === undefined) return;
    event.preventDefault();
    select(move);
  }, { signal });
  tabs.forEach((tab, index) => tab.addEventListener('click', () => select(index), { signal }));
  signal.addEventListener('abort', close, { once: true });
  return close;
}
