import { createUsiProgressReporter } from './search-progress.mjs';
import { collectUsiAnalysis } from './usi-analysis.mjs';

const GLUE_URL = 'assets/shogi-lishogi/yaneuraou.k-p.js';
const SEARCH_MS = 3000;
const STARTUP_LIMIT_MS = 20000;
let factoryLoad;

export class LishogiStartupError extends Error {}

export function supportsLishogi() {
  return globalThis.crossOriginIsolated === true && typeof SharedArrayBuffer === 'function'
    && typeof globalThis.WebAssembly?.Memory === 'function' && typeof Worker === 'function';
}

function loadFactory() {
  factoryLoad ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(GLUE_URL, document.baseURI);
    const timer = setTimeout(() => {
      script.remove();
      reject(new Error('The Lishogi engine script did not load in time.'));
    }, STARTUP_LIMIT_MS);
    script.onload = () => {
      clearTimeout(timer);
      script.remove();
      const factory = globalThis.YaneuraOu_K_P;
      if (typeof factory === 'function') resolve(factory);
      else reject(new Error('The Lishogi engine factory did not load.'));
    };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error('The Lishogi engine files did not load.'));
    };
    document.head.append(script);
  }).catch(error => {
    factoryLoad = undefined;
    throw error;
  });
  return factoryLoad;
}

function awaitStep(signal, timeout, start) {
  let cleanup;
  let timer;
  let abort;
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    abort = () => reject(signal.reason);
    signal.addEventListener('abort', abort, { once: true });
    timer = setTimeout(() => reject(new Error('The Lishogi engine did not respond.')), timeout);
    cleanup = start(resolve, reject);
  }).finally(() => {
    clearTimeout(timer);
    if (abort) signal.removeEventListener('abort', abort);
    cleanup?.();
  });
}

function searchThreads() {
  const coarsePointer = globalThis.matchMedia?.('(pointer: coarse)').matches;
  return coarsePointer || navigator.hardwareConcurrency < 4 ? 1 : 2;
}

/** Own the vendor module and its pthreads for one active match. */
export function createLishogiEngine() {
  const lifetime = new AbortController();
  let module;
  let active = false;
  let activeMultiPv = 1;

  function dispose(reason) {
    if (lifetime.signal.aborted) return;
    lifetime.abort(reason);
    module?.terminate();
    module = undefined;
  }

  function until(command, matches, timeout = STARTUP_LIMIT_MS, observe) {
    return awaitStep(lifetime.signal, timeout, resolve => {
      const engine = module;
      let matched = false;
      const onLine = line => {
        if (matched || lifetime.signal.aborted) return;
        if (matches(line)) {
          matched = true;
          resolve(line);
        }
        else observe?.(line);
      };
      engine.addMessageListener(onLine);
      try { engine.postMessage(command); }
      catch (error) { engine.removeMessageListener(onLine); throw error; }
      return () => engine.removeMessageListener(onLine);
    });
  }

  async function startEngine() {
    await awaitStep(lifetime.signal, STARTUP_LIMIT_MS, (resolve, reject) => {
      void loadFactory().then(async factory => {
        lifetime.signal.throwIfAborted();
        const options = {};
        try { return await factory(options); }
        catch (error) { options.terminate?.(); throw error; }
      }).then(engine => {
        if (lifetime.signal.aborted) engine.terminate();
        else {
          module = engine;
          resolve();
        }
      }, reject);
    });
    await until('usi', line => line === 'usiok');
    for (const [name, value] of [
      ['Threads', searchThreads()], ['USI_Hash', 16], ['USI_Ponder', false],
      ['USI_OwnBook', false], ['BookFile', 'no_book'], ['NetworkDelay', 0], ['NetworkDelay2', 0],
      ['EnteringKingRule', 'NoEnteringKing'],
    ]) module.postMessage(`setoption name ${name} value ${value}`);
    await until('isready', line => line === 'readyok');
    module.postMessage('usinewgame');
  }

  async function chooseMove({ start, moves, skill, signal, onProgress, timeMs = SEARCH_MS, multiPv }) {
    signal?.throwIfAborted();
    lifetime.signal.throwIfAborted();
    if (active) throw new Error('The Lishogi engine is already calculating a move.');
    active = true;
    const abort = () => dispose(signal.reason);
    signal?.addEventListener('abort', abort, { once: true });
    try {
      if (!module) {
        try { await startEngine(); }
        catch (error) {
          lifetime.signal.throwIfAborted();
          throw new LishogiStartupError('The Lishogi engine could not start.', { cause: error });
        }
      }
      lifetime.signal.throwIfAborted();
      module.postMessage(`setoption name SkillLevel value ${skill}`);
      const count = multiPv ?? 1;
      if (activeMultiPv !== count) {
        module.postMessage(`setoption name MultiPV value ${count}`);
        activeMultiPv = count;
      }
      // Include the entire game so the engine can account for repetition.
      module.postMessage(`position sfen ${start}${moves.length ? ` moves ${moves.join(' ')}` : ''}`);
      const analysis = multiPv ? collectUsiAnalysis(multiPv) : undefined;
      const reportProgress = createUsiProgressReporter(onProgress, undefined, timeMs);
      reportProgress?.('info time 0');
      const reply = await until(`go movetime ${timeMs}`, line => line.startsWith('bestmove '),
        timeMs + 5000, line => {
          analysis?.observe(line);
          reportProgress?.(line);
        });
      if (analysis) return analysis.lines();
      const move = reply.split(/\s+/)[1];
      return move === 'resign' ? null : move;
    } catch (error) {
      dispose(error);
      throw error;
    } finally {
      active = false;
      signal?.removeEventListener('abort', abort);
    }
  }

  return { chooseMove, analyzePosition: chooseMove, dispose };
}
