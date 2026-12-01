import { mountSquareReferences, setSquareText } from '../square-reference.mjs';
import { librarySquareToken } from './copy/library/ui.mjs';

export function setDojoSquareText(element, text = '', passive = false) {
  setSquareText(element, typeof text === 'string' ? text : '', passive, librarySquareToken);
}

export function mountDojoSquareReferences(root, signal) {
  let grid;
  const references = mountSquareReferences(root, null, signal, {
    resolveGrid: () => grid,
    squareAttribute: 'data-dojo-square',
    clearOnPositionChange: true,
  });
  return {
    update: references.update,
    setGrid(next) {
      if (grid === next) return;
      references.clear();
      grid = next;
    },
  };
}
