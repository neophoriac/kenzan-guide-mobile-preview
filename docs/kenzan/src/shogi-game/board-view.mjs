import { parseUsi, pieceAt, squareAt, squareIndex } from './rules.mjs';
import { mountBoardInput } from './board-input.mjs';
import { boardPieceArtworkUrl } from './artwork.mjs';
import { mountBoardWebGpu } from './board-webgpu.mjs';

const FILES = '987654321';
const RANKS = 'abcdefghi';
const SVG = 'http://www.w3.org/2000/svg';
const defaultDataAttribute = name => name === 'draggable' ? 'data-shogi-draggable' : `data-${name}`;

export const NAMES = {
  P: 'Pawn', L: 'Lance', N: 'Knight', S: 'Silver', G: 'Gold', B: 'Bishop', R: 'Rook', K: 'King',
};
const HAND_ORDER = ['R', 'B', 'G', 'S', 'N', 'L', 'P'];

export function pieceName(piece) {
  return piece.promoted ? `Promoted ${NAMES[piece.type].toLowerCase()}` : NAMES[piece.type];
}

export function moveLabel(position, move, { includeDestination = true } = {}) {
  const { from, to, drop, promote } = parseUsi(move);
  if (drop) return `Drop ${NAMES[drop].toLowerCase()}${includeDestination ? ' on ' + to : ''}`;
  const name = pieceName(pieceAt(position, from));
  const destination = includeDestination ? ` ${pieceAt(position, to) ? '×' : '→'} ${to}` : '';
  return `${name} ${from}${destination}${promote ? ', promote' : ''}`;
}

function pieceForm(piece) {
  const stem = piece.type === 'K' && piece.side === 'w' ? 'king-opponent' : NAMES[piece.type].toLowerCase();
  return `${piece.promoted ? 'promoted-' : ''}${stem}`;
}

function pieceImage(piece, player, dataAttribute, artworkRoot) {
  const image = document.createElement('img');
  const form = pieceForm(piece);
  image.setAttribute('data-piece-art', form);
  image.setAttribute('data-piece-art-side', piece.side);
  image.src = boardPieceArtworkUrl(artworkRoot, form, piece.side);
  image.alt = '';
  image.draggable = false;
  image.className = 'shogi-piece';
  image.setAttribute(dataAttribute('side'), piece.side);
  image.toggleAttribute(dataAttribute('facing-away'), piece.side !== player);
  image.setAttribute('data-type', piece.type);
  return image;
}

function center(square, player) {
  const x = 10 + 20 * FILES.indexOf(square[0]), y = 10 + 20 * RANKS.indexOf(square[1]);
  return player === 'w' ? { x: 180 - x, y: 180 - y } : { x, y };
}

// Brush arrows taper from a fine start to a full head, like an ink stroke.
// A small dot marks the moving piece. Units are the 180 x 180 board grid.
function arrowGeometry({ from, to }, player, handOrigin) {
  const end = center(to, player);
  const start = from ? center(from, player) : handOrigin;
  if (!start) return;
  const length = Math.hypot(end.x - start.x, end.y - start.y);
  if (!length) return;
  const dx = (end.x - start.x) / length, dy = (end.y - start.y) / length;
  const inset = Math.min(2.5, length / 8);
  const tip = length - inset;
  const neck = Math.max(inset + 1, tip - Math.min(8, (tip - inset) * .45));
  const scale = Math.min(1, (tip - inset) / 10);
  const point = (along, across) => ({ x: start.x + along * dx - across * dy, y: start.y + along * dy + across * dx });
  const xy = ({ x, y }) => `${+x.toFixed(2)} ${+y.toFixed(2)}`;
  const shaft = 3.4 * scale, head = 6.6 * scale, dot = 1.4 * scale;
  const origin = point(inset, 0);
  const path = `M ${xy(point(inset, -.5))} L ${xy(point(neck, -shaft))} ${xy(point(neck, -head))} ${xy(point(tip, 0))} `
    + `${xy(point(neck, head))} ${xy(point(neck, shaft))} ${xy(point(inset, .5))} Z `
    + `M ${xy({ x: origin.x + dot, y: origin.y })} A ${dot} ${dot} 0 1 0 ${xy({ x: origin.x - dot, y: origin.y })} `
    + `A ${dot} ${dot} 0 1 0 ${xy({ x: origin.x + dot, y: origin.y })} Z`;
  return { path, tip: point(tip, 0) };
}

