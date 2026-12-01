// Pure rules used by the route player, the practice board and its CPU.
export const START_SFEN = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1';
export const HAND_TYPES = Object.freeze(['R', 'B', 'G', 'S', 'N', 'L', 'P']);

const FILES = '987654321';
const RANKS = 'abcdefghi';
const PIECES = 'PLNSGBRK';
const PROMOTABLE = 'PLNSBR';
const SQUARES = [...RANKS].flatMap(rank => [...FILES].map(file => file + rank));

const ORTHOGONAL = [[0, -1], [-1, 0], [1, 0], [0, 1]];
const DIAGONAL = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
const DIRECTIONS = [...ORTHOGONAL, ...DIAGONAL];
const STEPS = {
  P: [[0, -1]],
  N: [[-1, -2], [1, -2]],
  S: [[-1, -1], [0, -1], [1, -1], [-1, 1], [1, 1]],
  G: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [0, 1]],
  K: DIRECTIONS,
  '+B': ORTHOGONAL,
  '+R': DIAGONAL,
};
const RAYS = { L: [[0, -1]], B: DIAGONAL, R: ORTHOGONAL, '+B': DIAGONAL, '+R': ORTHOGONAL };
const SHAPES = ['P', 'L', 'N', 'S', 'G', 'B', 'R', 'K', '+B', '+R'];
const OTHER_SIDE = { b: 'w', w: 'b' };
const key = (type, promoted) => promoted ? ('PLNS'.includes(type) ? 'G' : `+${type}`) : type;
const inside = (col, row) => col >= 0 && col < 9 && row >= 0 && row < 9;
const square = (col, row) => row * 9 + col;
const rowAt = index => Math.floor(index / 9);

function makeRays(col, row, directions, forward) {
  return directions.map(([dx, dy]) => {
    const ray = [];
    for (let x = col + dx, y = row + dy * forward; inside(x, y); x += dx, y += dy * forward) {
      ray.push(square(x, y));
    }
    return ray;
  });
}

function buildGeometry(shape, side) {
  const forward = side === 'b' ? 1 : -1;
  return SQUARES.map((_, index) => {
    const col = index % 9;
    const row = rowAt(index);
    const steps = (STEPS[shape] ?? []).map(([dx, dy]) => [col + dx, row + dy * forward]);
    return {
      steps: steps.filter(([x, y]) => inside(x, y)).map(([x, y]) => square(x, y)),
      rays: makeRays(col, row, RAYS[shape] ?? [], forward),
    };
  });
}

const GEOMETRY = Object.fromEntries(['b', 'w'].map(side => [side,
  Object.fromEntries(SHAPES.map(shape => [shape, buildGeometry(shape, side)])),
]));
const KING_RAYS = SQUARES.map((_, index) => makeRays(index % 9, rowAt(index), DIRECTIONS, 1));
const PIECE = Object.fromEntries(['b', 'w'].map(side => [side,
  Object.fromEntries([...PIECES].flatMap(type => [false, true].map(promoted => [
    `${type}${promoted ? '+' : ''}`, Object.freeze({ type, side, promoted }),
  ]))),
]));

export function squareAt(index) {
  return SQUARES[index];
}

export function squareIndex(coordinate) {
  return typeof coordinate === 'string' && /^[1-9][a-i]$/.test(coordinate)
    ? square(FILES.indexOf(coordinate[0]), RANKS.indexOf(coordinate[1]))
    : -1;
}

export function pieceAt(position, coordinate) {
  return position.board[squareIndex(coordinate)] ?? null;
}

// Geometry for diagrams and attack overlays. King safety is checked by legalMoves.
export function pieceReach(position, from, { includeOwn = false, includeKings = false } = {}) {
  const index = squareIndex(from);
  const piece = position.board[index];
  if (!piece) return [];
  const geometry = GEOMETRY[piece.side][key(piece.type, piece.promoted)][index];
  const allowed = to => {
    const target = position.board[to];
    return (!target || includeOwn || target.side !== piece.side) && (includeKings || target?.type !== 'K');
  };
  const reachable = geometry.steps.filter(allowed);
  for (const ray of geometry.rays) {
    for (const to of ray) {
      if (allowed(to)) reachable.push(to);
      if (position.board[to]) break;
    }
  }
  return reachable.map(squareAt);
}

export function attackersOf(position, target, side) {
  return position.board.flatMap((piece, index) => {
    if (piece?.side !== side) return [];
    const from = squareAt(index);
    return pieceReach(position, from, { includeOwn: true, includeKings: true }).includes(target) ? [from] : [];
  });
}

function emptyHand() {
  return Object.fromEntries(HAND_TYPES.map(type => [type, 0]));
}

