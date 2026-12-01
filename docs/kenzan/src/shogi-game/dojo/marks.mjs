import { parseUsi, pieceAt } from '../rules.mjs';

const arrowKinds = new Map([
  ['arrow', 'arrow'], ['idea', 'arrow'], ['idea-arrow', 'arrow'],
  ['threat', 'threat'], ['threat-arrow', 'threat'], ['attack-line', 'threat'],
  ['reply', 'reply'], ['opponent-move', 'reply'],
]);

export const arrowKind = mark => arrowKinds.get(mark.kind);
export const arrowSquares = mark => mark.move ? parseUsi(mark.move) : mark;
export const isGhost = mark => mark.kind === 'ghost' || mark.kind === 'ghost-piece';
export const isAttackMark = mark => mark.note === 'theyAttack' || mark.note === 'youAttack';

export function legendKind(mark) {
  if (mark.note === 'theyAttack') return 'tint';
  if (mark.note === 'youAttack') return 'yourAttack';
  if (isGhost(mark)) return 'ghost';
  return arrowKind(mark) ?? mark.kind;
}

export function markPiece(mark, position, square, side = position?.turn) {
  const token = mark.type ?? mark.piece?.type;
  if (!token) return square ? pieceAt(position, square) : undefined;
  return {
    type: token.at(-1).toUpperCase(),
    side: mark.side ?? mark.piece?.side ?? side,
    promoted: token.startsWith('+') || Boolean(mark.promoted ?? mark.piece?.promoted),
  };
}

export function markOrder(mark) {
  if (isGhost(mark)) return 0;
  if (mark.kind === 'dim') return 1;
  if (mark.kind === 'badge') return 4;
  return arrowKind(mark) ? 3 : 2;
}
