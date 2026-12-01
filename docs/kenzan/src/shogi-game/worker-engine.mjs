import { createUsiProgressReporter } from './search-progress.mjs';
import { collectUsiAnalysis } from './usi-analysis.mjs';

const STARTUP_LIMIT_MS = 15000;
const SEARCH_GRACE_MS = 5000;

export class ShogiWorkerStartupError extends Error {}

export function supportsShogiWorker() {
  return ['http:', 'https:'].includes(location.protocol)
    && typeof Worker === 'function' && typeof WebAssembly === 'object';
}

/** Own one worker per game. Termination interrupts a synchronous Wasm search. */
export function createShogiWorkerEngine({ url, name, spawn }) {
  let worker;
  let release;
  let ready = false;
  let pending;

  function finish(move, error) {
    if (!pending) return;
    const { signal, abort, timer, resolve, reject } = pending;
    pending = undefined;
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
    if (error) reject(error);
    else resolve(move);
  }

  function dispose(reason = new DOMException('Shogi search cancelled', 'AbortError')) {
    worker?.terminate();
    release?.();
    release = undefined;
    worker = undefined;
    ready = false;
    finish(null, reason);
  }

  function failure(message) {
    return ready ? new Error(message) : new ShogiWorkerStartupError(message);
  }

  function watchRequest() {
    if (!pending) return;
    clearTimeout(pending.timer);
    pending.timer = setTimeout(() => dispose(failure(`${name} did not respond.`)),
      ready ? pending.time + SEARCH_GRACE_MS : STARTUP_LIMIT_MS);
  }

  function openWorker() {
    const launched = spawn?.();
    const owned = launched?.worker ?? new Worker(new URL(url, document.baseURI), { name });
    release = launched?.release;
    owned.onmessage = ({ data }) => {
      if (worker !== owned) return;
      if (data.type === 'ready') {
        ready = true;
        watchRequest();
      } else if (data.type === 'search') pending?.reportProgress?.('info time 0');
      else if (data.type === 'info') {
        pending?.reportProgress?.(data.line);
        pending?.analysis?.observe(data.line);
      } else if (data.type === 'move') finish(pending?.analysis ? pending.analysis.lines() : data.move);
      else if (data.type === 'error') dispose(failure(data.message));
    };
    owned.onerror = event => {
      if (worker !== owned) return;
      event.preventDefault();
      dispose(failure(event.message || `${name} stopped.`));
    };
    owned.onmessageerror = () => {
      if (worker === owned) dispose(failure(`Could not read the ${name} reply.`));
    };
    return owned;
  }

  function chooseMove(request, signal, onProgress) {
    return new Promise((resolve, reject) => {
      signal?.throwIfAborted();
      if (pending) throw new Error(`${name} is already calculating a move.`);
      try { worker ??= openWorker(); }
      catch (error) { throw new ShogiWorkerStartupError(`Could not start ${name}.`, { cause: error }); }

      const abort = () => dispose(signal.reason);
      const reportProgress = createUsiProgressReporter(onProgress, request.depth, request.time);
      const analysis = request.multiPv ? collectUsiAnalysis(request.multiPv) : undefined;
      pending = { signal, abort, resolve, reject, time: request.time, reportProgress, analysis };
      signal?.addEventListener('abort', abort, { once: true });
      watchRequest();
      try { worker.postMessage({ ...request, reportProgress: Boolean(reportProgress || analysis) }); }
      catch (error) { dispose(failure(error.message)); }
    });
  }

  return { chooseMove, dispose };
}
