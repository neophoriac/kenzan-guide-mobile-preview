export function mountShogiToolbar(root, signal) {
  const menus = [...root.querySelectorAll('.shogi-tools > details')];
  const opened = () => menus.find(menu => menu.open);
  const preferences = root.querySelector('[data-shogi-preferences]');
  const preferencePanel = preferences.querySelector('.shogi-preference-panel');
  const viewport = window.visualViewport;

  function fitPreferences() {
    if (!preferences.open) return;
    const viewportBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
    const room = viewportBottom - preferencePanel.getBoundingClientRect().top;
    preferencePanel.style.setProperty('--shogi-preferences-room', `${room}px`);
  }
  window.addEventListener('resize', fitPreferences, { signal });
  viewport?.addEventListener('resize', fitPreferences, { signal });
  viewport?.addEventListener('scroll', fitPreferences, { signal });

  for (const menu of menus) {
    menu.addEventListener('toggle', () => {
      if (!menu.open) return;
      for (const other of menus) {
        if (other !== menu) other.open = false;
      }
      if (menu === preferences) fitPreferences();
    }, { signal });
  }

  function closeOutside(event) {
    const menu = opened();
    if (menu && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  }

  document.addEventListener('pointerdown', closeOutside, { signal });
  document.addEventListener('focusin', closeOutside, { signal });
  root.addEventListener('keydown', event => {
    const menu = opened();
    if (event.key !== 'Escape' || !menu?.contains(event.target)) return;
    event.preventDefault();
    event.stopPropagation();
    menu.open = false;
    menu.querySelector('summary').focus();
  }, { signal });

  function close() {
    for (const menu of menus) menu.open = false;
  }
  signal.addEventListener('abort', close, { once: true });
  return close;
}
