// Configure the classic, single-threaded USI build inside this worker.
const embedded = typeof FAIRY_WASM_BASE64 !== 'undefined';
let onLine;
let initialized;
let activeMultiPv = 1;

function configureModule(wasmBinary) {
  self.Module = {
    wasmBinary,
    onLine: line => onLine?.(line),
    onAbort: reason => postMessage({ type: 'error', message: String(reason) }),
  };
}

if (embedded) configureModule(Uint8Array.from(atob(FAIRY_WASM_BASE64), byte => byte.charCodeAt(0)));

async function start(capturesToHand) {
  if (!embedded) {
    const response = await fetch(new URL('fairy-stockfish.wasm', self.location.href));
    if (!response.ok) throw new Error('Could not load the Fairy-Stockfish WebAssembly file.');
    configureModule(await response.arrayBuffer());
    importScripts(new URL('fairy-stockfish.js', self.location.href).href);
    self.onmessage = receiveMove;
  }

  // This build can advertise shogi as its USI default while its active board is still chess.
  // Registering an explicit child variant makes setting the active rules unambiguous.
  const variant = capturesToHand ? 'kenzan-standard' : 'kenzan-four';
  const rules = `[${variant}:shogi]\ncapturesToHand = ${capturesToHand}\npieceDrops = ${capturesToHand}\n`;
  await new Promise((resolve, reject) => {
    let activeVariant = '';
    onLine = line => {
      const active = /^info string variant (\S+) files 9 ranks 9 pocket (\d+) /.exec(line);
      if (active) activeVariant = (active[2] !== '0') === capturesToHand ? active[1] : '';
      if (line !== 'readyok') return;
      onLine = undefined;
      if (activeVariant === variant) resolve();
      else reject(new Error('Fairy-Stockfish did not activate the selected Shogi rules.'));
    };
    self.Module.fsf('usi');
    self.Module.fsf({ variants: rules });
    self.Module.fsf([
      `setoption name UCI_Variant value ${variant}`,
      'setoption name Use NNUE value false', 'setoption name Hash value 16', 'isready',
    ].join('\n'));
  });
  postMessage({ type: 'ready' });
}

async function receiveMove({ data: { start: initialSfen, moves, capturesToHand, depth, time, reportProgress, multiPv = 1 } }) {
  try {
    await (initialized ??= start(capturesToHand));
    if (activeMultiPv !== multiPv) {
      self.Module.fsf(`setoption name MultiPV value ${multiPv}`);
      activeMultiPv = multiPv;
    }
    let reply;
    onLine = line => {
      if (line.startsWith('bestmove ')) reply = line.split(/\s+/)[1];
      else if (reportProgress && line.startsWith('info ')) postMessage({ type: 'info', line });
    };
    const history = moves.length ? ` moves ${moves.join(' ')}` : '';
    const depthLimit = depth ? ` depth ${depth}` : '';
    if (reportProgress) postMessage({ type: 'search' });
    self.Module.fsf(`position sfen ${initialSfen}${history}\ngo movetime ${time}${depthLimit}`);
    if (!reply) throw new Error('Fairy-Stockfish did not return a move.');
    const move = reply === '(none)' || reply === 'resign' ? null : reply;
    postMessage({ type: 'move', move });
  } catch (error) {
    postMessage({ type: 'error', message: error.message });
  } finally {
    onLine = undefined;
  }
}

self.onmessage = receiveMove;

