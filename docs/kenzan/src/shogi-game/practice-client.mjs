import { legalMoves, toSfen } from './rules.mjs';
import { analyzePracticePositionAsync, choosePracticeMoveAsync } from './practice-search.mjs';
import { createLishogiEngine, supportsLishogi } from './lishogi-engine.mjs';
import { createPetiteEngine } from './petite-engine.mjs';
import { createFairyEngine, supportsFairy } from './fairy-engine.mjs';
import { createKenzanEngine, supportsKenzan, supportsKenzanPosition } from './kenzan-engine.mjs';
import { createLesserpyonEngine } from './lesserpyon-engine.mjs';
import { ShogiWorkerStartupError, supportsShogiWorker } from './worker-engine.mjs';
import { BUILT_IN_NAME, FAIRY_NAME, KENZAN_NAME, LESSERPYON_NAME, LISHOGI_NAME, PETITE_NAME } from './engine-names.mjs';

const FAIRY = { id: 'fairy', name: FAIRY_NAME, create: createFairyEngine, supports: supportsFairy };
const PETITE = { id: 'petite', name: PETITE_NAME, create: createPetiteEngine, supports: supportsShogiWorker, canResign: true };
const LISHOGI = { id: 'lishogi', name: LISHOGI_NAME, create: createLishogiEngine, supports: supportsLishogi, canResign: true };
const KENZAN = { id: 'kenzan', name: KENZAN_NAME, create: createKenzanEngine, supports: supportsKenzan };
const LESSERPYON = { id: 'lesserpyon', name: LESSERPYON_NAME, create: createLesserpyonEngine, supports: supportsShogiWorker };
const ENGINES = [LISHOGI, PETITE, FAIRY, KENZAN, LESSERPYON];

function runWorker(position, options) {
  const { signal, history = [], onProgress, ...search } = options;
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([SHOGI_PRACTICE_WORKER], { type: 'text/javascript' }));
    let worker;
    let timer;
    let settled = false;
    function finish(error, move) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      worker?.terminate();
      URL.revokeObjectURL(url);
      if (error) reject(error);
      else resolve(move);
    }
    const abort = () => finish(signal.reason);
    try {
      worker = new Worker(url);
      worker.addEventListener('message', ({ data }) => {
        if (settled || data.id !== 1) return;
        if (data.progress) onProgress?.(data.progress);
        else finish(data.error ? new Error(data.error) : null, options.analysisCount ? data.lines : data.move);
      });
      worker.addEventListener('error', event => {
        event.preventDefault();
        finish(new Error('The Shogi practice worker could not start.'));
      });
      worker.addEventListener('messageerror', () => finish(new Error('Could not read the practice move.')));
      signal?.addEventListener('abort', abort, { once: true });
      timer = setTimeout(() => finish(new Error('The practice CPU took too long.')), 12000);
      worker.postMessage({ id: 1, sfen: toSfen(position), capturesToHand: position.capturesToHand,
        history: history.map(toSfen), reportProgress: Boolean(onProgress), ...search });
    } catch (error) {
      finish(error);
    }
  });
}

async function chooseFallbackMove(position, options) {
  options.signal?.throwIfAborted();
  try {
    return await runWorker(position, options);
  } catch {
    options.signal?.throwIfAborted();
    return choosePracticeMoveAsync(position, options);
  }
}

async function analyzeFallbackPosition(position, options) {
  options.signal?.throwIfAborted();
  let lines;
  try {
    lines = await runWorker(position, options);
  } catch {
    options.signal?.throwIfAborted();
    lines = await analyzePracticePositionAsync(position, options);
  }
  options.signal?.throwIfAborted();
  return lines;
}