function decodeRank(rank) {
  const tokens = rank.match(/(?:\+?[plnsgbrk]|[1-9])/gi) ?? [];
  if (tokens.join('') !== rank) throw new Error(`Invalid Shogi rank ${rank}`);
  const result = tokens.flatMap(token => {
    if (token.length === 1 && token >= '1' && token <= '9') return Array(Number(token)).fill(null);
    const promoted = token[0] === '+';
    const letter = token.at(-1);
    const type = letter.toUpperCase();
    if (promoted && !PROMOTABLE.includes(type)) throw new Error(`Invalid promotion ${token}`);
    return PIECE[letter === type ? 'b' : 'w'][`${type}${promoted ? '+' : ''}`];
  });
  if (result.length !== 9) throw new Error(`Invalid Shogi rank ${rank}`);
  return result;
}

function decodeHands(contents) {
  const hands = { b: emptyHand(), w: emptyHand() };
  if (contents === '-') return hands;
  const tokens = contents.match(/(?:[1-9]\d*)?[plnsgbr]/gi) ?? [];
  if (tokens.join('') !== contents) throw new Error('Invalid Shogi hand');
  for (const token of tokens) {
    const letter = token.at(-1);
    const type = letter.toUpperCase();
    const hand = hands[letter === type ? 'b' : 'w'];
    const count = Number(token.slice(0, -1) || 1);
    if (count > 40 || hand[type]) throw new Error('Invalid Shogi hand count');
    hand[type] = count;
  }
  return hands;
}

export function parseSfen(sfen, options = {}) {
  const [ranks, turn, holdings, ply, extra] = sfen.trim().split(/\s+/);
  const moveNumber = Number(ply);
  if (ranks?.split('/').length !== 9 || (turn !== 'b' && turn !== 'w') || !holdings || extra ||
      !/^[1-9]\d*$/.test(ply) || !Number.isSafeInteger(moveNumber)) {
    throw new Error('Expected Shogi board, turn, hands, and move number');
  }
  const board = ranks.split('/').flatMap(decodeRank);
  const kings = { b: -1, w: -1 };
  board.forEach((piece, index) => {
    if (piece?.type !== 'K') return;
    if (kings[piece.side] >= 0) throw new Error('Duplicate Shogi king');
    kings[piece.side] = index;
  });
  if (kings.b < 0 || kings.w < 0) throw new Error('Shogi requires both kings');
  return {
    board, hands: decodeHands(holdings), kings, turn, moveNumber,
    capturesToHand: options.capturesToHand ?? options.captureToHand ?? true,
  };
}

function encodeRank(rank) {
  let output = '';
  let blanks = 0;
  for (const piece of rank) {
    if (!piece) { blanks++; continue; }
    if (blanks) output += String(blanks);
    const letter = piece.side === 'b' ? piece.type : piece.type.toLowerCase();
    output += piece.promoted ? `+${letter}` : letter;
    blanks = 0;
  }
  return output + (blanks ? String(blanks) : '');
}

function encodeHands(hands) {
  let output = '';
  for (const side of ['b', 'w']) {
    for (const type of HAND_TYPES) {
      const count = hands[side][type];
      if (count > 1) output += String(count);
      if (count) output += side === 'b' ? type : type.toLowerCase();
    }
  }
  return output || '-';
}

export function positionKey(position) {
  const ranks = [...RANKS].map((_, i) => encodeRank(position.board.slice(i * 9, i * 9 + 9)));
  return `${ranks.join('/')} ${position.turn} ${encodeHands(position.hands)}`;
}

export function toSfen(position) {
  return `${positionKey(position)} ${position.moveNumber}`;
}

export function parseUsi(usi) {
  const match = /^(?:([1-9][a-i])|([PLNSGBR])\*)([1-9][a-i])(\+)?$/.exec(usi);
  if (!match || (match[2] && match[4])) throw new Error(`Invalid Shogi move ${usi}`);
  return { from: match[1] ?? null, to: match[3], drop: match[2] ?? null, promote: Boolean(match[4]) };
}

function attacked(board, target, side) {
  const rays = KING_RAYS[target];
  const geometry = GEOMETRY[side];
  for (let direction = 0; direction < rays.length; direction++) {
    for (const from of rays[direction]) {
      const piece = board[from];
      if (!piece) continue;
      if (piece.side !== side) break;
      const shape = key(piece.type, piece.promoted);
      const motion = geometry[shape][from];
      if (motion.steps.includes(target)) return true;
      if (motion.rays.some(ray => ray.includes(target))) return true;
      break;
    }
  }
  const row = rowAt(target) + (side === 'b' ? 2 : -2);
  if (row < 0 || row >= 9) return false;
  const col = target % 9;
  for (const fromCol of [col - 1, col + 1]) {
    if (fromCol < 0 || fromCol >= 9) continue;
    const piece = board[square(fromCol, row)];
    if (piece?.side === side && piece.type === 'N' && !piece.promoted) return true;
  }
  return false;
}

export function isInCheck(position, side = position.turn) {
  return attacked(position.board, position.kings[side], OTHER_SIDE[side]);
}

function inPromotionZone(index, side) {
  return side === 'b' ? index < 27 : index >= 54;
}

function forcedPromotion(type, index, side) {
  const remaining = side === 'b' ? rowAt(index) : 8 - rowAt(index);
  return (type === 'N' && remaining < 2) || ((type === 'P' || type === 'L') && remaining === 0);
}

