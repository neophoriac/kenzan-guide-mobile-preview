import {
  advanceLegalMove, attackersOf, isInCheck, legalCandidates, legalMoves, parseUsi, pieceAt, pieceReach, squareAt,
  squareIndex,
} from '../rules.mjs';
import { otherSide } from './attacks.mjs';
import { staticExchange } from './exchange.mjs';

function pinnedPieces(position, side) {
  const king = squareAt(position.kings[side]);
  const opponent = otherSide(side);
  const known = new Set(attackersOf(position, king, opponent));
  const board = position.board.slice();
  return position.board.flatMap((piece, index) => {
    if (piece?.side !== side || piece.type === 'K') return [];
    board[index] = null;
    const discovered = attackersOf({ ...position, board }, king, opponent);
    board[index] = piece;
    return discovered.some(square => !known.has(square)) ? [squareAt(index)] : [];
  });
}

export function tapAnswers(position, goal) {
  const verify = goal.verify;
  switch (verify?.type) {
    case undefined: return [...goal.squares];
    case 'named': return [verify.square];
    case 'reach': return pieceReach(position, verify.from);
    case 'checkers': return attackersOf(position, squareAt(position.kings[position.turn]), otherSide(position.turn));
    case 'pinned': return pinnedPieces(position, verify.side ?? otherSide(position.turn));
    case 'illegal-drop': {
      const legal = new Set(legalMoves(position));
      const candidates = verify.candidates ?? position.board.map((_, index) => squareAt(index));
      return candidates.filter(square => !pieceAt(position, square) && !legal.has(`${verify.piece}*${square}`));
    }
    case 'forced-promotion': {
      const moves = legalMoves(position).filter(move => move.startsWith(verify.from));
      const legal = new Set(moves);
      return moves.filter(move => move.endsWith('+') && !legal.has(move.slice(0, -1))).map(move => parseUsi(move).to);
    }
    default: throw new Error(`Unknown tap verification: ${verify.type}`);
  }
}

export function tapSolved(tapped, squares) {
  return tapped.size === squares.length && squares.every(square => tapped.has(square));
}

export function acceptedMove(proofNode, usi) {
  return proofNode?.accept?.[usi];
}

function answersCheck(goal, before, move, after) {
  if (!isInCheck(before)) return false;
  if (goal.drop !== undefined && goal.drop !== Boolean(move.drop)) return false;
  const king = squareAt(before.kings[before.turn]);
  const checkerCaptured = attackersOf(before, king, otherSide(before.turn)).includes(move.to);
  if (goal.method === 'capture') return checkerCaptured;
  const kingMoved = pieceAt(before, move.from)?.type === 'K';
  if (goal.method === 'king') return kingMoved && !checkerCaptured;
  if (checkerCaptured || kingMoved) return !goal.method;
  return (!goal.method || goal.method === 'block') && staticExchange(after, move.to).gain <= 0;
}

function attacksTargets(goal, move, after) {
  const piece = pieceAt(after, move.to);
  if (goal.piece && goal.piece !== piece.type || goal.drop !== undefined && goal.drop !== Boolean(move.drop) ||
      goal.from && goal.from !== move.from || goal.to && goal.to !== move.to || goal.quiet && isInCheck(after)) return false;
  const reaches = new Set(pieceReach(after, move.to, { includeKings: true }));
  const hits = goal.targets.every(square => reaches.has(square) &&
    (goal.type !== 'fork' || pieceAt(after, square)?.side === after.turn));
  return hits && (!goal.safe || staticExchange(after, move.to).gain <= 0);
}

function* forkReplies(goal, move, position) {
  const targets = goal.targets.map(square => square === move.from && !goal.fixed ? move.to : square);
  if (targets.some(square => pieceAt(position, square)?.side !== otherSide(position.turn))) return;
  const fork = { ...goal, type: 'fork', targets, safe: goal.safe ?? true };
  for (const reply of legalCandidates(position)) {
    const type = reply.drop ?? position.board[reply.from].type;
    if (goal.piece && goal.piece !== type) continue;
    const after = advanceLegalMove(position, reply);
    if (attacksTargets(fork, parseUsi(reply.usi), after)) yield { reply, after, targets };
  }
}

