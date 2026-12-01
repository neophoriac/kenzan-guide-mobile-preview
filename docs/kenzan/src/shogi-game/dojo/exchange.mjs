import { advanceLegalMove, attackersOf, legalCandidates, pieceAt, squareIndex } from '../rules.mjs';
import { otherSide } from './attacks.mjs';

const BASE_POINTS = { P: 100, L: 290, N: 320, S: 430, G: 520, B: 830, R: 1000, K: 0 };
const PROMOTED_POINTS = { P: 500, L: 510, N: 510, S: 550, B: 1130, R: 1350 };

export function pieceValue(piece) {
  if (typeof piece === 'string') return BASE_POINTS[piece];
  return piece ? (piece.promoted ? PROMOTED_POINTS : BASE_POINTS)[piece.type] : 0;
}

export function exchangeCounts(position, square, attacker = position.turn) {
  return {
    attackers: attackersOf(position, square, attacker),
    defenders: attackersOf(position, square, otherSide(attacker)),
  };
}

export function captureValue(position, victim) {
  if (!victim) return 0;
  return pieceValue(victim) + (position.capturesToHand ? pieceValue(victim.type) : 0);
}

// Either side can stop trading. Every considered recapture must leave its king safe.
function bestTrade(position, target) {
  const victim = position.board[target];
  if (!victim || victim.side === position.turn || victim.type === 'K') return { gain: 0, moves: [] };
  let best = { gain: 0, moves: [] };
  for (const move of legalCandidates(position)) {
    if (move.to !== target) continue;
    const result = trade(position, move, victim);
    if (result.gain > best.gain) best = result;
  }
  return best;
}

function trade(position, move, victim) {
  const next = advanceLegalMove(position, move);
  const reply = bestTrade(next, move.to);
  const promotion = pieceValue(next.board[move.to]) - pieceValue(position.board[move.from]);
  return { gain: captureValue(position, victim) + promotion - reply.gain, moves: [move.usi, ...reply.moves] };
}

export function staticExchange(position, square, firstMove) {
  const target = squareIndex(square);
  if (!firstMove) return bestTrade(position, target);
  const capture = Array.from(legalCandidates(position)).find(move => move.usi === firstMove && move.to === target);
  const victim = pieceAt(position, square);
  if (!capture || !victim) throw new Error(`Expected a legal capture on ${square}: ${firstMove}`);
  return trade(position, capture, victim);
}
