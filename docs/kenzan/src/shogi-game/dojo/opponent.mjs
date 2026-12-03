import { createKenzanEngine, supportsKenzan } from '../kenzan-engine.mjs';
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

export function createDojoOpponent({ engineFactory = createPracticeEngine, kenzanFactory = createKenzanEngine,
  kenzanAvailable = supportsKenzan, delay = 280 } = {}) {
  let engine;
  let kenzan;
  // Game attempts (sessions) whose opponent is currently the practice engine instead of the
  // original CPU. Keyed by session, so a restarted game starts with a clean label.
  const fallback = new WeakSet();
  // A game that names an original opponent plays the Kenzan CPU with that preset. If the CPU
  // cannot run here, the game falls back to the practice engine at the exercise's level.
  async function kenzanReply(session, exercise, context) {
    if (!exercise.cpu || !kenzanAvailable()) return undefined;
    try {
      kenzan ??= kenzanFactory();
      const move = await kenzan.chooseMove({ ...context, opponent: exercise.cpu, seed: 0 });
      fallback.delete(session);
      return { move };
    } catch (error) {
      context.signal.throwIfAborted();
      kenzan?.dispose();
      kenzan = undefined;
      return undefined;
    }
  }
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
    const original = game ? await kenzanReply(session, exercise, context) : undefined;
    const standIn = game && !original;
    const response = original ? original.move : game ? await engine.chooseMove({ ...context, level })
      : (await Promise.all([engine.analyzePosition({ ...context, timeMs: 240, count: 1 }), pause(signal, delay)]))[0].lines[0]?.move;
    signal.throwIfAborted();
    // Only label the stand-in once it has actually supplied this game's move.
    if (standIn && exercise.cpu) fallback.add(session);
    if (game && response === null) return null;
    if (!game && response === undefined) return;
    if (!legal.includes(response)) throw new Error('No legal Dojo reply');
    return response;
  }
  return { reply, usedFallback: session => fallback.has(session), dispose() { engine?.dispose(); engine = undefined; kenzan?.dispose(); kenzan = undefined; } };
}
