import { loadRankedEngine } from './ranked-client.mjs';
import { HAND_TYPES, legalMoves, parseSfen, START_SFEN, toSfen } from './rules.mjs';

export const KENZAN_TUNING_RANGES = Object.freeze({
  profile: Object.freeze({ min: 1, max: 11 }),
  depth: Object.freeze({ min: 1, max: 6 }),
  variant: Object.freeze({ min: 0, max: 2 }),
  randomThreshold: Object.freeze({ min: 0, max: 15 }),
});
// Seio, the highest-ranked opponent, uses these four search settings.
export const DEFAULT_KENZAN_TUNING = Object.freeze({ profile: 1, depth: 6, variant: 0, randomThreshold: 0 });

const BASE_PIECES = ' PLNSGBRK';
const PROMOTED_PIECES = 'PLNS BR';
const MATERIAL = Object.freeze({ P: 18, L: 4, N: 4, S: 4, G: 4, B: 2, R: 2 });
const SEARCH_LIMIT_MS = 62000;

export function normalizeKenzanTuning(tuning) {
  return Object.freeze(Object.fromEntries(Object.entries(KENZAN_TUNING_RANGES).map(([key, { min, max }]) => {
    const value = tuning?.[key];
    return [key, Number.isInteger(value) && value >= min && value <= max ? value : DEFAULT_KENZAN_TUNING[key]];
  })));
}

/** The browser payload is a Blob worker with a self-contained, compressed Wasm interpreter. */
export function supportsKenzan() {
  return typeof document === 'object' && typeof Worker === 'function' &&
    typeof WebAssembly === 'object' && typeof DecompressionStream === 'function';
}

function initialFor(position, start) {
  const initial = parseSfen(start, { capturesToHand: position.capturesToHand });
  if (initial.moveNumber !== 1) throw new Error('The Kenzan CPU needs a history from move one.');
  const totals = { ...initial.hands.b };
  for (const type of HAND_TYPES) totals[type] += initial.hands.w[type];
  for (const piece of initial.board) {
    if (piece && piece.type !== 'K') totals[piece.type]++;
  }
  if (HAND_TYPES.some(type => totals[type] > MATERIAL[type])) {
    throw new Error('The starting position has too many pieces for the Kenzan CPU.');
  }
  return initial;
}

export function supportsKenzanPosition(position, start) {
  if (!position || (position.turn !== 'b' && position.turn !== 'w')) return false;
  if (start === undefined) return true;
  try {
    initialFor(position, start);
    return true;
  } catch {
    return false;
  }
}

export function packNativeStart(initial) {
  const standard = START_SFEN.replace(' b ', ` ${initial.turn} `);
  if (initial.capturesToHand && toSfen(initial) === standard) return undefined;
  const bytes = new Uint8Array(121);
  const sideCode = { b: 0x10, w: 0x20 };
  initial.board.forEach((piece, index) => {
    if (!piece) return;
    const type = piece.promoted ? 9 + PROMOTED_PIECES.indexOf(piece.type) : BASE_PIECES.indexOf(piece.type);
    bytes[index] = sideCode[piece.side] + type;
  });
  for (const side of ['b', 'w']) {
    for (const type of HAND_TYPES) bytes[81 + sideCode[side] + BASE_PIECES.indexOf(type)] = initial.hands[side][type];
  }
  return { bytes, noCapturedHand: !initial.capturesToHand };
}

export function createKenzanEngine({ loadEngine = loadRankedEngine, timeoutMs = SEARCH_LIMIT_MS } = {}) {
  let client;
  let active;
  let settled = Promise.resolve();
  let latest = 0;
  let disposed = false;

  function release() {
    client?.dispose();
    client = undefined;
  }

  // A named opponent ({ id, profile }) plays with its own installed preset, resignation included.
  async function chooseMove({ position, start, moves, tuning, opponent, seed, signal, onProgress }) {
    signal?.throwIfAborted();
    // A new request after a cancelled one (for example a restarted lesson) waits for the old search to
    // release the engine instead of failing over to another engine.
    // If several requests wait on the same cancelled search, only the newest one goes ahead.
    const ticket = ++latest;
    if (active?.signal.aborted) await settled;
    signal?.throwIfAborted();
    if (ticket !== latest) throw new DOMException('A newer Kenzan CPU request replaced this one.', 'AbortError');
    if (disposed || active) throw new Error('The Kenzan CPU is closed or already calculating.');
    if (!Array.isArray(moves)) throw new Error('The Kenzan CPU needs the move history.');
    const initial = initialFor(position, start);
    const { profile, depth, variant, randomThreshold } = normalizeKenzanTuning(tuning);
    const current = new AbortController();
    active = current;
    let markSettled;
    settled = new Promise(resolve => { markSettled = resolve; });
    const abort = () => current.abort(signal.reason);
    let rejectOnAbort;
    const stopped = new Promise((_, reject) => {
      rejectOnAbort = () => reject(current.signal.reason);
      current.signal.addEventListener('abort', rejectOnAbort, { once: true });
    });
    signal?.addEventListener('abort', abort, { once: true });
    const timer = setTimeout(() => {
      current.abort(new DOMException('The Kenzan CPU took too long to finish the move.', 'TimeoutError'));
    }, timeoutMs);
    try {
      if (!client) {
        const create = await Promise.race([loadEngine(), stopped]);
        current.signal.throwIfAborted();
        client = create();
      }
      const move = await Promise.race([client.chooseMove({
        opponentId: opponent?.id ?? (position.turn === 'b' ? 'custom-hint' : 'custom-cpu'),
        profile: opponent?.profile ?? { id: profile, depth, variant, randomThreshold, resignation: 0 },
        ...(opponent && { retailRepetition: true }),
        sfen: toSfen(position), history: moves, starts: initial.turn, seed,
        initialPosition: packNativeStart(initial), searchSide: position.turn, signal: current.signal,
        onProgress: onProgress && (update => { if (!current.signal.aborted) onProgress(update); }),
      }), stopped]);
      current.signal.throwIfAborted();
      // For a named opponent, null is its decision not to move: a resignation, or the retail
      // repetition rule conceding even when the preset never resigns voluntarily.
      if (move === null && opponent) return null;
      if (!legalMoves(position).includes(move)) throw new Error('The Kenzan CPU returned no legal move.');
      return move;
    } catch (error) {
      release();
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      current.signal.removeEventListener('abort', rejectOnAbort);
      active = undefined;
      markSettled();
    }
  }

  function dispose() {
    disposed = true;
    active?.abort();
    release();
  }

  return { chooseMove, dispose };
}
