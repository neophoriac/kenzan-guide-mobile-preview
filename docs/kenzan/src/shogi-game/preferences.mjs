import { DEFAULT_KENZAN_TUNING, KENZAN_TUNING_RANGES } from './kenzan-engine.mjs';
import { resolveShogiMode } from './mode.mjs';
import { DEFAULT_ARTWORK, shogiArtworkSet } from './artwork.mjs';

export const SHOGI_PREFERENCES_KEY = 'kenzan-guide:shogi:preferences';
export const KENZAN_PREFERENCE_FIELDS = Object.freeze({
  kenzanDepth: 'depth',
  kenzanProfile: 'profile',
  kenzanVariant: 'variant',
  kenzanVariety: 'randomThreshold',
});
export const KENZAN_CONTROL_FIELDS = Object.freeze(['kenzanMode', 'kenzanLevel', ...Object.keys(KENZAN_PREFERENCE_FIELDS)]);
const kenzanDefaults = Object.fromEntries(Object.entries(KENZAN_PREFERENCE_FIELDS)
  .map(([field, key]) => [field, DEFAULT_KENZAN_TUNING[key]]));
const previousKenzanDefaults = Object.entries({ kenzanDepth: 3, kenzanProfile: 10, kenzanVariant: 2, kenzanVariety: 0 });

const defaults = Object.freeze({
  // 'types' color-codes each kind, 'sides' uses ebony and ivory, and 'off' shows plain wood.
  pieceColors: 'types',
  boardArtwork: DEFAULT_ARTWORK,
  pieceArtwork: DEFAULT_ARTWORK,
  pieceLabels: true,
  pieceNames: false,
  instructions: 'top',
  allowUndo: false,
  showLastMove: true,
  showSearchDetails: false,
  animateMoves: true,
  rankedHints: false,
  freeEngine: 'auto',
  suggestionEngine: 'auto',
  kenzanMode: 'difficulty',
  kenzanLevel: DEFAULT_KENZAN_TUNING.depth,
  ...kenzanDefaults,
});
const pieceColorChoices = new Set(['off', 'types', 'sides']);
const engineChoices = new Set(['auto', 'lishogi', 'petite', 'fairy', 'kenzan', 'lesserpyon', 'built-in']);
const fields = Object.entries(defaults);

function isValid(field, value) {
  if (field === 'instructions') return value === 'top' || value === 'beside';
  if (field === 'pieceColors') return pieceColorChoices.has(value);
  if (field === 'boardArtwork' || field === 'pieceArtwork') return Boolean(shogiArtworkSet(value));
  if (field === 'kenzanMode') return value === 'difficulty' || value === 'fine';
  const range = KENZAN_TUNING_RANGES[field === 'kenzanLevel' ? 'depth' : KENZAN_PREFERENCE_FIELDS[field]];
  if (range) return Number.isInteger(value) && value >= range.min && value <= range.max;
  return typeof defaults[field] === 'boolean' ? typeof value === 'boolean' : engineChoices.has(value);
}

export function selectedKenzanTuning(settings) {
  if (settings.kenzanMode === 'difficulty') {
    return { ...DEFAULT_KENZAN_TUNING, depth: settings.kenzanLevel };
  }
  return Object.fromEntries(Object.entries(KENZAN_PREFERENCE_FIELDS).map(([field, key]) => [key, settings[field]]));
}

function readPreferences(getStorage) {
  try {
    const saved = JSON.parse(getStorage().getItem(SHOGI_PREFERENCES_KEY));
    const normalized = Object.fromEntries(fields.map(([field, fallback]) => {
      const value = saved?.[field];
      return [field, isValid(field, value) ? value : fallback];
    }));
    // Before the three-way choice, piece color was an on/off switch.
    if (!Object.hasOwn(saved ?? {}, 'pieceColors') && typeof saved?.colorPieces === 'boolean') {
      normalized.pieceColors = saved.colorPieces ? 'types' : 'off';
    }
    if (!Object.hasOwn(saved ?? {}, 'kenzanMode')) {
      // Before difficulty mode, a saved departure from the old defaults was a manual override.
      const wasFineTuned = previousKenzanDefaults.some(([field, value]) =>
        isValid(field, saved?.[field]) && saved[field] !== value);
      if (wasFineTuned) {
        normalized.kenzanMode = 'fine';
        normalized.kenzanLevel = normalized.kenzanDepth;
      } else {
        Object.assign(normalized, kenzanDefaults);
      }
    } else if (saved.kenzanMode === 'difficulty' && saved.kenzanLevel === 3 &&
        previousKenzanDefaults.every(([field, value]) => saved[field] === value)) {
      // Older builds saved all defaults even when only unrelated settings changed.
      Object.assign(normalized, kenzanDefaults, { kenzanLevel: defaults.kenzanLevel });
    }
    return { settings: Object.freeze(normalized), startingMode: resolveShogiMode(saved?.mode ?? saved?.tab) };
  } catch {
    return { settings: defaults };
  }
}

export function createShogiPreferences({
  getStorage = () => globalThis.kenzanStorage ?? globalThis.localStorage,
} = {}) {
  const { settings, startingMode } = readPreferences(getStorage);
  let preferences = settings;

  function set(field, value) {
    if (!Object.hasOwn(defaults, field) || !isValid(field, value)) return preferences;
    if (preferences[field] !== value) preferences = Object.freeze({ ...preferences, [field]: value });
    try {
      const saved = startingMode ? { ...preferences, mode: startingMode } : preferences;
      getStorage().setItem(SHOGI_PREFERENCES_KEY, JSON.stringify(saved));
    } catch {
      // Embedded guides without the storage facade can still use this tab's settings.
    }
    return preferences;
  }

  return { get: () => preferences, set, startingMode };
}
