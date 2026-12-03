import { effectivePieceColors, isArtworkPreference, supportsSideFinish } from './artwork.mjs';
import { mountShogiArtworkPicker } from './artwork-view.mjs';

export function mountShogiPreferences({ root, preferences, engineOptions, update, signal }) {
  const controls = [...root.querySelectorAll('[data-shogi-preference]')];
  const colors = controls.filter(input => input.dataset.shogiPreference === 'pieceColors');
  const sideFinish = root.querySelector('[data-shogi-side-finish]');
  const artwork = mountShogiArtworkPicker(root, signal);

  function renderArtwork(settings) {
    sideFinish.hidden = !supportsSideFinish(settings);
    for (const input of colors) input.checked = input.value === effectivePieceColors(settings);
    artwork(settings);
  }

  function render() {
    const settings = preferences.get();
    const engines = engineOptions();
    for (const input of controls) {
      const field = input.dataset.shogiPreference;
      const current = settings[field];
      if (input.type === 'checkbox') {
        input.checked = current;
      } else if (input.type === 'radio') {
        input.checked = input.value === current;
      } else if (field === 'freeEngine' || field === 'suggestionEngine') {
        input.replaceChildren(...engines.map(({ id, label, available }) => {
          const option = new Option(available ? label : `${label} (unavailable here)`, id);
          option.disabled = !available;
          return option;
        }));
        input.value = current;
      } else input.value = current;
    }
    renderArtwork(settings);
  }

  root.addEventListener('toggle', () => { if (root.open) render(); }, { signal });
  root.addEventListener('change', event => {
    const input = event.target;
    const name = input.dataset.shogiPreference;
    if (!name) return;
    const value = input.type === 'checkbox' ? input.checked : input.value;
    const settings = preferences.set(name, value);
    if (isArtworkPreference(name)) renderArtwork(settings);
    update(name, settings);
  }, { signal });
  render();
}
