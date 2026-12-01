(() => {
  // src/shogi-game/native/worker.mjs
  function nativeRankedWorker() {
    let engine;
    let activeId;
    let gameKey;
    let played = [];
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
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
          progress(slices) {
            self.postMessage({ id: activeId, type: "progress", slices });
          },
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
    function apply(usi) {
      const move = encoder.encode(usi);
      const address = engine.shogi_move_buffer();
      new Uint8Array(engine.memory.buffer, address, move.byteLength).set(move);
      requireSuccess(engine.shogi_apply(move.byteLength));
      played.push(usi);
    }
    function sync({ opponentId, profile, sfen, history, starts, seed, restoreSeed }) {
      if (!Array.isArray(history) || !history.every((move) => /^(?:[1-9][a-i][1-9][a-i]\+?|[PLNSGBR]\*[1-9][a-i])$/.test(move))) {
        throw new Error("Invalid ranked move history");
      }
      if (starts !== "b" && starts !== "w") throw new Error("Invalid first side for ranked practice");
      const { id, depth, variant, resignation, randomThreshold } = profile;
      const values = [id, depth, resignation, variant, randomThreshold];
      if (!values.every(Number.isInteger)) throw new Error("Invalid ranked opponent settings");
      const key = [opponentId, ...values, starts, seed].join("/");
      const newGame = key !== gameKey;
      const isExtension = played.length <= history.length && played.every((move, index) => move === history[index]);
      if (newGame || !isExtension) {
        requireSuccess(engine.shogi_reset(...values, starts === "w" ? 1 : 0, seed));
        gameKey = key;
        played = [];
        if (Number.isInteger(restoreSeed)) engine.shogi_set_seed(restoreSeed);
      }
      for (const move of history.slice(played.length)) apply(move);
      requireSuccess(engine.shogi_position());
      if (sfen !== result()) throw new Error("The ranked CPU board differs from the practice board");
    }
    self.onmessage = async ({ data }) => {
      const { id, request, payload } = data;
      activeId = id;
      try {
        if (!engine) await initialize(payload);
        sync(request);
        const status = requireSuccess(engine.shogi_search());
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
    payloadUrl = new URL("assets/shogi-native-payload.f9a44792aceac5f9.js", document.baseURI)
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
            pending.onProgress?.({ slices: data.slices });
          } else if (data.type === "result") {
            if (data.move && Number.isInteger(data.seed)) {
              drawStates.set([...pending.history, data.move].join(" "), data.seed);
            }
            finish(data.move);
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
    async function chooseMove({
      opponentId,
      profile,
      sfen,
      history,
      starts,
      seed = 0,
      signal,
      onProgress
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
      const game = [opponentId, profileId, depth, variant, resignation, randomThreshold, starts, nativeSeed].join("/");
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
            request: { opponentId, profile, sfen, history: turns, starts, seed: nativeSeed, restoreSeed }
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
    return { chooseMove, dispose };
  }
  if (typeof document === "object" && document.currentScript) {
    document.currentScript.createNativeShogiEngine = createNativeRankedEngine;
  }
})();