// Tips use the shared SVG's 180 ? 180 coordinates. "held" measures an
// available hand piece, "played" restores a spent drop's previous bounds,
// and "edge" anchors a diagram's arrow at the moving side's board edge.
export function renderBoardArrows(layer, entries, measureHand) {
  const paths = [], tips = [];
  const seen = new Set();
  for (const { role, move, viewpoint, movingSide, handOrigin = 'held' } of entries) {
    const key = [role, move, viewpoint, movingSide, handOrigin].join(':');
    if (seen.has(key)) continue;
    seen.add(key);
    const step = parseUsi(move);
    let origin;
    if (step.drop) {
      if (handOrigin === 'edge') {
        const target = center(step.to, viewpoint);
        origin = { x: 180 * (target.x > 90 ? .36 : .64), y: movingSide === viewpoint ? 180 : 0 };
      } else origin = measureHand?.(move, movingSide, handOrigin);
    }
    const geometry = arrowGeometry(step, viewpoint, origin);
    if (!geometry) continue;
    const path = layer.ownerDocument.createElementNS(SVG, 'path');
    path.setAttribute('data-shogi-arrow-role', role);
    if (role === 'move') path.setAttribute('class', 'shogi-next-arrow');
    path.setAttribute('d', geometry.path);
    paths.push(path);
    tips.push({ move, to: step.to, tip: geometry.tip });
  }
  layer.replaceChildren(...paths);
  return tips;
}

function hand(parent, side, onHand, signal, dataAttribute, emptyLabel, makePiece) {
  const buttons = new Map();
  for (const type of HAND_ORDER) {
    const button = document.createElement('button');
    const count = document.createElement('span');
    count.className = 'shogi-hand-count';
    count.setAttribute('aria-hidden', 'true');
    button.type = 'button';
    button.className = 'shogi-hand-piece';
    button.setAttribute(dataAttribute('piece-type'), type);
    button.setAttribute(dataAttribute('piece-side'), side);
    button.setAttribute(dataAttribute('piece-name'), NAMES[type]);
    button.append(makePiece({ type, side }, 'b'), count);
    button.addEventListener('click', () => onHand(type, side), { signal });
    buttons.set(type, { button, count });
    parent.append(button);
  }
  const empty = document.createElement('span');
  empty.className = 'shogi-hand-empty';
  const phoneLabel = parent.getAttribute('data-phone-empty');
  if (phoneLabel) {
    for (const [view, label] of [['desktop', emptyLabel], ['phone', phoneLabel]]) {
      const copy = document.createElement('span');
      copy.className = 'shogi-hand-empty-' + view;
      copy.textContent = label;
      empty.append(copy);
    }
  } else empty.textContent = emptyLabel;
  parent.append(empty);
  return { buttons, empty };
}

