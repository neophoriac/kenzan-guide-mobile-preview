import { createShogiWorkerEngine, supportsShogiWorker } from './worker-engine.mjs';

const SEARCH_MS = 3000;
const WORKER_NAME = 'Fairy-Stockfish';
const PAYLOAD_URL = 'assets/shogi-fairy-payload.js';
let payloadLoad;

export function supportsFairy() {
  return supportsShogiWorker() || (location.protocol === 'file:'
    && typeof Worker === 'function' && typeof WebAssembly === 'object');
}

function loadPayload() {
  payloadLoad ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(PAYLOAD_URL, document.baseURI);
    const timer = setTimeout(() => finish(new Error('The local Fairy-Stockfish file did not load in time.')), 15000);
    function finish(error) {
      clearTimeout(timer);
      script.remove();
      if (error) reject(error);
      else resolve(script.shogiFairyPayload);
    }
    script.onload = () => finish(typeof script.shogiFairyPayload === 'string'
      ? undefined : new Error('The local Fairy-Stockfish file is incomplete.'));
    script.onerror = () => finish(new Error('Could not open the local Fairy-Stockfish file.'));
    document.head.append(script);
  }).catch(error => {
    payloadLoad = undefined;
    throw error;
  });
  return payloadLoad;
}

function spawnFileWorker(source) {
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const release = () => URL.revokeObjectURL(url);
  try { return { worker: new Worker(url, { name: WORKER_NAME }), release }; }
  catch (error) { release(); throw error; }
}

export function createFairyEngine() {
  const fromDisk = location.protocol === 'file:';
  let source;
  const worker = createShogiWorkerEngine({
    url: 'assets/shogi-fairy/worker.js', name: WORKER_NAME,
    spawn: fromDisk ? () => spawnFileWorker(source) : undefined,
  });

  async function chooseMove({ position, start, moves, depth, signal, onProgress, timeMs = SEARCH_MS, multiPv }) {
    signal?.throwIfAborted();
    if (fromDisk) source ??= await loadPayload();
    return worker.chooseMove({ start, moves, capturesToHand: position.capturesToHand, depth, time: timeMs, multiPv },
      signal, onProgress);
  }

  return { chooseMove, analyzePosition: chooseMove, dispose: worker.dispose };
}
