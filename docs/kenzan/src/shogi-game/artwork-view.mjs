import { boardArtworkUrl, pieceArtworkUrl, shogiArtworkSet } from './artwork.mjs';

export function mountShogiArtworkPicker(root, signal) {
  const picker = root.querySelector('[data-shogi-artwork-picker]');
  const trigger = picker.querySelector('summary');
  const selection = picker.querySelector('[data-shogi-artwork-selection]');
  const boardSamples = [...picker.querySelectorAll('[data-shogi-artwork-board]')];
  const pieceSamples = [...picker.querySelectorAll('[data-shogi-artwork-piece]')];

  picker.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !picker.open) return;
    event.preventDefault();
    event.stopPropagation();
    picker.open = false;
    trigger.focus();
  }, { signal });
  root.addEventListener('toggle', () => { if (!root.open) picker.open = false; }, { signal });

  const showImage = (image, url) => { if (image.getAttribute('src') !== url) image.src = url; };
  return function render(settings) {
    const board = shogiArtworkSet(settings.boardArtwork);
    const pieces = shogiArtworkSet(settings.pieceArtwork);
    selection.textContent = `${board.name} board · ${pieces.name} pieces`;
    for (const image of boardSamples) {
      showImage(image, boardArtworkUrl(image.dataset.shogiArtworkBoard || board.id));
    }
    for (const image of pieceSamples) {
      const pieceArtwork = image.dataset.shogiArtworkSet || pieces.id;
      showImage(image, pieceArtworkUrl(image.dataset.shogiArtworkPiece, 'b', { ...settings, pieceArtwork }));
    }
  };
}