function createPromotionView(board, onChoose, signal, dataAttribute, focusControl, makePiece) {
  const element = document.createElement('div');
  element.className = 'shogi-promotion';
  element.setAttribute('role', 'group');
  element.setAttribute('aria-label', 'Choose whether to promote');
  element.hidden = true;
  board.append(element);
  let previous;

  return function render(position, moves, player) {
    const key = moves?.join(',');
    if (key === previous) return;
    previous = key;
    element.hidden = !moves;
    if (!moves) return;
    const { from, to } = parseUsi(moves[0]);
    const piece = pieceAt(position, from);
    const index = player === 'b' ? squareIndex(to) : 80 - squareIndex(to);
    element.style.left = `${(index % 9) * 100 / 9}%`;
    element.style.top = `${Math.floor(index / 9) * 100 / 9}%`;
    element.toggleAttribute(dataAttribute('flipped'), index % 9 >= 5);
    element.replaceChildren(...[...moves].sort((a, b) => Number(b.endsWith('+')) - Number(a.endsWith('+'))).map(move => {
      const promoted = parseUsi(move).promote;
      const button = document.createElement('button');
      const label = document.createElement('span');
      button.type = 'button';
      button.className = 'shogi-promotion-option';
      button.setAttribute(dataAttribute('promotion'), promoted ? 'promote' : 'keep');
      label.textContent = promoted ? 'Promote' : 'Keep';
      button.append(makePiece({ ...piece, promoted }, player), label);
      button.addEventListener('click', () => onChoose(move), { signal });
      return button;
    }));
    focusControl(element.firstElementChild, { preventScroll: true });
  };
}

