import { createShogiWorkerEngine } from './worker-engine.mjs';
import { PETITE_NAME } from './engine-names.mjs';

const SEARCH_MS = 3000;

export function createPetiteEngine() {
  const worker = createShogiWorkerEngine({
    url: 'assets/shogi-petite-996/worker.js', name: PETITE_NAME,
  });

  function chooseMove({ start, moves, depth, signal, onProgress, timeMs = SEARCH_MS, multiPv }) {
    return worker.chooseMove({ start, moves, depth, time: timeMs, multiPv }, signal, onProgress);
  }

  return { chooseMove, analyzePosition: chooseMove, dispose: worker.dispose };
}