function moveFrom(from, to, promote) {
  return { from, to, promote, drop: null, usi: `${SQUARES[from]}${SQUARES[to]}${promote ? '+' : ''}` };
}

function* destinations(board, geometry, side) {
  for (const to of geometry.steps) {
    if (board[to]?.side !== side && board[to]?.type !== 'K') yield to;
  }
  for (const ray of geometry.rays) {
    for (const to of ray) {
      const target = board[to];
      if (target?.side !== side && target?.type !== 'K') yield to;
      if (target) break;
    }
  }
}

function* boardMoves(position, board, side) {
  const enemy = OTHER_SIDE[side];
  const geometry = GEOMETRY[side];
  const king = position.kings[side];
  for (let from = 0; from < board.length; from++) {
    const piece = board[from];
    if (piece?.side !== side) continue;
    const shape = key(piece.type, piece.promoted);
    for (const to of destinations(board, geometry[shape][from], side)) {
      const before = board[to];
      board[from] = null;
      board[to] = piece;
      const safe = !attacked(board, piece.type === 'K' ? to : king, enemy);
      board[from] = piece;
      board[to] = before;
      if (!safe) continue;
      if (!piece.promoted && PROMOTABLE.includes(piece.type) &&
          (inPromotionZone(from, side) || inPromotionZone(to, side))) {
        yield moveFrom(from, to, true);
      }
      if (piece.promoted || !forcedPromotion(piece.type, to, side)) yield moveFrom(from, to, false);
    }
  }
}

function* drops(position, board, side) {
  const enemy = OTHER_SIDE[side];
  const pawnFiles = new Set();
  if (position.hands[side].P) {
    board.forEach((piece, index) => {
      if (piece?.side === side && piece.type === 'P' && !piece.promoted) pawnFiles.add(index % 9);
    });
  }
  for (const type of HAND_TYPES) {
    if (!position.hands[side][type]) continue;
    for (let to = 0; to < board.length; to++) {
      if (board[to] || forcedPromotion(type, to, side) || (type === 'P' && pawnFiles.has(to % 9))) continue;
      board[to] = PIECE[side][type];
      const safe = !attacked(board, position.kings[side], enemy);
      const pawnChecks = type === 'P' && GEOMETRY[side].P[to].steps[0] === position.kings[enemy];
      // An adjacent checking pawn can only be answered by moving a board piece.
      const pawnMate = safe && pawnChecks && boardMoves(position, board, enemy).next().done;
      board[to] = null;
      if (safe && !pawnMate) yield { from: -1, to, promote: false, drop: type, usi: `${type}*${SQUARES[to]}` };
    }
  }
}

// Internal indexed candidates are also used by the CPU to apply a move it already validated.
export function* legalCandidates(position) {
  const board = position.board.slice();
  yield* boardMoves(position, board, position.turn);
  if (position.capturesToHand) yield* drops(position, board, position.turn);
}

export function legalMoves(position) {
  return Array.from(legalCandidates(position), move => move.usi);
}

export function advanceLegalMove(position, move) {
  const side = position.turn;
  const board = position.board.slice();
  const hands = { ...position.hands };
  let kings = position.kings;
  if (move.drop) {
    board[move.to] = PIECE[side][move.drop];
    hands[side] = { ...hands[side], [move.drop]: hands[side][move.drop] - 1 };
  } else {
    const piece = board[move.from];
    const capture = board[move.to];
    if (capture && position.capturesToHand) {
      hands[side] = { ...hands[side], [capture.type]: hands[side][capture.type] + 1 };
    }
    if (piece.type === 'K') kings = { ...kings, [side]: move.to };
    board[move.to] = move.promote ? PIECE[side][`${piece.type}+`] : piece;
    board[move.from] = null;
  }
  return { board, hands, kings, turn: OTHER_SIDE[side], moveNumber: position.moveNumber + 1, capturesToHand: position.capturesToHand };
}

export function applyMove(position, usi) {
  for (const move of legalCandidates(position)) {
    if (move.usi === usi) return advanceLegalMove(position, move);
  }
  throw new Error(`Illegal Shogi move ${usi}`);
}

function repeatedOutcome(position, history) {
  if (history.length < 4) return null;
  const target = positionKey(position);
  let repetitions = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    if (positionKey(history[i]) !== target) continue;
    repetitions++;
    if (repetitions !== 4) continue;
    const span = history.slice(i + 1);
    for (const side of ['b', 'w']) {
      const replies = span.filter(previous => previous.turn === OTHER_SIDE[side]);
      if (replies.length && replies.every(previous => isInCheck(previous))) {
        return { reason: 'perpetual-check', winner: OTHER_SIDE[side] };
      }
    }
    return { reason: 'repetition', winner: null };
  }
  return null;
}

export function getOutcome(position, history = [position]) {
  if (legalCandidates(position).next().done) {
    const reason = isInCheck(position) ? 'checkmate' : 'no-legal-move';
    return { reason, winner: OTHER_SIDE[position.turn] };
  }
  return repeatedOutcome(position, history);
}
