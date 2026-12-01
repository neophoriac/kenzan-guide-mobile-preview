import { loadRankedEngine } from './ranked-client.mjs';
import { applyMove, toSfen } from './rules.mjs';

export const HOUO_ID = 'ranked-29';

/**
 * Probe Houo from one recorded Kiryu turn. Each seed models a possible random
 * state at the next CPU decision, with all earlier moves forced as observed.
 */
export function createHouoReplyProbe({
  opponent, position, history, starts, signal, timeoutMs = 26000, loadEngine = loadRankedEngine,
}) {
  if (opponent?.id !== HOUO_ID || position?.turn !== 'b' || !Array.isArray(history)) {
    throw new Error('Houo analysis needs a recorded Kiryu turn.');
  }
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error('Invalid Houo probe time limit.');
  const { id: opponentId, profile } = opponent;
  const recordedMoves = [...history];
  let engine;
  let pending;
  let closed = false;

  function release() {
    engine?.dispose();
    engine = undefined;
  }

  async function forMove(move, { seed = 0, onProgress } = {}) {
    signal?.throwIfAborted();
    if (closed) throw new DOMException('Houo analysis was closed.', 'AbortError');
    if (pending) throw new Error('Houo is already testing a reply.');
    if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new Error('Invalid Houo probe seed.');
    const next = applyMove(position, move);
    const current = new AbortController();
    pending = current;
    const onAbort = () => current.abort(signal.reason);
    let rejectOnAbort;
    const stopped = new Promise((_, reject) => {
      rejectOnAbort = () => reject(current.signal.reason);
      current.signal.addEventListener('abort', rejectOnAbort, { once: true });
    });
    signal?.addEventListener('abort', onAbort, { once: true });
    const timer = setTimeout(() => {
      current.abort(new DOMException('Houo did not finish this reply within the time limit.', 'TimeoutError'));
    }, timeoutMs);
    try {
      if (!engine) {
        const create = await Promise.race([loadEngine(), stopped]);
        current.signal.throwIfAborted();
        engine = create();
      }
      const reply = await Promise.race([engine.chooseMove({
        opponentId, profile, starts, seed, history: [...recordedMoves, move],
        sfen: toSfen(next), signal: current.signal,
        onProgress: onProgress && (update => { if (!current.signal.aborted) onProgress(update); }),
      }), stopped]);
      current.signal.throwIfAborted();
      if (reply !== null) applyMove(next, reply);
      return reply;
    } catch (error) {
      release();
      throw error;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      current.signal.removeEventListener('abort', rejectOnAbort);
      pending = undefined;
    }
  }

  function dispose() {
    closed = true;
    pending?.abort();
    release();
  }

  return { forMove, dispose };
}
