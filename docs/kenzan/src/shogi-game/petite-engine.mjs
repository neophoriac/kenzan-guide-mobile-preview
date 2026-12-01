import { createShogiWorkerEngine } from './worker-engine.mjs';

const SEARCH_MS = 3000;

export function createPetiteEngine() {
  const worker = createShogiWorkerEngine({
    url: 'assets/shogi-petite/worker.js', name: 'Suisho Petite Shogi opponent',
  });

  function chooseMove({ start, moves, depth, signal, onProgress, timeMs = SEARCH_MS, multiPv }) {
    return worker.chooseMove({ start, moves, depth, time: timeMs, multiPv }, signal, onProgress);
  }

  return { chooseMove, analyzePosition: chooseMove, dispose: worker.dispose };
}
