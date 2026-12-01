// Search the pinned single-thread port off the UI thread. It returns USI
// output synchronously, so aborting a request means terminating this worker.
let engine;
let activeMultiPv = 1;

function send(command, onLine) {
  const lines = [];
  const collect = line => {
    lines.push(line);
    onLine?.(line);
  };
  engine.addMessageListener(collect);
  try { engine.postMessage(command); }
  finally { engine.removeMessageListener(collect); }
  return lines;
}

async function start() {
  importScripts(new URL('yaneuraou.k-p.js', self.location.href).href);
  const response = await fetch(new URL('yaneuraou.k-p.wasm', self.location.href));
  if (!response.ok) throw new Error('Could not load the Petite WebAssembly file.');
  engine = await self.YaneuraOu_K_P({ wasmBinary: await response.arrayBuffer() });
  for (const [name, value] of [
    ['USI_Hash', 16], ['FV_SCALE', 24], ['USI_Ponder', false], ['USI_OwnBook', false],
    ['BookFile', 'no_book'], ['NetworkDelay', 0], ['NetworkDelay2', 0],
    ['EnteringKingRule', 'NoEnteringKing'],
  ]) send(`setoption name ${name} value ${value}`);
  if (!send('isready').includes('readyok')) throw new Error('The Petite engine did not initialize.');
  send('usinewgame');
  postMessage({ type: 'ready' });
}

self.addEventListener('message', async ({ data: { start: initialSfen, moves, depth = 0, time, reportProgress, multiPv = 1 } }) => {
  try {
    if (!engine) await start();
    if (activeMultiPv !== multiPv) {
      send(`setoption name MultiPV value ${multiPv}`);
      activeMultiPv = multiPv;
    }
    send(`setoption name DepthLimit value ${depth}`);
    send(`position sfen ${initialSfen}${moves.length ? ` moves ${moves.join(' ')}` : ''}`);
    const onLine = reportProgress ? line => {
      if (line.startsWith('info ')) postMessage({ type: 'info', line });
    } : undefined;
    if (reportProgress) postMessage({ type: 'search' });
    const reply = send(`go movetime ${time}`, onLine).find(line => line.startsWith('bestmove '));
    if (!reply) throw new Error('The Petite engine did not return a move.');
    const move = reply.split(/\s+/)[1];
    postMessage({ type: 'move', move: move === 'resign' ? null : move });
  } catch (error) {
    postMessage({ type: 'error', message: error.message });
  }
});

