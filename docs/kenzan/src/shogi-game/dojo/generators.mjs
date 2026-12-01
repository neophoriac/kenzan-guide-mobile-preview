import { advanceLegalMove, legalCandidates, parseSfen, parseUsi, positionKey, squareAt, squareIndex, toSfen } from '../rules.mjs';
import { coordinateFocus } from './curriculum/positions.mjs';

function ownsMove(position, move, goal, first) {
  const type = move.drop ?? position.board[move.from].type;
  const origin = move.drop ? `${move.drop}*` : squareAt(move.from);
  return (!goal.pieces || goal.pieces.includes(type)) && (!goal.dropOnly || move.drop) &&
    (!goal.keepUnpromoted || !move.promote) && (!first || !goal.origins || goal.origins.includes(origin));
}

function canBeTaken(position, target) {
  for (const reply of legalCandidates(position)) {
    if (reply.to === target) return true;
  }
  return false;
}

export function collectMoves(position, goal, { safe = false, first = true } = {}) {
  const moves = [];
  for (const move of legalCandidates(position)) {
    if (!ownsMove(position, move, goal, first)) continue;
    if (safe && goal.safe && canBeTaken(advanceLegalMove(position, move), move.to)) continue;
    moves.push(move.usi);
  }
  return moves;
}

function findMove(position, usi) {
  for (const move of legalCandidates(position)) if (move.usi === usi) return move;
  throw new Error(`Illegal Shogi move ${usi}`);
}

export function safeCollectMove(position, usi) {
  const move = findMove(position, usi);
  return !canBeTaken(advanceLegalMove(position, move), move.to);
}

export function collectAdvance(position, usi) {
  return { ...advanceLegalMove(position, findMove(position, usi)), turn: position.turn };
}

export function collectPar(position, goal) {
  const coins = new Map(goal.squares.map((square, index) => [squareIndex(square), 1n << BigInt(index)]));
  const remaining = (1n << BigInt(coins.size)) - 1n;
  const queue = [{ position, remaining, parent: null, move: null }];
  const visited = new Set(goal.origins ? [] : [`${positionKey(position)}:${remaining}`]);
  for (let index = 0; index < queue.length; index++) {
    const state = queue[index];
    if (!state.remaining) {
      const moves = [];
      for (let cursor = state; cursor.move; cursor = cursor.parent) moves.push(cursor.move);
      return { par: moves.length, moves: moves.reverse() };
    }
    for (const move of legalCandidates(state.position)) {
      if (!ownsMove(state.position, move, goal, index === 0)) continue;
      const next = advanceLegalMove(state.position, move);
      if (goal.safe && canBeTaken(next, move.to)) continue;
      next.turn = position.turn;
      const left = state.remaining & ~(coins.get(move.to) ?? 0n);
      const key = `${positionKey(next)}:${left}`;
      if (visited.has(key)) continue;
      visited.add(key);
      queue.push({ position: next, remaining: left, parent: state, move: move.usi });
    }
  }
  return { par: null, moves: [] };
}

function seededChoice(seed) {
  let state = Number(seed) >>> 0;
  return values => {
    state = (state + 0x9e3779b9) >>> 0;
    const first = Math.imul(state ^ (state >>> 16), 0x21f0aaad);
    const next = Math.imul(first ^ (first >>> 15), 0x735a2d97);
    const sample = (next ^ (next >>> 15)) >>> 0;
    return values[Math.floor(sample / 0x100000000 * values.length)];
  };
}

const DIAGRAM = '8k/9/9/9/9/9/9/9/K8 b - 1';

export function generateTap({ seed, id, squares = Array.from({ length: 81 }, (_, index) => squareAt(index)) }) {
  const square = seededChoice(seed)(squares);
  return { id, kind: 'tap', start: DIAGRAM, generated: true,
    goal: { type: 'squares', squares: [square], verify: { type: 'named', square } },
    hints: [null, { focus: coordinateFocus(square) }, { focus: [square] }] };
}

export function generateCollect({ seed, id, piece }) {
  const pick = seededChoice(seed);
  const position = parseSfen(DIAGRAM);
  const index = squareIndex(pick(['6g', '5g', '4g', '6f', '5f', '4f']));
  if (piece === 'K') {
    position.board[position.kings.b] = null;
    position.kings.b = index;
  }
  position.board[index] = { type: piece, side: 'b', promoted: false };
  const goal = { type: 'coins', pieces: [piece], squares: [] };
  const routes = [];
  for (const first of collectMoves(position, goal).filter(move => !move.endsWith('+'))) {
    const firstTarget = parseUsi(first).to;
    const next = collectAdvance(position, first);
    for (const second of collectMoves(next, goal)) {
      const target = parseUsi(second).to;
      if (target !== squareAt(index)) routes.push({ squares: [firstTarget, target], first });
    }
  }
  const route = pick(routes);
  goal.squares = route.squares;
  return { id, kind: 'collect', start: toSfen(position), generated: true, goal,
    hints: [null, { focus: [squareAt(index), parseUsi(route.first).to] }, { arrow: route.first }] };
}
