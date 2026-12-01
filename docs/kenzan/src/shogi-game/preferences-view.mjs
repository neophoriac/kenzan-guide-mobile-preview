export function mountShogiPreferences({ root, preferences, engineOptions, update, signal }) {
  const controls = [...root.querySelectorAll('[data-shogi-preference]')];

  function render() {
    const settings = preferences.get();
    const engines = engineOptions();
    for (const input of controls) {
      const field = input.dataset.shogiPreference;
      const current = settings[field];
      if (input.type === 'checkbox') {
        input.checked = current;
      } else if (field === 'freeEngine' || field === 'suggestionEngine') {
        input.replaceChildren(...engines.map(({ id, label, available }) => {
          const option = new Option(available ? label : `${label} (unavailable here)`, id);
          option.disabled = !available;
          return option;
        }));
        input.value = current;
      } else input.value = current;
    }
  }

  root.addEventListener('toggle', () => { if (root.open) render(); }, { signal });
  root.addEventListener('change', event => {
    const input = event.target;
    const name = input.dataset.shogiPreference;
    if (!name) return;
    const value = input.type === 'checkbox' ? input.checked : input.value;
    update(name, preferences.set(name, value));
  }, { signal });
  render();
}