export function createBoardView({ board, ownHand, cpuHand, onSquare, onHand, getIntent, onDrop, onPromote, signal,
  dataAttribute = defaultDataAttribute, emptyHandLabel = 'No pieces', describePiece,
  focusControl = (element, options) => element.focus(options) }) {
  const artworkRoot = board.closest('[data-shogi-game]');
  const makePiece = (piece, player) => pieceImage(piece, player, dataAttribute, artworkRoot);
  const hands = {
    b: hand(ownHand, 'b', onHand, signal, dataAttribute, emptyHandLabel, makePiece),
    w: hand(cpuHand, 'w', onHand, signal, dataAttribute, emptyHandLabel, makePiece),
  };
  const squareAttribute = dataAttribute('square');
  const draggableAttribute = dataAttribute('draggable');
  const invalidPieceKey = Symbol();
  let player = 'b';
  const visualIndex = index => player === 'b' ? index : 80 - index;
  const buttonAt = square => squares[visualIndex(squareIndex(square))];
  function orientBoard(side) {
    if (player === side) return;
    player = side;
    const table = board.closest('.shogi-table');
    for (const [selector, labels, inset] of [
      ['.shogi-coordinate-files', FILES, insetFiles],
      ['.shogi-coordinate-ranks', RANKS, insetRanks],
    ]) {
      const setLabel = (span, index) => { span.textContent = labels[player === 'b' ? index : 8 - index]; };
      table.querySelectorAll(selector + ' span').forEach(setLabel);
      inset.forEach(setLabel);
    }
    for (const [color, { buttons, empty }] of Object.entries(hands)) {
      const target = color === player ? ownHand : cpuHand;
      for (const { button } of buttons.values()) {
        button.firstElementChild.toggleAttribute(dataAttribute('facing-away'), color !== player);
        target.append(button);
      }
      target.append(empty);
    }
    squares.forEach((button, i) => {
      button.setAttribute(squareAttribute, squareAt(visualIndex(i)));
      // An empty square uses undefined, so the invalidated key must be distinct.
      button.pieceKey = invalidPieceKey;
    });
  }
  const squares = [];
  const squareCells = [];
  const insetFiles = [];
  const insetRanks = [];
  const squareMarkLayers = new Map();
  let focusIndex = squareIndex('5e');
  let animation;
  let arrows;
  let roleArrows = [];
  // Drops offered as the opponent's possible replies, drawn from their hand.
  let choiceArrows = [];
  let renderedPosition;
  let selectedPiece = '';
  let indicators = {};
  const guides = document.createElementNS(SVG, 'svg');
  guides.setAttribute('viewBox', '0 0 180 180');
  guides.setAttribute('preserveAspectRatio', 'none');
  guides.setAttribute('aria-hidden', 'true');
  guides.classList.add('shogi-guides');
  const last = document.createElementNS(SVG, 'path');
  const next = document.createElementNS(SVG, 'path');
  next.classList.add('shogi-next-arrow');
  next.setAttribute('data-shogi-arrow-role', 'move');
  const arrowLayer = document.createElementNS(SVG, 'g');
  guides.append(last, next, arrowLayer);

  function focus(index) {
    squares[focusIndex].tabIndex = -1;
    focusIndex = index;
    squares[focusIndex].tabIndex = 0;
  }

  function coordinate(label, axis) {
    const node = document.createElement('span');
    node.className = 'shogi-cell-coordinate';
    node.setAttribute('data-shogi-coordinate', axis);
    node.setAttribute('aria-hidden', 'true');
    node.textContent = label;
    return node;
  }

  for (let rank = 0; rank < 9; rank++) {
    const row = document.createElement('div');
    row.className = 'shogi-rank';
    row.setAttribute('role', 'row');
    for (let file = 0; file < 9; file++) {
      const index = rank * 9 + file;
      const button = document.createElement('button');
      const cell = document.createElement('div');
      cell.setAttribute('role', 'gridcell');
      button.type = 'button';
      button.setAttribute(squareAttribute, squareAt(index));
      button.className = 'shogi-square';
      button.tabIndex = index === focusIndex ? 0 : -1;
      button.addEventListener('focus', () => focus(index), { signal });
      button.addEventListener('click', () => onSquare(button.getAttribute(squareAttribute)), { signal });
      cell.append(button);
      if (rank === 0) {
        const label = coordinate(FILES[file], 'file');
        insetFiles.push(label);
        cell.append(label);
      }
      if (file === 8) {
        const label = coordinate(RANKS[rank], 'rank');
        insetRanks.push(label);
        cell.append(label);
      }
      row.append(cell);
      squares.push(button);
      squareCells.push(cell);
    }
    board.append(row);
  }
  board.append(guides);
  const webGpu = mountBoardWebGpu(board, artworkRoot, pieceForm, dataAttribute, signal);
  const showPromotion = createPromotionView(board, onPromote, signal, dataAttribute, focusControl, makePiece);
  const input = mountBoardInput({ surface: board.closest('.shogi-table'), board,
    squareAt: index => squareAt(visualIndex(index)), getIntent, showTargets, onDrop,
    createActor: (image, bounds) => webGpu.createActor(image, squares.indexOf(image.parentElement), true, bounds),
    dataAttribute, signal });
  board.addEventListener('keydown', event => {
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -9, ArrowDown: 9 }[event.key];
    if (!delta || !event.target.matches('.shogi-square')) return;
    event.preventDefault();
    if (delta === -1 && focusIndex % 9 === 0 || delta === 1 && focusIndex % 9 === 8) return;
    const target = squares[focusIndex + delta];
    if (target) focusControl(target);
  }, { signal });

  function showTargets(kind, targets, origin, target) {
    if (kind !== indicators.kind || targets !== indicators.targets || origin !== indicators.origin) {
      for (const button of squares) {
        const square = button.getAttribute(squareAttribute);
        const isTarget = !!targets?.has(square);
        button.classList.toggle('shogi-inspect-target', kind === 'inspect' && isTarget);
        button.classList.toggle('shogi-inspect-origin', kind === 'inspect' && origin === square);
        button.classList.toggle('shogi-drag-target', kind === 'drag' && isTarget);
      }
      board.toggleAttribute(dataAttribute('inspecting'), kind === 'inspect');
    }
    const hover = kind === 'drag' && targets.has(target) ? buttonAt(target) : undefined;
    if (hover !== indicators.hover) {
      indicators.hover?.classList.remove('shogi-drop-hover');
      hover?.classList.add('shogi-drop-hover');
    }
    indicators = { kind, targets, origin, hover };
    updateAttackEmphasis();
  }

  function updateAttackEmphasis() {
    board.toggleAttribute('data-shogi-selection-active', Boolean(selectedPiece || indicators.kind === 'drag'));
  }

  function regionEdges(index, marks) {
    const file = index % 9;
    const contains = neighbor => marks.get(squareAt(visualIndex(neighbor)))?.includes('region');
    return [
      (index < 9 || !contains(index - 9)) && 'top',
      (file === 8 || !contains(index + 1)) && 'right',
      (index >= 72 || !contains(index + 9)) && 'bottom',
      (file === 0 || !contains(index - 1)) && 'left',
    ].filter(Boolean).join(' ');
  }

  function renderSquareMarks(index, kinds, edges) {
    const key = kinds?.length ? kinds.join(',') + ':' + edges : '';
    let state = squareMarkLayers.get(index);
    if (!state && !key || state?.key === key) return;
    if (!state) {
      const layer = document.createElement('span');
      layer.setAttribute('aria-hidden', 'true');
      layer.setAttribute('data-shogi-square-marks', '');
      squareCells[index].append(layer);
      state = { layer };
      squareMarkLayers.set(index, state);
    }
    state.key = key;
    state.layer.replaceChildren(...(kinds ?? []).map(kind => {
      const mark = document.createElement('span');
      mark.setAttribute('data-shogi-square-mark', kind);
      if (kind === 'region' && edges) mark.setAttribute('data-shogi-region-edges', edges);
      return mark;
    }));
    state.layer.hidden = !key;
  }

  function render(position, { preview, lastMove, lastMoveSquares = lastMove, options = [], selected = '', captureSide, movableOrigins, promotion,
    playerSide = 'b', describeSquare, ghosts, handDescriptions, squareMarks } = {}) {
    if (renderedPosition !== position) input.cancel();
    renderedPosition = position;
    selectedPiece = selected;
    updateAttackEmphasis();
    orientBoard(playerSide);
    const destinations = new Set(options.map(move => parseUsi(move).to));
    // Options on the opponent's turn are the replies you might have seen, not your own moves.
    const opponentChoices = options.length > 0 && position.turn !== player;
    // Name each CPU option on its square; the drop arrows are hidden from assistive technology.
    const optionLabels = new Map();
    if (opponentChoices) for (const move of options) {
      const to = parseUsi(move).to;
      optionLabels.set(to, [...(optionLabels.get(to) ?? []), moveLabel(position, move)]);
    }
    // Only the offered replies get arrows; picking a hand piece yourself would offer every empty square.
    choiceArrows = opponentChoices && !selected ? options.filter(move => parseUsi(move).drop)
      .map(move => ({ role: 'reply-choice', move, viewpoint: player, movingSide: position.turn })) : [];
    const example = preview && parseUsi(preview);
    const played = lastMoveSquares && parseUsi(lastMoveSquares);
    const pending = promotion && parseUsi(promotion[0]);
    for (let index = 0; index < squares.length; index++) {
      const button = squares[index];
      const square = button.getAttribute(squareAttribute);
      const piece = position.board[visualIndex(index)];
      if (squareMarks || squareMarkLayers.size) {
        const kinds = squareMarks?.get(square);
        const edges = kinds?.includes('region') ? regionEdges(index, squareMarks) : '';
        renderSquareMarks(index, kinds, edges);
      }
      let name = 'empty';
      if (piece) {
        const mine = piece.side === player;
        const kind = pieceName(piece).toLowerCase();
        name = describePiece ? describePiece({ mine, side: piece.side, piece: kind }) : `${mine ? 'Your' : 'CPU'} ${kind}`;
      }
      const destination = destinations.has(square);
      const previewSquare = square === example?.from || square === example?.to;
      // Recorded replies are offered before you select anything; a piece you pick yourself offers its possible moves.
      const destinationText = !destination ? '' : !opponentChoices ? ', move destination'
        : selected ? ', possible CPU move' : `, CPU move option: ${optionLabels.get(square).join(' or ')}`;
      const contents = `${name}${destinationText}${previewSquare ? ', suggested move' : ''}`;
      const label = describeSquare?.(square, contents) ?? `${square}, ${contents}`;
      if (button.getAttribute('aria-label') !== label) button.setAttribute('aria-label', label);
      button.classList.toggle('shogi-destination', destination);
      button.classList.toggle('shogi-capture-square', destination && Boolean(piece));
      button.classList.toggle('shogi-opponent-destination', destination && opponentChoices);
      button.toggleAttribute('data-shogi-occupied', Boolean(piece));
      button.classList.toggle('shogi-last-square', square === played?.from || square === played?.to);
      button.classList.toggle('shogi-preview-square', previewSquare);
      button.classList.toggle('shogi-selected-square', selected === square);
      button.classList.toggle('shogi-promotion-underlay', pending?.from === square || pending?.to === square);
      button.toggleAttribute(draggableAttribute, !!movableOrigins?.has(square));
      const ghost = !piece && ghosts?.get(square);
      const visiblePiece = piece ?? ghost;
      const key = visiblePiece && `${visiblePiece.side}${visiblePiece.type}${Number(visiblePiece.promoted)}${ghost ? ':ghost' : ''}`;
      if (key !== button.pieceKey) {
        button.pieceKey = key;
        if (visiblePiece) {
          const image = makePiece(visiblePiece, player);
          if (ghost) image.setAttribute(dataAttribute('mark'), 'ghost');
          else image.setAttribute('data-shogi-webgpu-image', '');
          button.replaceChildren(image);
          button.setAttribute(dataAttribute('piece-side'), visiblePiece.side);
          button.setAttribute(dataAttribute('piece-name'), pieceName(visiblePiece));
        } else {
          button.replaceChildren();
          button.removeAttribute(dataAttribute('piece-side'));
          button.removeAttribute(dataAttribute('piece-name'));
        }
      }
    }
    for (const [side, { buttons, empty }] of Object.entries(hands)) {
      let any = false;
      for (const [type, { button, count }] of buttons) {
        const n = position.hands[side][type] || 0;
        button.hidden = !n;
        if (handDescriptions) {
          const description = n && handDescriptions[side]?.[type];
          button.toggleAttribute(dataAttribute('hand-focus'), Boolean(description));
          if (description) button.setAttribute('aria-description', description);
          else button.removeAttribute('aria-description');
        }
        if (!n) continue;
        any = true;
        count.hidden = n === 1;
        count.textContent = n;
        const draggable = !!movableOrigins?.has(`${type}*`) && captureSide === side;
        button.setAttribute('aria-disabled', String(!draggable));
        button.tabIndex = draggable ? 0 : -1;
        button.toggleAttribute(draggableAttribute, draggable);
        button.setAttribute('aria-pressed', String(selected === `${type}*` && captureSide === side));
        const mine = side === player;
        const piece = NAMES[type].toLowerCase();
        const label = describePiece ? `${describePiece({ mine, side, piece })} (${n})`
          : `${n} ${piece}${n > 1 ? 's' : ''} in ${mine ? 'your' : 'the CPU’s'} hand`;
        button.setAttribute('aria-label', label);
      }
      empty.hidden = any;
    }
    arrows = { preview, lastMove, side: position.turn };
    drawArrows();
    showPromotion(position, promotion, player);
    webGpu.render(position, player, pending ? [squareIndex(pending.from), squareIndex(pending.to)] : []);
  }

  function drawArrows() {
    const tips = renderBoardArrows(arrowLayer, [...roleArrows, ...choiceArrows], measureHand);
    if (!arrows) return tips;
    const { preview, lastMove, side } = arrows;
    const playedBy = side === 'b' ? 'w' : 'b';
    const duplicate = preview === lastMove || tips.some(arrow => arrow.move === lastMove);
    last.setAttribute('data-shogi-arrow-role', playedBy === player ? 'move' : 'reply');
    last.setAttribute('d', duplicate ? '' : pathFrom(lastMove, playedBy, 'played'));
    // The upcoming move takes its mover's colour: yours teal, the opponent's red, as when it lands.
    const nextRole = side === player ? 'move' : 'reply';
    next.setAttribute('data-shogi-arrow-role', nextRole);
    next.classList.toggle('shogi-next-arrow', nextRole === 'move');
    next.setAttribute('d', pathFrom(preview, side));
    return tips;
  }

  function pathFrom(move, side, policy = 'held') {
    if (!move) return '';
    const step = parseUsi(move);
    const origin = step.drop && measureHand(move, side, policy);
    return arrowGeometry(step, player, origin)?.path ?? '';
  }

  function measureHand(move, side, policy) {
    const rect = board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const origin = policy === 'played' ? droppedPieceBounds(side, parseUsi(move).drop) : before(move, side);
    if (!origin?.width) return;
    return {
      x: (origin.left + origin.width / 2 - rect.left) * 180 / rect.width,
      y: (origin.top + origin.height / 2 - rect.top) * 180 / rect.height,
    };
  }

  function droppedPieceBounds(side, type) {
    const { buttons, empty } = hands[side];
    const { button } = buttons.get(type);
    if (!button.hidden) return button.firstElementChild.getBoundingClientRect();

    // Measure the previous hand layout before restoring the committed view.
    // This also reconstructs the origin after undo, reload, or a viewport resize.
    const emptyWasHidden = empty.hidden;
    empty.hidden = true;
    button.hidden = false;
    const bounds = button.firstElementChild.getBoundingClientRect();
    button.hidden = true;
    empty.hidden = emptyWasHidden;
    return bounds;
  }

  function before(move, side) {
    const { from, drop } = parseUsi(move);
    const cell = from ? buttonAt(from) : hands[side].buttons.get(drop)?.button;
    return cell?.querySelector('img')?.getBoundingClientRect();
  }

  function animateImage(image, origin, motion, duration) {
    animation?.cancel();
    if (!motion || !origin?.width || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
    if (!image?.animate) return Promise.resolve();
    const end = image.getBoundingClientRect();
    const dx = origin.left + (origin.width - end.width) / 2 - end.left;
    const dy = origin.top + (origin.height - end.height) / 2 - end.top;
    if (!end.width) return Promise.resolve();
    const actor = webGpu.createActor(image, squares.indexOf(image.parentElement), false, end);
    const movingPiece = actor?.element ?? image;
    const boardBounds = actor && board.getBoundingClientRect();
    actor?.settleAt(end, boardBounds);
    animation = movingPiece.animate([
      { translate: `${dx}px ${dy}px`, scale: String(origin.width / end.width) },
      { translate: '0px 0px', scale: '1' },
    ], { duration, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    if (!actor) return animation.finished.catch(() => {});
    actor.follow(animation, boardBounds, origin, end);
    return animation.finished.then(actor.dispose, actor.dispose);
  }

  function endImage(move) {
    return buttonAt(parseUsi(move).to).querySelector('img');
  }

  function rewind(move, side, origin, duration) {
    const { from, drop } = parseUsi(move);
    const cell = from ? buttonAt(from) : hands[side].buttons.get(drop)?.button;
    return animateImage(cell?.querySelector('img'), origin, true, duration);
  }

  const stopAnimation = () => animation?.cancel();
  const sizes = new ResizeObserver(drawArrows);
  for (const element of [board, ownHand, cpuHand]) sizes.observe(element);
  signal.addEventListener('abort', () => { stopAnimation(); sizes.disconnect(); arrowLayer.replaceChildren(); }, { once: true });
  return { render, before,
    renderArrows(entries) {
      roleArrows = entries;
      return drawArrows();
    },
    animate: (move, origin, motion = true, duration = 200) => animateImage(endImage(move), origin, motion, duration),
    beforeRewind: move => endImage(move)?.getBoundingClientRect(), rewind, stopAnimation, cancelInput: input.cancel,
    focus: square => focusControl(square ? buttonAt(square) : squares[focusIndex], { preventScroll: true }),
    focusHand(type, side) {
      const target = hands[side]?.buttons.get(type)?.button;
      if (target) focusControl(target, { preventScroll: true });
    },
  };
}
