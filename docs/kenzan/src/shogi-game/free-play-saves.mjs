import { ShogiMatch } from './match.mjs';
import { getOutcome, positionKey } from './rules.mjs';

export const FREE_PLAY_SAVE_PREFIX = 'kenzan-guide:shogi:free-play:';
const VERSION = 1;
const LIMIT = 12;
const MAX_PLIES = 2048;
const SLOT_ID = /^[a-z0-9]+-[a-z0-9]+$/;

function readBrowserStorage() {
  return globalThis.localStorage;
}

function withStorage(getStorage, message, operation) {
  try {
    return operation(getStorage());
  } catch (cause) {
    throw new Error(message, { cause });
  }
}

function savedKeys(storage) {
  const keys = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (key?.startsWith(FREE_PLAY_SAVE_PREFIX) && SLOT_ID.test(key.slice(FREE_PLAY_SAVE_PREFIX.length))) keys.push(key);
  }
  return keys;
}

function slotKey(id) {
  if (typeof id !== 'string' || !SLOT_ID.test(id)) throw new Error('Choose a saved game first.');
  return FREE_PLAY_SAVE_PREFIX + id;
}

function isSave(value) {
  return value?.version === VERSION && Number.isSafeInteger(value.savedAt) && value.savedAt > 0 && value.savedAt <= 8.64e15 &&
    typeof value.opponentId === 'string' && /^[a-z0-9-]{1,80}$/.test(value.opponentId) &&
    ['b', 'w'].includes(value.first) && Number.isInteger(value.level) && value.level >= 1 && value.level <= 10 &&
    Number.isInteger(value.seed) && value.seed >= 0 && value.seed <= 0xffffffff &&
    typeof value.start === 'string' && value.start.length <= 512 && typeof value.capturesToHand === 'boolean' &&
    typeof value.resigned === 'boolean' && Array.isArray(value.moves) && value.moves.length <= MAX_PLIES &&
    value.moves.every(move => typeof move === 'string' && move.length >= 4 && move.length <= 5);
}

function parseRecord(raw) {
  try {
    if (raw.length > 1024 + MAX_PLIES * 8) throw new Error('Save is too large');
    const record = JSON.parse(raw);
    if (!isSave(record)) throw new Error('Invalid save record');
    return record;
  } catch (cause) {
    throw new Error('Could not read this saved game.', { cause });
  }
}

function metadata(id, { opponentId, first, level, moves, savedAt }) {
  return { id, opponentId, first, level, moveCount: moves.length, savedAt };
}

function verifyStart(resolveStart, { opponentId, first, start, capturesToHand }) {
  const expected = resolveStart(opponentId, first);
  if (!expected || start !== expected.sfen || capturesToHand !== (expected.capturesToHand ?? true)) {
    throw new Error('This saved game’s starting position is unavailable in this guide.');
  }
  return expected;
}

function restoreMatch(record, { retailRepetition = false }) {
  const match = new ShogiMatch(record.start, { capturesToHand: record.capturesToHand, retailRepetition });
  // Older ranked saves already contain accepted moves. Replay those moves and
  // use the current opponent's rules to continue from the restored position.
  const occurrences = retailRepetition ? null : new Map();
  for (const move of record.moves) {
    if (occurrences) {
      const key = positionKey(match.position);
      const count = (occurrences.get(key) ?? 0) + 1;
      if (count >= 4 && match.outcome) throw new Error('Move after a finished game');
      occurrences.set(key, count);
    }
    match.play(move);
  }
  if (record.resigned) {
    const outcome = retailRepetition ? getOutcome(match.position) : match.outcome;
    if (match.position.turn !== 'w' || outcome) throw new Error('Invalid CPU resignation');
    match.resignCpu();
  }
  return match;
}

export function createFreePlaySaves({ resolveStart, getStorage = readBrowserStorage }) {
  function read(operation) {
    return withStorage(getStorage, 'Could not read saved games from this browser.', operation);
  }

  function list() {
    const entries = read(storage => savedKeys(storage).map(key => [key.slice(FREE_PLAY_SAVE_PREFIX.length), storage.getItem(key)]));
    return entries.filter(([, raw]) => raw !== null).map(([id, raw]) => {
      try {
        const record = parseRecord(raw);
        verifyStart(resolveStart, record);
        return metadata(id, record);
      } catch {
        return { id, unavailable: true };
      }
    }).sort((left, right) => (right.savedAt ?? 0) - (left.savedAt ?? 0));
  }

  function save({ opponentId, first, level, seed, match }) {
    if (match.moves.length > MAX_PLIES) throw new Error('This game is too long to save.');
    const savedAt = Date.now();
    const record = {
      version: VERSION, savedAt, opponentId, first, level, seed,
      start: match.start, capturesToHand: match.position.capturesToHand,
      moves: [...match.moves], resigned: Boolean(match.resigned),
    };
    if (!isSave(record)) throw new Error('Could not save these game settings.');
    verifyStart(resolveStart, record);
    if (read(storage => savedKeys(storage).length) >= LIMIT) throw new Error(`Remove a saved game to make room. You can keep up to ${LIMIT}.`);
    const id = `${savedAt.toString(36)}-${Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(36)}`;
    withStorage(getStorage, 'Could not save this game in the browser.', storage => storage.setItem(slotKey(id), JSON.stringify(record)));
    return metadata(id, record);
  }

  function load(id) {
    const key = slotKey(id);
    const raw = read(storage => storage.getItem(key));
    if (raw === null) throw new Error('This saved game is no longer available.');
    const record = parseRecord(raw);
    const start = verifyStart(resolveStart, record);
    let match;
    try {
      match = restoreMatch(record, start);
    } catch (cause) {
      throw new Error('Could not restore the moves in this saved game.', { cause });
    }
    const { opponentId, first, level, seed } = record;
    return { opponentId, first, level, seed, match };
  }

  function remove(id) {
    const key = slotKey(id);
    withStorage(getStorage, 'Could not remove this saved game from the browser.', storage => storage.removeItem(key));
  }

  return { limit: LIMIT, list, save, load, remove };
}