function forkGain({ reply, after, targets }, attacker) {
  // After the fork, compare the exchanges that the forking piece itself threatens.
  const position = { ...after, turn: attacker };
  const squares = new Set(targets.map(squareIndex));
  let best = 0;
  for (const capture of legalCandidates(position)) {
    if (capture.from === reply.to && squares.has(capture.to)) {
      best = Math.max(best, staticExchange(position, squareAt(capture.to), capture.usi).gain);
    }
  }
  return best;
}

function bestReply(replies) {
  let best;
  for (const [move, gain] of replies) {
    if (!best || gain > best.gain || gain === best.gain && move < best.move) best = { move, gain };
  }
  return best?.move;
}

// The position is after the learner's rejected move, with the opponent to move.
export function defendThreatReply(goal, position, learnerMove) {
  switch (goal.type) {
    case 'avoid-fork':
      return bestReply(Array.from(forkReplies({ ...goal, safe: false }, parseUsi(learnerMove), position),
        fork => [fork.reply.usi, forkGain(fork, position.turn)]));
    case 'save-piece': {
      const move = parseUsi(learnerMove);
      const square = move.from === goal.square ? move.to : goal.square;
      if (pieceAt(position, square)?.side !== otherSide(position.turn)) return;
      const target = squareIndex(square);
      return bestReply(Array.from(legalCandidates(position)).filter(capture => capture.to === target)
        .map(capture => [capture.usi, staticExchange(position, square, capture.usi).gain]));
    }
    case 'avoid-mate':
      for (const move of legalCandidates(position)) {
        const after = advanceLegalMove(position, move);
        if (isInCheck(after) && legalCandidates(after).next().done) return move.usi;
      }
      break;
  }
}

function holdsPiece(position, square, type, promoted, side) {
  const piece = position.board[squareIndex(square)];
  return piece?.type === type && piece.side === side && (promoted === undefined || promoted === piece.promoted);
}

export function buildMoves(position, goal, interrupt) {
  const moves = [];
  for (const move of legalCandidates(position)) {
    const type = move.drop ?? position.board[move.from].type;
    if (interrupt || ((!goal.pieces || goal.pieces.includes(type)) &&
        (!goal.area || goal.area.includes(squareAt(move.to))))) {
      moves.push(move.usi);
    }
  }
  return moves;
}

export function shapeReached(position, goal, side) {
  return Object.entries(goal.squares).every(([square, code]) =>
    holdsPiece(position, square, code.at(-1), code.startsWith('+'), side));
}

// These predicates are evaluated after a move that has already passed the shared legality checks.
export function goalReached(goal, before, usi, after) {
  const move = parseUsi(usi);
  switch (goal.type) {
    case 'move': return goal.moves.includes(usi);
    case 'promote': return move.promote === (goal.promote ?? true) && (!goal.from || move.from === goal.from) &&
      (!goal.to || move.to === goal.to);
    case 'drop-check': return Boolean(move.drop) && (!goal.piece || move.drop === goal.piece) &&
      pieceReach(after, move.to, { includeKings: true }).includes(squareAt(after.kings[after.turn])) &&
      (!goal.safe || staticExchange(after, move.to).gain <= 0);
    case 'answer-check': return answersCheck(goal, before, move, after);
    case 'attack':
    case 'fork': return attacksTargets(goal, move, after);
    case 'pin': return pinnedPieces(after, after.turn).includes(goal.target);
    case 'shape': return shapeReached(after, goal, before.turn);
    case 'piece-on': return holdsPiece(after, goal.square, goal.piece, goal.promoted, before.turn);
    case 'save-piece': {
      const moved = move.from === goal.square;
      const target = moved ? move.to : goal.square;
      return pieceAt(before, goal.square)?.side === before.turn &&
        (goal.moved === undefined || moved === goal.moved) && staticExchange(after, target).gain <= 0;
    }
    case 'avoid-fork': return forkReplies(goal, move, after).next().done;
    default: return false;
  }
}
