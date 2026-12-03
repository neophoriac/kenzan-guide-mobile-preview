import artworkSets from '../../data/shogi/artwork-sets.json' with { type: 'json' };
import { updateBoardWebGpu } from './board-webgpu.mjs';

export const DEFAULT_ARTWORK = 'kenzan';
export const shogiArtworkSets = artworkSets;
const setsById = new Map(artworkSets.map(set => [set.id, set]));
const assets = typeof SHOGI_ARTWORK_ASSETS === 'object' ? SHOGI_ARTWORK_ASSETS : {};
const sideArt = typeof SHOGI_PIECE_SIDE_ART === 'object' ? SHOGI_PIECE_SIDE_ART : {};
const visibleSettings = new WeakMap();

export const shogiArtworkSet = id => setsById.get(id);
export const boardArtworkUrl = id => assets[id]?.board ?? 'assets/shogi/board.webp';
export const supportsSideFinish = settings => settings.pieceArtwork === DEFAULT_ARTWORK;
export const effectivePieceColors = settings => settings.pieceColors === 'sides' && !supportsSideFinish(settings) ? 'off' : settings.pieceColors;
export const isArtworkPreference = name => ['boardArtwork', 'pieceArtwork', 'pieceLabels', 'pieceColors'].includes(name);

export function pieceArtworkUrl(form, side, settings) {
  const id = settings?.pieceArtwork ?? DEFAULT_ARTWORK;
  const variant = (settings?.pieceLabels ?? true) ? 'labeled' : 'plain';
  const finish = settings && effectivePieceColors(settings) === 'sides' ? sideArt[variant]?.[side]?.[form] : undefined;
  return finish ?? assets[id]?.[variant]?.[form] ?? `assets/shogi/${form}.webp`;
}

export function boardPieceArtworkUrl(root, form, side) {
  return pieceArtworkUrl(form, side, visibleSettings.get(root));
}

export function applyShogiArtwork(root, settings) {
  visibleSettings.set(root, settings);
  const board = shogiArtworkSet(settings.boardArtwork);
  if (board.id === DEFAULT_ARTWORK) {
    root.style.removeProperty('--shogi-board-artwork');
    root.style.removeProperty('--shogi-board-frame');
  } else {
    const frame = assets[board.id]?.frame ?? 'assets/shogi/board-frame.webp';
    root.style.setProperty('--shogi-board-artwork', `url("${boardArtworkUrl(board.id)}")`);
    root.style.setProperty('--shogi-board-frame', `url("${frame}")`);
  }
  const hand = assets[board.id]?.hand;
  if (hand) root.style.setProperty('--shogi-hand-artwork', `url("${hand}")`);
  else root.style.removeProperty('--shogi-hand-artwork');
  root.toggleAttribute('data-shogi-custom-board', board.id !== DEFAULT_ARTWORK);
  root.toggleAttribute('data-shogi-native-grid', Boolean(board.paintedGrid));
  root.setAttribute('data-shogi-piece-colors', effectivePieceColors(settings));
  for (const image of root.querySelectorAll('img.shogi-piece[data-piece-art]')) {
    const url = pieceArtworkUrl(image.dataset.pieceArt, image.dataset.pieceArtSide, settings);
    if (image.getAttribute('src') !== url) image.src = url;
  }
  updateBoardWebGpu(root, settings);
}
