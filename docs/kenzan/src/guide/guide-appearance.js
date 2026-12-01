const guideAppearance = (() => {
  const key = 'kenzan-guide:appearance';
  const root = document.documentElement;
  const device = window.matchMedia('(prefers-color-scheme: dark)');
  const storage = window.kenzanStorage;
  const normalize = value => value === 'light' || value === 'dark' ? value : 'system';
  let preference = normalize(storage.getItem(key));

  function apply() {
    root.dataset.guideTheme = preference === 'system' ? (device.matches ? 'dark' : 'light') : preference;
  }

  apply();
  device.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== key) return;
    preference = normalize(storage.getItem(key));
    apply();
  });

  function mount(buttons, signal) {
    const isDark = () => root.dataset.guideTheme === 'dark';
    const update = () => {
      for (const button of buttons) button.setAttribute('aria-pressed', String(isDark()));
    };
    update();
    device.addEventListener('change', update, { signal });
    window.addEventListener('storage', update, { signal });
    function toggle() {
      preference = isDark() ? 'light' : 'dark';
      apply();
      update();
      storage.setItem(key, preference);
    }
    for (const button of buttons) button.addEventListener('click', toggle, { signal });
  }

  return { mount };
})();
