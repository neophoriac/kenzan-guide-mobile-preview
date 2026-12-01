import { squareIndex } from '../rules.mjs';
import { arrowKind } from './marks.mjs';

const SVG = 'http://www.w3.org/2000/svg';
const corners = [
  ['top-right', 1, -1], ['top-left', -1, -1], ['bottom-right', 1, 1], ['bottom-left', -1, 1],
];

function boardIndex(square, side) {
  const index = squareIndex(square);
  return side === 'w' ? 80 - index : index;
}

function center(square, side, { cellWidth, cellHeight }) {
  const index = boardIndex(square, side);
  return { x: (index % 9 + .5) * cellWidth, y: (Math.floor(index / 9) + .5) * cellHeight };
}

function badgeCorner(square, side, space, arrows) {
  const tips = arrows.filter(arrow => arrow.to === square).map(({ tip }) => ({
    x: tip.x * space.width / 180, y: tip.y * space.height / 180,
  }));
  if (!tips.length) return corners[0][0];
  const { x, y } = center(square, side, space);
  let corner = corners[0][0], longest = -1;
  for (const [label, horizontal, vertical] of corners) {
    const cx = x + horizontal * space.cellWidth * .36, cy = y + vertical * space.cellHeight * .36;
    const nearest = Math.min(...tips.map(tip => Math.hypot(tip.x - cx, tip.y - cy)));
    if (nearest > longest) { corner = label; longest = nearest; }
  }
  return corner;
}

export function createDojoOverlay(board, { observeGrid, renderArrows, signal } = {}) {
  const document = board.ownerDocument;
  function element(tag, attributes = {}) {
    const node = document.createElementNS(SVG, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }
  const svg = element('svg', { 'aria-hidden': 'true', 'data-dojo-overlay': '' });
  const layer = element('g');
  svg.append(layer);
  const badges = document.createElement('div');
  badges.setAttribute('aria-hidden', 'true');
  badges.setAttribute('data-dojo-badges', '');
  board.append(svg, badges);
  let marks = [], side = 'b', width = 0, height = 0;
  let previous;

  function coin(x, y) {
    const group = element('g', { 'data-dojo-mark': 'coin', transform: 'translate(' + x + ' ' + y + ')' });
    group.append(
      element('path', { d: 'M 6.7 0 A 6.7 6.7 0 1 0 -6.7 0 A 6.7 6.7 0 1 0 6.7 0 Z M -2 -2 H 2 V 2 H -2 Z',
        'fill-rule': 'evenodd' }),
      element('path', { d: 'M -4.8 0 a4.8 4.8 0 0 1 4.8 -4.8 M 4.8 0 a4.8 4.8 0 0 1 -4.8 4.8', 'data-dojo-coin-rim': '' }),
    );
    return group;
  }

  function badge(mark, arrows) {
    const node = document.createElement('span');
    const index = boardIndex(mark.square, side);
    node.setAttribute('data-dojo-mark', 'badge');
    node.setAttribute('data-dojo-badge-corner', badgeCorner(mark.square, side, space, arrows));
    node.style.gridRow = String(Math.floor(index / 9) + 1);
    node.style.gridColumn = String(index % 9 + 1);
    node.textContent = mark.attackers + ' · ' + mark.defenders;
    return node;
  }

  let space;
  function paint() {
    if (!space) return;
    const coins = [], arrows = [], badgeMarks = [];
    for (const mark of marks) {
      const kind = arrowKind(mark);
      if (kind) {
        const move = mark.move ?? (mark.from && mark.to ? mark.from + mark.to : undefined);
        if (!move) continue;
        const role = kind === 'arrow' ? 'move' : kind;
        const movingSide = mark.side ?? (role === 'move' ? side : side === 'b' ? 'w' : 'b');
        const handOrigin = mark.handOrigin ?? (mark.moveText ? 'played' : 'held');
        arrows.push({ role, move, viewpoint: side, movingSide, handOrigin });
      } else if (mark.kind === 'badge') {
        badgeMarks.push(mark);
      } else if (mark.kind === 'coin') {
        const { x, y } = center(mark.square, side, space);
        coins.push(coin(x, y));
      }
    }
    const tips = renderArrows(arrows);
    layer.replaceChildren(...coins);
    badges.replaceChildren(...badgeMarks.map(mark => badge(mark, tips)));
  }

  function resize(size) {
    if (!size?.width || !size.height || (width === size.width && height === size.height)) return;
    ({ width, height } = size);
    const scale = Math.min(width, height) / 180;
    space = { width: width / scale, height: height / scale, cellWidth: width / scale / 9, cellHeight: height / scale / 9 };
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    layer.setAttribute('transform', 'scale(' + scale + ')');
    paint();
  }
  if (observeGrid) {
    const unsubscribe = observeGrid(resize);
    if (unsubscribe) signal?.addEventListener('abort', unsubscribe, { once: true });
  } else {
    const sizes = new ResizeObserver(([entry]) => resize(entry.contentRect));
    sizes.observe(board);
    signal?.addEventListener('abort', () => sizes.disconnect(), { once: true });
  }

  function render(next = [], viewer = 'b') {
    const key = JSON.stringify([next, viewer]);
    if (key === previous) return;
    previous = key;
    marks = next;
    side = viewer;
    paint();
  }

  return { render };
}
