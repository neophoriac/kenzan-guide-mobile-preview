import { createPracticeEngine } from '../practice-client.mjs';
import { legalMoves } from '../rules.mjs';
import { defendThreatReply } from './goals.mjs';

function pause(signal, delay) {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const abort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, delay);
    signal.addEventListener('abort', abort, { once: true });
  });
}

export function createDojoOpponent({ engineFactory = createPracticeEngine, delay = 280 } = {}) {
  let engine;
  async function reply({ session, signal }) {
    signal.throwIfAborted();
    const { position, pending, exercise, moves, history } = session;
    const game = exercise.kind === 'game';
    const recorded = pending?.reply;
    const legal = legalMoves(position);
    if (recorded && !legal.includes(recorded)) throw new Error('Invalid Dojo lesson reply');
    if (recorded || !legal.length || exercise.kind === 'build' || exercise.kind === 'collect') {
      await pause(signal, delay);
      return recorded;
    }
    const threat = exercise.kind === 'defend' && pending?.kind === 'refutation'
      ? defendThreatReply(exercise.goal, position, pending.move) : undefined;
    if (threat) {
      await pause(signal, delay);
      return threat;
    }
    engine ??= engineFactory();
    const level = exercise.level ?? 1;
    const context = { position, start: exercise.start, moves, history, seed: 12, signal };
    const response = game ? await engine.chooseMove({ ...context, level })
      : (await Promise.all([engine.analyzePosition({ ...context, timeMs: 240, count: 1 }), pause(signal, delay)]))[0].lines[0]?.move;
    signal.throwIfAborted();
    if (game && response === null) return null;
    if (!game && response === undefined) return;
    if (!legal.includes(response)) throw new Error('No legal Dojo reply');
    return response;
  }
  return { reply, dispose() { engine?.dispose(); engine = undefined; } };
}
