// The engine searches synchronously. The guide cancels it by terminating this worker.
const input = new TextEncoder();
const output = new TextDecoder('utf-8', { fatal: true });
const INPUT_CAPACITY = 64 * 1024;
let engine;

async function loadEngine() {
  const response = await fetch(new URL('lesserpyon-v3.wasm', self.location.href));
  if (!response.ok) throw new Error('Could not load Lesserpyon v3.');
  const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
  instance.exports._initialize();
  return instance.exports;
}

function readResult() {
  const bytes = new Uint8Array(engine.memory.buffer, engine.lesserpyon_result(), 512);
  const end = bytes.indexOf(0);
  if (end < 0) throw new Error('Lesserpyon returned an incomplete result.');
  return output.decode(bytes.subarray(0, end));
}

self.addEventListener('message', async ({ data: { start, moves, depth } }) => {
  try {
    if (!engine) {
      engine = await loadEngine();
      postMessage({ type: 'ready' });
    }
    const history = moves.length ? ` moves ${moves.join(' ')}` : '';
    const position = input.encode(`position sfen ${start}${history}`);
    if (position.length > INPUT_CAPACITY) throw new Error('Lesserpyon move history is too long.');
    new Uint8Array(engine.memory.buffer, engine.lesserpyon_input_buffer(), position.length).set(position);
    if (engine.lesserpyon_set_position(position.length) !== 0) throw new Error(readResult());
    const status = engine.lesserpyon_search(depth);
    if (status < 0) throw new Error(readResult());
    postMessage({ type: 'move', move: status === 0 ? readResult() : null });
  } catch (error) {
    postMessage({ type: 'error', message: error.message });
  }
});

