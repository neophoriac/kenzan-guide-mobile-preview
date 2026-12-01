import { nativeRankedWorker } from "./worker.mjs";

let packagedPayload;
const movePattern = /^(?:[1-9][a-i][1-9][a-i]\+?|[PLNSGBR]\*[1-9][a-i])$/;

function loadPayload(url) {
  if (packagedPayload) return packagedPayload;
  const script = document.createElement("script");
  script.src = url;
  packagedPayload = new Promise((resolve, reject) => {
    script.onload = () => {
      const bytes = script.shogiNativePayload;
      if (Array.isArray(bytes) && bytes.length === 2 && bytes.every(part => typeof part === "string")) {
        resolve(bytes);
      } else {
        reject(new Error("The ranked CPU assets were incomplete"));
      }
    };
    script.onerror = () => reject(new Error("The ranked CPU assets did not load"));
    document.head.append(script);
  }).catch(error => {
    packagedPayload = null;
    throw error;
  }).finally(() => script.remove());
  return packagedPayload;
}

/** Keep the original evaluator in an isolated worker for one practice game. */
export function createNativeRankedEngine({
  payloadUrl = new URL("assets/shogi-native-payload.js", document.baseURI),
} = {}) {
  let worker;
  let workerUrl;
  let pending;
  let nextId = 0;
  let disposed = false;
  let activeGame;
  const drawStates = new Map();

  function finish(value, error) {
    if (!pending) return;
    const { resolve, reject, signal, abort } = pending;
    pending = null;
    signal?.removeEventListener("abort", abort);
    if (error) reject(error);
    else resolve(value);
  }

  function stopWorker() {
    worker?.terminate();
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    worker = null;
    workerUrl = null;
  }

  function startWorker() {
    const source = `(${nativeRankedWorker.toString()})();`;
    const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
    try {
      const owned = new Worker(url, { name: "Original Kenzan Shogi opponent" });
      workerUrl = url;
      owned.onmessage = ({ data }) => {
        if (!pending || worker !== owned || data.id !== pending.id) return;
        if (data.type === "progress") {
          const { slices, rootPercent, depth, totalDepth, searchPhase, currentMove, bestLine } = data;
          const update = { slices };
          if (Number.isInteger(rootPercent) && rootPercent >= 0 && rootPercent <= 100) {
            update.rootPercent = rootPercent;
          }
          if (Number.isInteger(depth) && depth >= 0 && Number.isInteger(totalDepth) && totalDepth >= depth && totalDepth > 0) {
            Object.assign(update, { depth, totalDepth });
          }
          if (searchPhase === "preliminary" || searchPhase === "evaluating") update.searchPhase = searchPhase;
          if (typeof currentMove === "string" && movePattern.test(currentMove)) update.currentMove = currentMove;
          if (Array.isArray(bestLine) && bestLine.length && bestLine.length <= 3 &&
              bestLine.every(move => typeof move === "string" && movePattern.test(move))) update.bestLine = bestLine;
          pending.onProgress?.(update);
        } else if (data.type === "result") {
          if (data.move && Number.isInteger(data.seed)) {
            drawStates.set([...pending.history, data.move].join(" "), data.seed);
          }
          finish(data.move);
        } else if (data.type === "preview") {
          finish(data.reason);
        } else if (data.type === "error") {
          stopWorker();
          finish(null, new Error(data.message));
        }
      };
      owned.onerror = event => {
        if (worker !== owned) return;
        stopWorker();
        finish(null, new Error(event.message || "The original ranked CPU stopped"));
      };
      owned.onmessageerror = () => {
        if (worker !== owned) return;
        stopWorker();
        finish(null, new Error("Could not read the original ranked CPU result"));
      };
      return owned;
    } catch (error) {
      URL.revokeObjectURL(url);
      throw error;
    }
  }

  function abortError(signal) {
    return signal?.reason ?? new DOMException("Ranked calculation cancelled", "AbortError");
  }

  async function calculate(operation, {
    opponentId, profile, sfen, history, starts, seed = 0, signal, onProgress, searchSide = "w", initialPosition,
    move, retailRepetition = false,
  }) {
    if (disposed) throw new Error("The original ranked CPU is closed");
    if (signal?.aborted) throw abortError(signal);
    if (pending) throw new Error("The ranked CPU is already calculating a move");
    const turns = [...history];
    const payload = worker ? undefined : await loadPayload(payloadUrl);
    if (disposed || signal?.aborted) throw abortError(signal);
    if (pending) throw new Error("The ranked CPU is already calculating a move");
    const nativeSeed = seed >>> 0;
    const { id: profileId, depth, variant, resignation, randomThreshold } = profile;
    const game = [opponentId, profileId, depth, variant, resignation, randomThreshold, starts, nativeSeed,
      initialPosition?.bytes, initialPosition?.noCapturedHand].join("/");
    if (game !== activeGame) {
      activeGame = game;
      drawStates.clear();
    }
    // Keep finished random draws even if a later cancellation destroys the
    // worker. Rebased searches can resume from the last accepted reply.
    let restoreSeed;
    for (let count = turns.length; count > 0; count--) {
      restoreSeed = drawStates.get(turns.slice(0, count).join(" "));
      if (restoreSeed !== undefined) break;
    }
    const id = ++nextId;
    worker ??= startWorker();
    return new Promise((resolve, reject) => {
      const abort = () => {
        stopWorker();
        finish(null, abortError(signal));
      };
      pending = { id, resolve, reject, signal, abort, onProgress, history: turns };
      signal?.addEventListener("abort", abort, { once: true });
      try {
        worker.postMessage({
          id, payload, operation,
          request: { opponentId, profile, sfen, history: turns, starts, seed: nativeSeed, restoreSeed,
            ...(searchSide !== "w" && { searchSide }), ...(initialPosition && { initialPosition }),
            ...(operation === "preview" && { move }), ...(retailRepetition && { retailRepetition }) },
        });
      } catch (error) {
        stopWorker();
        finish(null, error);
      }
    });
  }

  function dispose() {
    disposed = true;
    stopWorker();
    drawStates.clear();
    finish(null, abortError());
  }

  return {
    chooseMove: request => calculate("search", request),
    previewMove: request => calculate("preview", request),
    dispose,
  };
}

if (typeof document === "object" && document.currentScript) {
  document.currentScript.createNativeShogiEngine = createNativeRankedEngine;
}
