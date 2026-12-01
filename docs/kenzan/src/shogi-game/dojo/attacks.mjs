import { pieceReach, squareAt } from '../rules.mjs';

export const otherSide = side => side === 'b' ? 'w' : 'b';

export function attackMap(position, side) {
  const squares = new Map();
  position.board.forEach((piece, index) => {
    if (piece?.side !== side) return;
    const from = squareAt(index);
    for (const target of pieceReach(position, from, { includeOwn: true, includeKings: true })) {
      const fromSquares = squares.get(target) ?? [];
      fromSquares.push(from);
      squares.set(target, fromSquares);
    }
  });
  return squares;
}

function marks(position, side, kind, note) {
  return Array.from(attackMap(position, side), ([square, from]) => ({
    kind, square, from, note,
  }));
}

export function attackMarks(position, learner) {
  return [
    ...marks(position, otherSide(learner), 'attack', 'theyAttack'),
    ...marks(position, learner, 'dot', 'youAttack'),
  ];
}
