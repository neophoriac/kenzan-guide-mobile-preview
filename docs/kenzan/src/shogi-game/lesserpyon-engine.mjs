import { LESSERPYON_NAME } from './engine-names.mjs';
import { createShogiWorkerEngine } from './worker-engine.mjs';

const SEARCH_MS = 3000;
const MAX_DEPTH = 5;

export function createLesserpyonEngine() {
  const worker = createShogiWorkerEngine({
    url: 'assets/shogi-engines/lesserpyon-v3/worker.js', name: LESSERPYON_NAME,
  });

  function chooseMove({ start, moves, skill = 20, signal, onProgress }) {
    const depth = 1 + Math.round(skill * (MAX_DEPTH - 1) / 20);
    return worker.chooseMove({ start, moves, depth, time: SEARCH_MS }, signal, onProgress);
  }

  return { chooseMove, dispose: worker.dispose };
}
