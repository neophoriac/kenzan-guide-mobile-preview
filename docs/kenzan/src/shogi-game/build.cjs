const fs = require('node:fs');
const path = require('node:path');
const { root } = require('../paths.cjs');
const { writeExecutableAsset } = require('../guide/script-assets.cjs');
const { shogiBoardAsset } = require('./render.cjs');
const art = require('../../data/shogi/board-art.json');

const shogiStyleFiles = ['src/shogi-game/game.css', 'src/shogi-game/board-layout.css',
  'src/shogi-game/about.css', 'src/shogi-game/dojo/dojo.css', 'src/shogi-game/dojo/library-home.css',
  'src/shogi-game/dojo/library-lesson.css', 'src/shogi-game/game-page.css',
  'src/shogi-game/dojo/sensei-home.css', 'src/shogi-game/dojo/board-moment.css',
  'src/shogi-game/progress-line.css', 'src/shogi-game/phone-card.css', 'src/shogi-game/task-card-extras.css'];
const shogiArtwork = [art.board.file, art.frame.file, ...Object.values(art.pieces).map(({ file }) => file)];
const shogiLibraryAsset = 'assets/shogi-library.js';
const shogiNativeClient = 'assets/shogi-native-client.js';
const shogiNativePayload = 'assets/shogi-native-payload.js';
const shogiLishogiAssets = ['yaneuraou.k-p.js', 'yaneuraou.k-p.wasm', 'COPYING.txt', 'PROVENANCE.md']
  .map(file => 'assets/shogi-lishogi/' + file);
const petiteDirectory = 'assets/shogi-petite-996';
const shogiPetiteAssets = ['worker.js', 'yaneuraou.k-p.js', 'yaneuraou.k-p.wasm', 'COPYING.txt', 'PROVENANCE.md']
  .map(file => `${petiteDirectory}/${file}`);
const fairyDirectory = 'assets/shogi-fairy';
const shogiFairyAssets = ['worker.js', 'fairy-stockfish.js', 'fairy-stockfish.wasm', 'LICENSE']
  .map(file => `${fairyDirectory}/${file}`);
const shogiFairyPayload = 'assets/shogi-fairy-payload.js';

function writeWorker(directory, stem, source) {
  for (const extension of ['js', 'wasm']) {
    const file = `${directory}/${stem}.${extension}`;
    if (!fs.existsSync(path.join(root, file))) throw new Error(`The Shogi worker requires ${file}`);
  }
  const worker = fs.readFileSync(path.join(__dirname, source), 'utf8');
  writeExecutableAsset(`${directory}/worker.js`, worker);
  return worker;
}

function writeFairyWorker() {
  const worker = writeWorker(fairyDirectory, 'fairy-stockfish', 'fairy-worker.js');
  const javascript = fs.readFileSync(path.join(root, fairyDirectory, 'fairy-stockfish.js'), 'utf8');
  const wasm = fs.readFileSync(path.join(root, fairyDirectory, 'fairy-stockfish.wasm')).toString('base64');
  // On file: URLs the worker cannot fetch its Wasm. The board loads this payload on demand.
  const source = `const FAIRY_WASM_BASE64 = ${JSON.stringify(wasm)};\n${worker}\n${javascript}\nself.onmessage = receiveMove;\n`;
  writeExecutableAsset(shogiFairyPayload, `document.currentScript.shogiFairyPayload = ${JSON.stringify(source)};\n`);
}

function writeShogiBoard() {
  const esbuild = require(require.resolve('esbuild', { paths: [path.join(root, 'atlas')] }));
  const common = { absWorkingDir: root, bundle: true, write: false, format: 'iife',
    platform: 'browser', target: ['chrome108', 'firefox115', 'safari16.4'], legalComments: 'inline' };
  const bundle = (entry, options) => esbuild.buildSync({
    ...common, entryPoints: [entry], ...options,
  }).outputFiles[0].text;
  const worker = bundle('src/shogi-game/practice-worker.mjs');
  const pieces = Object.fromEntries(Object.entries(art.pieces).map(([name, { file }]) => [name, file]));
  if (!shogiArtwork.every(file => fs.statSync(path.join(root, file)).isFile())) throw new Error('Missing Shogi artwork');
  if (!fs.existsSync(path.join(root, shogiNativePayload))) throw new Error('Build the original Kenzan CPU payload before the guide');
  writeWorker(petiteDirectory, 'yaneuraou.k-p', 'petite-worker.js');
  writeFairyWorker();
  writeExecutableAsset(shogiNativeClient, bundle('src/shogi-game/native/client.mjs'));
  const board = bundle('src/shogi-game/game.mjs', {
    charset: 'utf8', minifySyntax: true, minifyWhitespace: true,
    define: {
      SHOGI_PRACTICE_WORKER: JSON.stringify(worker), SHOGI_PIECE_ART: JSON.stringify(pieces),
      SHOGI_GUIDE_VERSION: JSON.stringify(fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim()),
    },
  });
  const library = esbuild.buildSync({ ...common, entryPoints: ['src/shogi-game/dojo/library-entry.mjs'],
    minify: true, charset: 'utf8' }).outputFiles[0].text;
  for (const [asset, source, cap] of [[shogiBoardAsset, board, 2129772], [shogiLibraryAsset, library, 600000]]) {
    const size = Buffer.byteLength(source) + 1;
    if (size > cap) throw new Error(`${asset} is ${size} bytes (cap ${cap})`);
    writeExecutableAsset(asset, source);
  }
  return shogiBoardAsset;
}

module.exports = { shogiStyleFiles, shogiArtwork, shogiLibraryAsset, shogiNativeClient, shogiNativePayload, shogiLishogiAssets,
  shogiPetiteAssets, shogiFairyAssets, shogiFairyPayload, writeShogiBoard };
