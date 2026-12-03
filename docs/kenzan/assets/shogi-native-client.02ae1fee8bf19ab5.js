(() => {
  // src/shogi-game/native/worker.mjs
  function nativeRankedWorker() {
    let engine;
    let activeId;
    let gameKey;
    let played = [];
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    const movePattern2 = /^(?:[1-9][a-i][1-9][a-i]\+?|[PLNSGBR]\*[1-9][a-i])$/;
    function searchMove(record) {
      const square = (byte) => `${byte >> 4}${String.fromCharCode(96 + (byte & 15))}`;
      const from = record >>> 24;
      const type = record >>> 8 & 15;
      const to = square(record >>> 16 & 255);
      const origin = from ? square(from) : `${" PLNSGBR"[type]}*`;
      const move = origin + to + (record & 255 ? "+" : "");
      return movePattern2.test(move) ? move : void 0;
    }
    function reportProgress(slices, value, depthOrLimit, totalDepth, phase, candidate, best) {
      if (totalDepth === void 0) {
        const legacy = depthOrLimit === void 0 ? { rootPercent: value } : { depth: value, totalDepth: depthOrLimit };
        self.postMessage({ id: activeId, type: "progress", slices, ...legacy });
        return;
      }
      const searchPhase = phase === 2 ? "preliminary" : phase === 4 ? "evaluating" : void 0;
      const currentMove = searchPhase && searchMove(candidate);
      const bestMove = searchPhase && searchMove(best);
      self.postMessage({
        id: activeId,
        type: "progress",
        slices,
        rootPercent: value,
        depth: depthOrLimit,
        totalDepth,
        searchPhase,
        currentMove,
        bestLine: bestMove ? [bestMove] : void 0
      });
    }
    function result() {
      const address = engine.shogi_result();
      const limit = Math.min(address + 2048, engine.memory.buffer.byteLength);
      const bytes = new Uint8Array(engine.memory.buffer, address, limit - address);
      const terminator = bytes.indexOf(0);
      if (terminator < 0) throw new Error("Unterminated ranked CPU result");
      return decoder.decode(bytes.subarray(0, terminator));
    }
    function requireSuccess(status) {
      if (status < 0) throw new Error(result() || "Original ranked CPU failed");
      return status;
    }
    async function inflate(base64) {
      if (typeof DecompressionStream !== "function") {
        throw new Error("This browser cannot open the packed ranked CPU");
      }
      const binary = atob(base64);
      const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Response(stream).arrayBuffer();
    }
    async function initialize(payload) {
      const [wasm, program] = await Promise.all(payload.map(inflate));
      const module = await WebAssembly.compile(wasm);
      const imports = {
        guide: {
          progress: reportProgress,
          fatal(address2, length) {
            const message = new Uint8Array(engine.memory.buffer, address2, length);
            throw new Error(decoder.decode(message));
          }
        },
        // WASI's runtime may initialize the standard descriptors. The engine
        // receives its data from the payload and has no filesystem.
        wasi_snapshot_preview1: {
          environ_get() {
            return 0;
          },
          environ_sizes_get(count, size) {
            const view = new DataView(engine.memory.buffer);
            view.setUint32(count, 0, true);
            view.setUint32(size, 0, true);
            return 0;
          },
          fd_close() {
            return 0;
          },
          fd_prestat_get() {
            return 8;
          },
          fd_prestat_dir_name() {
            return 8;
          },
          fd_seek() {
            return 70;
          },
          fd_write(_descriptor, vectors, count, written) {
            const view = new DataView(engine.memory.buffer);
            let length = 0;
            for (let i = 0; i < count; i++) length += view.getUint32(vectors + i * 8 + 4, true);
            view.setUint32(written, length, true);
            return 0;
          },
          proc_exit(code) {
            throw new Error(`Ranked CPU exited with status ${code}`);
          }
        }
      };
      const instance = await WebAssembly.instantiate(module, imports);
      engine = instance.exports;
      engine._initialize();
      const address = engine.shogi_program_buffer(program.byteLength);
      if (!address) throw new Error("The ranked CPU rejected the program image");
      new Uint8Array(engine.memory.buffer, address, program.byteLength).set(new Uint8Array(program));
      requireSuccess(engine.shogi_load());
    }
    function writeMove(usi) {
      const move = encoder.encode(usi);
      const address = engine.shogi_move_buffer();
      new Uint8Array(engine.memory.buffer, address, move.byteLength).set(move);
      return move.byteLength;
    }
    function apply(usi) {
      requireSuccess(engine.shogi_apply(writeMove(usi)));
      played.push(usi);
    }
    function sync({ opponentId, profile, sfen, history, starts, seed, restoreSeed, initialPosition, searchSide = "w" }) {
      if (!Array.isArray(history) || !history.every((move) => typeof move === "string" && movePattern2.test(move))) {
        throw new Error("Invalid ranked move history");
      }
      if (starts !== "b" && starts !== "w") throw new Error("Invalid first side for ranked practice");
      if (searchSide !== "b" && searchSide !== "w") throw new Error("Invalid Kenzan CPU search side");
      const { id, depth, variant, resignation, randomThreshold } = profile;
      const values = [id, depth, resignation, variant, randomThreshold];
      if (!values.every(Number.isInteger)) throw new Error("Invalid ranked opponent settings");
      const key = [opponentId, ...values, starts, seed, initialPosition?.bytes, initialPosition?.noCapturedHand].join("/");
      const newGame = key !== gameKey;
      const isExtension = played.length <= history.length && played.every((move, index) => move === history[index]);
      if (newGame || !isExtension) {
        const parameters = [...values, starts === "w" ? 1 : 0, seed];
        if (initialPosition) {
          const { bytes, noCapturedHand } = initialPosition;
          if (!(bytes instanceof Uint8Array) || bytes.length !== 121 || typeof noCapturedHand !== "boolean") {
            throw new Error("Invalid Kenzan CPU starting board");
          }
          const address = engine.shogi_position_buffer();
          new Uint8Array(engine.memory.buffer, address, bytes.length).set(bytes);
          requireSuccess(engine.shogi_reset_position(...parameters, Number(noCapturedHand)));
        } else {
          requireSuccess(engine.shogi_reset(...parameters));
        }
        gameKey = key;
        played = [];
        if (Number.isInteger(restoreSeed)) engine.shogi_set_seed(restoreSeed);
      }
      for (const move of history.slice(played.length)) apply(move);
      requireSuccess(engine.shogi_position());
      if (sfen !== result()) throw new Error("The ranked CPU board differs from the practice board");
    }
    function previewMove(move) {
      if (typeof move !== "string" || !movePattern2.test(move)) throw new Error("Invalid ranked move notation");
      if (typeof engine.shogi_preview_move !== "function") throw new Error("The ranked CPU assets lack retail move checks");
      const status = requireSuccess(engine.shogi_preview_move(writeMove(move)));
      const reason = [null, "repetition", "perpetual-check"][status];
      if (reason === void 0) throw new Error("Unrecognized ranked move check");
      return reason;
    }
    function search(request) {
      if (request.searchSide === "b") return engine.shogi_suggest();
      if (request.retailRepetition !== true) return engine.shogi_search();
      if (typeof engine.shogi_search_retail !== "function") throw new Error("The ranked CPU assets lack retail move checks");
      return engine.shogi_search_retail();
    }
    self.onmessage = async ({ data }) => {
      const { id, request, payload, operation } = data;
      activeId = id;
      try {
        if (!engine) await initialize(payload);
        sync(request);
        if (operation === "preview") {
          self.postMessage({ id, type: "preview", reason: previewMove(request.move) });
          return;
        }
        const status = requireSuccess(search(request));
        if (status === 1) {
          self.postMessage({ id, type: "result", move: null });
          return;
        }
        const move = result();
        played.push(move);
        self.postMessage({ id, type: "result", move, seed: engine.shogi_seed() >>> 0 });
      } catch (error) {
        self.postMessage({ id, type: "error", message: error?.message || String(error) });
      }
    };
  }

  // src/shogi-game/native/client.mjs
  var packagedPayload;
  var movePattern = /^(?:[1-9][a-i][1-9][a-i]\+?|[PLNSGBR]\*[1-9][a-i])$/;
  function loadPayload(url) {
    if (packagedPayload) return packagedPayload;
    const script = document.createElement("script");
    script.src = url;
    packagedPayload = new Promise((resolve, reject) => {
      script.onload = () => {
        const bytes = script.shogiNativePayload;
        if (Array.isArray(bytes) && bytes.length === 2 && bytes.every((part) => typeof part === "string")) {
          resolve(bytes);
        } else {
          reject(new Error("The ranked CPU assets were incomplete"));
        }
      };
      script.onerror = () => reject(new Error("The ranked CPU assets did not load"));
      document.head.append(script);
    }).catch((error) => {
      packagedPayload = null;
      throw error;
    }).finally(() => script.remove());
    return packagedPayload;
  }
  function createNativeRankedEngine({
    payloadUrl = new URL("assets/shogi-native-payload.39d71f1331daef11.js", document.baseURI)
  } = {}) {
    let worker;
    let workerUrl;
    let pending;
    let nextId = 0;
    let disposed = false;
    let activeGame;
    const drawStates = /* @__PURE__ */ new Map();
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
            if (Array.isArray(bestLine) && bestLine.length && bestLine.length <= 3 && bestLine.every((move) => typeof move === "string" && movePattern.test(move))) update.bestLine = bestLine;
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
        owned.onerror = (event) => {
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
      opponentId,
      profile,
      sfen,
      history,
      starts,
      seed = 0,
      signal,
      onProgress,
      searchSide = "w",
      initialPosition,
      move,
      retailRepetition = false
    }) {
      if (disposed) throw new Error("The original ranked CPU is closed");
      if (signal?.aborted) throw abortError(signal);
      if (pending) throw new Error("The ranked CPU is already calculating a move");
      const turns = [...history];
      const payload = worker ? void 0 : await loadPayload(payloadUrl);
      if (disposed || signal?.aborted) throw abortError(signal);
      if (pending) throw new Error("The ranked CPU is already calculating a move");
      const nativeSeed = seed >>> 0;
      const { id: profileId, depth, variant, resignation, randomThreshold } = profile;
      const game = [
        opponentId,
        profileId,
        depth,
        variant,
        resignation,
        randomThreshold,
        starts,
        nativeSeed,
        initialPosition?.bytes,
        initialPosition?.noCapturedHand
      ].join("/");
      if (game !== activeGame) {
        activeGame = game;
        drawStates.clear();
      }
      let restoreSeed;
      for (let count = turns.length; count > 0; count--) {
        restoreSeed = drawStates.get(turns.slice(0, count).join(" "));
        if (restoreSeed !== void 0) break;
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
            id,
            payload,
            operation,
            request: {
              opponentId,
              profile,
              sfen,
              history: turns,
              starts,
              seed: nativeSeed,
              restoreSeed,
              ...searchSide !== "w" && { searchSide },
              ...initialPosition && { initialPosition },
              ...operation === "preview" && { move },
              ...retailRepetition && { retailRepetition }
            }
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
      chooseMove: (request) => calculate("search", request),
      previewMove: (request) => calculate("preview", request),
      dispose
    };
  }
  if (typeof document === "object" && document.currentScript) {
    document.currentScript.createNativeShogiEngine = createNativeRankedEngine;
  }
})();

