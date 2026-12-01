const files = '987654321';
const ranks = 'abcdefghi';

export function position(pieces = {}, { kings = { '9i': 'K', '1a': 'k' }, hand = '-', turn = 'b' } = {}) {
  const squares = { ...kings, ...pieces };
  const board = [...ranks].map(rank => [...files].map(file => squares[file + rank] ?? '1')
    .join('').replace(/1+/g, blanks => String(blanks.length)));
  return board.join('/') + ' ' + turn + ' ' + hand + ' 1';
}

export const ring = square => ({ kind: 'ring', square });
export const cross = square => ({ kind: 'cross', square });
export const dot = square => ({ kind: 'dot', square });
export const arrow = move => ({ kind: 'arrow', move });
export const attackLine = move => ({ kind: 'attack-line', move });
export const rankFocus = rank => [...files].map(file => file + rank);
export const fileFocus = file => [...ranks].map(rank => file + rank);
export const region = squares => ({ kind: 'region', squares, note: 'focus' });
export const promotionZone = ['a', 'b', 'c'].flatMap(rankFocus);
export function coordinateFocus(square) {
  const [file, rank] = square;
  return [...new Set([...fileFocus(file), ...rankFocus(rank)])];
}
export const frame = (start, marks, extra = {}) => ({ start, marks, ...extra });

export function tap(id, start, squares, { from, trap = false, ...extra } = {}) {
  return {
    id, kind: 'tap', start, trap, goal: { type: 'squares', squares, verify: from ? { type: 'reach', from } : { type: 'named', square: squares[0] } },
    hints: [null,
      { focus: from ? [from] : coordinateFocus(squares[0]) },
      from ? { arrow: from + squares[0] } : { focus: squares }],
    ...(from ? { marks: { idle: [ring(from)] }, hideAttacks: true } : {}),
    ...extra,
  };
}

export function collect(id, start, squares, pieces, { sample, trap = false, captures = false, safe = false, ...extra } = {}) {
  const focus = sample[1] === '*' ? [sample.slice(2, 4)] : [sample.slice(0, 2), sample.slice(2, 4)];
  return {
    id, kind: 'collect', start, trap,
    goal: { type: 'coins', squares, pieces, ...(captures && { captures }), ...(safe && { safe }) },
    hints: [null, { focus }, { arrow: sample }],
    ...extra,
  };
}

export function puzzle(id, kind, start, goal, sample, { focus, ...extra } = {}) {
  const to = sample.slice(2, 4);
  const sampleFocus = sample[1] === '*' ? [to] : [sample.slice(0, 2), to];
  return { id, kind, start, goal, hints: [null, { focus: focus ?? sampleFocus }, { arrow: sample }],
    ...extra,
  };
}

export function questionTap(id, start, squares, verify, extra = {}) {
  return {
    id, kind: 'tap', start, goal: { type: 'squares', squares, verify }, hints: [null, { focus: verify.candidates ?? (verify.from ? [verify.from] : squares) }, { focus: squares }],
    ...extra,
  };
}
