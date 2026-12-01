import { createBoardView } from '../board-view.mjs';
import { pieceAt, squareAt } from '../rules.mjs';
import { createDojoOverlay } from './overlay.mjs';
import { markCopy, squareMarkCopy, ui } from './copy/index.mjs';
import { focusLessonControl } from './focus.mjs';
import { arrowKind, arrowSquares, isAttackMark, isGhost, legendKind, markOrder, markPiece } from './marks.mjs';

const dataAttribute = name => `data-dojo-${name}`;

export function describeDojoMarks(position, initialMarks, attackMarks, start, playerSide) {
  const attacks = [...new Map([...initialMarks.filter(isAttackMark), ...attackMarks]
    .map(mark => [`${mark.note}:${mark.square}`, mark])).values()];
  const marks = initialMarks.filter(mark => {
    if (isAttackMark(mark)) return false;
    if (isGhost(mark)) return !pieceAt(position, mark.square) && Boolean(markPiece(mark, position, mark.square));
    if (mark.kind === 'hand-focus') return Boolean(position.hands[mark.side ?? playerSide][mark.type]);
    return true;
  }).sort((first, second) => markOrder(first) - markOrder(second));
  const markLabels = new Map();
  const ghosts = new Map();
  const handDescriptions = { b: {}, w: {} };
  for (const mark of marks) {
    const side = mark.side ?? playerSide;
    const square = arrowKind(mark) ? arrowSquares(mark).to : mark.square;
    if (isGhost(mark)) ghosts.set(square, markPiece(mark, position, square, side));
    if (mark.kind === 'hand-focus') handDescriptions[side][mark.type] = markCopy(mark, position, start);
    const cells = mark.kind === 'region' ? mark.squares : square ? [square] : [];
    for (const cell of cells) {
      const label = squareMarkCopy(mark, position, start);
      if (!label) continue;
      const labels = markLabels.get(cell) ?? new Set();
      labels.add(label);
      markLabels.set(cell, labels);
    }
  }

  const legend = [...new Set([...marks, ...attacks].map(legendKind))].filter(kind => Object.hasOwn(ui.board.legend, kind));
  const attackSummary = attacks.length ? ui.board.attackSummary({
    they: attacks.filter(mark => mark.note === 'theyAttack').length,
    you: attacks.filter(mark => mark.note === 'youAttack').length,
  }) : null;
  const describeSquare = (square, contents) => {
    const labels = markLabels.get(square);
    if (labels) return ui.board.squareMark({ square, contents, marks: [...labels].join('; ') });
  };
  const gridLabel = playerSide === 'w' ? ui.board.gridLabelWhite : ui.board.gridLabel;
  return { marks, attacks, legend, attackSummary, describeSquare, ghosts, handDescriptions, gridLabel };
}

const boardSquares = Array.from({ length: 81 }, (_, index) => squareAt(index));
const cellKinds = new Set(['ring', 'target', 'cross', 'dot', 'dim', 'region', 'hint', 'attack-you', 'attack-them']);
const attackKinds = new Set(['attack', 'attacked', 'opponent-attack']);
const threatNotes = new Set(['replyCheck', 'replyThreat']);

function cellMarkKind(mark) {
  if (mark.note === 'youAttack') return 'attack-you';
  if (mark.note === 'theyAttack') return 'attack-them';
  if (attackKinds.has(mark.kind) || threatNotes.has(mark.note)) return 'threat';
  if (mark.kind === 'ring' && (mark.note === 'focus' || mark.note === 'hintAnswer')) return 'hint';
  return mark.kind;
}

export function dojoSquareMarks(marks) {
  const cells = new Map();
  for (const mark of marks) {
    const kind = cellMarkKind(mark);
    if (kind !== 'threat' && !cellKinds.has(kind)) continue;
    const squares = mark.square ? [mark.square] : mark.kind === 'dim'
      ? boardSquares.filter(square => !(mark.keep ?? mark.squares).includes(square))
      : mark.squares;
    for (const square of squares ?? []) {
      const kinds = cells.get(square) ?? [];
      if (!kinds.includes(kind)) kinds.push(kind);
      cells.set(square, kinds);
    }
  }
  return cells;
}

export function createDojoBoard(root, { observeGrid, ...input }) {
  const get = name => root.querySelector(`[${dataAttribute(name)}]`);
  const grid = get('grid');
  const view = createBoardView({ ...input, board: grid, ownHand: get('your-hand'), cpuHand: get('cpu-hand'),
    dataAttribute, emptyHandLabel: ui.board.emptyHand, focusControl: focusLessonControl });
  const overlay = createDojoOverlay(grid, { observeGrid, renderArrows: view.renderArrows, signal: input.signal });
  return { ...view,
    render(position, { marks = [], attackMarks = [], start = position, settings, playerSide = 'b', ...options } = {}) {
      root.toggleAttribute('data-dojo-piece-names', Boolean(settings?.pieceNames));
      const model = describeDojoMarks(position, marks, attackMarks, start, playerSide);
      const { describeSquare, ghosts, handDescriptions, gridLabel } = model;
      if (grid.getAttribute('aria-label') !== gridLabel) grid.setAttribute('aria-label', gridLabel);
      const marksToRender = [...model.attacks, ...model.marks];
      view.render(position, { ...options, playerSide, describeSquare, ghosts, handDescriptions,
        squareMarks: dojoSquareMarks(marksToRender) });
      overlay.render(model.marks, playerSide);
      return { marks: model.marks, legend: model.legend, attackSummary: model.attackSummary };
    },
  };
}
