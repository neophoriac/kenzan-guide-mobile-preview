import { KENZAN_TUNING_RANGES } from './kenzan-engine.mjs';
import { mountKenzanTuningHelp } from './kenzan-tuning-help.mjs';
import { KENZAN_PREFERENCE_FIELDS } from './preferences.mjs';

export function mountKenzanSetup({ root, preferences, update, signal }) {
  const mode = root.querySelector('[data-shogi-preference="kenzanMode"]');
  const level = root.querySelector('[data-shogi-preference="kenzanLevel"]');
  const levelRow = root.querySelector('[data-shogi-kenzan-level-row]');
  const levelValue = root.querySelector('[data-shogi-kenzan-level-value]');
  const fine = root.querySelector('[data-shogi-kenzan-fine]');
  const closeHelp = mountKenzanTuningHelp(fine, signal);
  const fields = [...fine.querySelectorAll('[data-shogi-preference]')];
  const { min, max } = KENZAN_TUNING_RANGES.depth;
  level.min = min;
  level.max = max;

  for (const select of fields) {
    const key = KENZAN_PREFERENCE_FIELDS[select.dataset.shogiPreference];
    const range = KENZAN_TUNING_RANGES[key];
    select.replaceChildren(...Array.from({ length: range.max - range.min + 1 }, (_, index) => {
      const value = range.min + index;
      const label = key === 'randomThreshold' && value === 0 ? 'Off (0)' : String(value);
      return new Option(label, String(value));
    }));
  }

  function showLevel() {
    levelValue.value = `${level.value} / ${max}`;
    level.setAttribute('aria-valuetext', `Level ${level.value} of ${max}`);
  }

  function render(settings) {
    mode.value = settings.kenzanMode;
    level.value = settings.kenzanLevel;
    const detailed = settings.kenzanMode === 'fine';
    levelRow.hidden = detailed;
    fine.hidden = !detailed;
    if (!detailed) closeHelp();
    for (const select of fields) select.value = String(settings[select.dataset.shogiPreference]);
    showLevel();
  }

  level.addEventListener('input', showLevel, { signal });
  root.addEventListener('change', event => {
    const input = event.target;
    const key = input.dataset.shogiPreference;
    if (!key) return;
    const settings = preferences.set(key, input === mode ? input.value : Number(input.value));
    render(settings);
    update(key, settings);
  }, { signal });
  render(preferences.get());
  return visible => {
    root.hidden = !visible;
    if (!visible) closeHelp();
  };
}
