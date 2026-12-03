const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { root } = require('../paths.cjs');
const { writeExecutableAsset } = require('../guide/script-assets.cjs');
const { shogiBoardAsset } = require('./render.cjs');
const { pointBoardAtLibrary, shogiLibraryAsset } = require('./library-pairing.cjs');
const art = require('../../data/shogi/board-art.json');
const artworkSets = require('../../data/shogi/artwork-sets.json');

const shogiStyleFiles = ['src/shogi-game/game.css', 'src/shogi-game/board-layout.css', 'src/shogi-game/artwork.css',
  'src/shogi-game/about.css', 'src/shogi-game/dojo/dojo.css', 'src/shogi-game/dojo/library-home.css',
  'src/shogi-game/dojo/library-lesson.css', 'src/shogi-game/game-page.css',
  'src/shogi-game/dojo/sensei-home.css', 'src/shogi-game/dojo/board-moment.css',
  'src/shogi-game/progress-line.css', 'src/shogi-game/phone-card.css', 'src/shogi-game/task-card-extras.css'];
const kenzanPieces = Object.fromEntries(Object.entries(art.pieces).map(([name, { file }]) => [name, file]));
const assetDirectory = id => `assets/shogi/artwork/${id}`;
const faceSet = (directory, variant) => Object.fromEntries(Object.keys(kenzanPieces)
  .map(name => [name, `${directory}/${variant}/${name}.webp`]));
const sides = [['b', 'black'], ['w', 'white']];
const sideArt = {
  labeled: Object.fromEntries(sides.map(([side, set]) =>
    [side, Object.fromEntries(Object.entries(art.sideSets[set].pieces).map(([name, { file }]) => [name, file]))])),
  plain: Object.fromEntries(sides.map(([side, set]) => [side, faceSet(assetDirectory('kenzan'), `plain-sides/${set}`)])),
};
const artwork = Object.fromEntries(artworkSets.map(({ id, paintedGrid }) => {
  const directory = assetDirectory(id);
  const board = id === 'kenzan' ? art.board.file : `${directory}/board.webp`;
  const frame = id === 'kenzan' ? art.frame.file : `${directory}/board-frame.webp`;
  const hand = paintedGrid ? `${directory}/hand.webp` : undefined;
  const labeled = id === 'kenzan' ? kenzanPieces : faceSet(directory, 'labeled');
  return [id, { board, frame, hand, labeled, plain: faceSet(directory, 'plain') }];
}));
const shogiArtwork = [...Object.values(sideArt).flatMap(variant => Object.values(variant).flatMap(Object.values)),
  ...Object.values(artwork).flatMap(({ board, frame, hand, plain, labeled }) =>
    [board, frame, ...(hand ? [hand] : []), ...Object.values(labeled), ...Object.values(plain)])];
const shogiYakuza2Mesh = 'assets/shogi-yakuza2-3d-data.js';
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
const lesserpyonDirectory = 'assets/shogi-engines/lesserpyon-v3';
const lesserpyonWorker = `${lesserpyonDirectory}/worker.js`;
const lesserpyonVendorAssets = ['lesserpyon-v3.wasm', 'LICENSE.ja.txt', 'PROVENANCE.md']
  .map(file => `${lesserpyonDirectory}/${file}`);
const shogiLesserpyonAssets = [lesserpyonWorker, ...lesserpyonVendorAssets];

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
  if (!shogiArtwork.every(file => fs.statSync(path.join(root, file)).isFile())) throw new Error('Missing Shogi artwork');
  if (!fs.statSync(path.join(root, shogiYakuza2Mesh), { throwIfNoEntry: false })?.isFile()) throw new Error('Missing Yakuza 2 Shogi meshes');
  if (!fs.existsSync(path.join(root, shogiNativePayload))) throw new Error('Build the original Kenzan CPU payload before the guide');
  writeWorker(petiteDirectory, 'yaneuraou.k-p', 'petite-worker.js');
  writeFairyWorker();
  for (const asset of lesserpyonVendorAssets) {
    if (!fs.statSync(path.join(root, asset), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`The Lesserpyon worker requires ${asset}`);
    }
  }
  writeExecutableAsset(lesserpyonWorker, fs.readFileSync(path.join(__dirname, 'lesserpyon-worker.js'), 'utf8'));
  writeExecutableAsset(shogiNativeClient, bundle('src/shogi-game/native/client.mjs'));
  const boardDefine = {
    SHOGI_PRACTICE_WORKER: JSON.stringify(worker), SHOGI_ARTWORK_ASSETS: JSON.stringify(artwork),
    SHOGI_PIECE_SIDE_ART: JSON.stringify(sideArt),
    SHOGI_GUIDE_VERSION: JSON.stringify(fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim()),
  };
  const boardBundle = build => bundle('src/shogi-game/game.mjs', {
    charset: 'utf8', minifySyntax: true, minifyWhitespace: true, define: { ...boardDefine, SHOGI_LIBRARY_BUILD: build },
  });
  const libraryBundle = build => bundle('src/shogi-game/dojo/library-entry.mjs', {
    minify: true, charset: 'utf8', define: { SHOGI_LIBRARY_BUILD: build },
  });
  // The board hands the Library its components, data and services, so a pair only works together.
  // Both carry one ID derived from their unstamped code; the board refuses a Library with another ID.
  const libraryBuild = JSON.stringify(crypto.createHash('sha256')
    .update(boardBundle('undefined')).update('|').update(libraryBundle('undefined')).digest('hex').slice(0, 16));
  const board = boardBundle(libraryBuild);
  const library = libraryBundle(libraryBuild);
  const pair = [[shogiBoardAsset, board, 2129772], [shogiLibraryAsset, library, 850000]];
  // Check the whole pair first, so a failed build never leaves a new board beside an old Library.
  for (const [asset, source, cap] of pair) {
    const size = Buffer.byteLength(source) + 1;
    if (size > cap) throw new Error(`${asset} is ${size} bytes (cap ${cap})`);
  }
  for (const [asset, source] of pair) writeExecutableAsset(asset, source);
  return shogiBoardAsset;
}

module.exports = { pointBoardAtLibrary, shogiStyleFiles, shogiArtwork, shogiYakuza2Mesh, shogiLibraryAsset, shogiNativeClient, shogiNativePayload, shogiLishogiAssets,
  shogiPetiteAssets, shogiFairyAssets, shogiFairyPayload, shogiLesserpyonAssets, writeShogiBoard };