/** Route general practice and hints, retaining the automatic fallback chain. */
export function createPracticeEngine() {
  const preferPetite = new URLSearchParams(globalThis.location?.search).get('shogi-engine') === 'petite';
  const standard = preferPetite ? [PETITE, LISHOGI, FAIRY] : [LISHOGI, PETITE, FAIRY];
  const unavailable = new Set();
  let active;

  function engineOptions() {
    return [
      { id: 'auto', label: 'Automatic', available: true },
      ...ENGINES.map(engine => ({ id: engine.id, label: engine.name, available: engine.supports() })),
      { id: 'built-in', label: BUILT_IN_NAME, available: true },
    ];
  }

  function candidates(position, preference, { start, analysis = false } = {}) {
    if (preference === 'built-in') return [];
    const automatic = position.capturesToHand ? standard : [FAIRY];
    const selected = ENGINES.find(engine => engine.id === preference);
    const compatible = selected === KENZAN ? !analysis && supportsKenzanPosition(position, start)
      : selected === LESSERPYON ? !analysis && position.capturesToHand
      : position.capturesToHand || selected === FAIRY;
    const list = selected && compatible
      ? new Set([selected, ...automatic])
      : automatic;
    return Array.from(list).filter(engine => !unavailable.has(engine) && engine.supports());
  }

  function fallbackName(preference) {
    return preference === 'built-in' ? BUILT_IN_NAME : `${BUILT_IN_NAME} (fallback)`;
  }

  function preferredEngine(position, preference = 'auto', start) {
    return candidates(position, preference, { start })[0]?.name ?? fallbackName(preference);
  }

  function closeEngine() {
    const previous = active;
    active = undefined;
    previous?.engine.dispose();
  }

  function acquireEngine(engine) {
    if (active?.descriptor !== engine) {
      closeEngine();
      active = { descriptor: engine, engine: engine.create() };
    }
    return active;
  }

  async function chooseMove({ position, start, moves, history, level, suggest, seed, signal, onEngine, onProgress,
    preference = 'auto', tuning }) {
    signal?.throwIfAborted();
    const skill = suggest ? 20 : Math.round((level - 1) * 20 / 9);
    const depth = skill === 20 ? 0 : 1 + Math.round(skill * 15 / 19);
    const legal = legalMoves(position);
    for (const engine of candidates(position, preference, { start })) {
      let attempt;
      onEngine?.(engine.name);
      try {
        attempt = acquireEngine(engine);
        const move = await attempt.engine.chooseMove({ position, start, moves, skill, depth, tuning, seed, signal, onProgress });
        signal?.throwIfAborted();
        if (legal.includes(move) || (move === null && !suggest && engine.canResign)) return move;
      } catch (error) {
        if (engine === LESSERPYON && error instanceof ShogiWorkerStartupError) unavailable.add(engine);
        // Unavailable and invalid engines leave the same position for the next attempt.
      }
      if (attempt && active === attempt) closeEngine();
      signal?.throwIfAborted();
      if (engine !== KENZAN && engine !== LESSERPYON) unavailable.add(engine);
    }
    closeEngine();
    onEngine?.(fallbackName(preference));
    return chooseFallbackMove(position, { history, level: suggest ? 10 : level, seed, signal, onProgress });
  }

  async function analyzePosition({ position, start, moves, history, preference = 'auto', seed, signal,
    timeMs = 1000, count = 3, engineId, onEngine, onProgress }) {
    signal?.throwIfAborted();
    if (!Number.isInteger(timeMs) || timeMs < 100 || timeMs > 3000 ||
        !Number.isInteger(count) || count < 1 || count > 3) {
      throw new RangeError('Shogi analysis requires 100–3000 ms and one to three lines.');
    }
    const legal = new Set(legalMoves(position));
    const multiPv = Math.min(count, legal.size);
    if (!multiPv) throw new Error('The position has no legal move to analyze.');
    const available = candidates(position, engineId ?? preference, { start, analysis: true });
    for (const engine of available) {
      if (engineId && engine.id !== engineId) continue;
      let attempt;
      onEngine?.(engine.name);
      try {
        attempt = acquireEngine(engine);
        const lines = (await attempt.engine.analyzePosition({ position, start, moves, skill: 20, depth: 0,
          timeMs, multiPv, signal, onProgress })).filter(line => legal.has(line.move));
        signal?.throwIfAborted();
        if (lines.length) return { engineId: engine.id, engineName: engine.name, lines };
      } catch {
        // Analysis may fall back while selecting an engine. Later scores stay on its scale.
      }
      if (attempt && active === attempt) closeEngine();
      signal?.throwIfAborted();
      unavailable.add(engine);
    }
    if (engineId && engineId !== 'built-in') throw new Error('The selected engine could not analyze this position.');
    closeEngine();
    const engineName = fallbackName(preference);
    onEngine?.(engineName);
    const lines = await analyzeFallbackPosition(position, {
      history, level: 10, seed, signal, maxMs: timeMs, analysisCount: multiPv, onProgress,
    });
    if (!lines.length) throw new Error('The built-in engine could not analyze this position.');
    return { engineId: 'built-in', engineName, lines };
  }

  function dispose() {
    closeEngine();
    unavailable.clear();
  }

  return { chooseMove, analyzePosition, preferredEngine, engineOptions, dispose };
}
