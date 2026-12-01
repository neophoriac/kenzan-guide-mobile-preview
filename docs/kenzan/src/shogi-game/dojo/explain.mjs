import { attackersOf, getOutcome, isInCheck, legalCandidates, parseUsi, pieceAt, squareAt, squareIndex } from '../rules.mjs';
import { moveLabel, pieceName } from '../board-view.mjs';
import { ui } from './copy/index.mjs';
import { pieceValue, staticExchange } from './exchange.mjs';

function captures(position) {
  const targets = new Set();
  for (const { to } of legalCandidates(position)) {
    if (position.board[to]?.side !== undefined && position.board[to].side !== position.turn) targets.add(to);
  }
  return targets;
}

function newThreat(before, after) {
  const attacking = { ...after, turn: before.turn };
  const possible = captures(attacking);
  if (!possible.size) return;
  const previous = captures(before);
  const threats = [];
  for (const target of possible) {
    if (previous.has(target)) continue;
    const square = squareAt(target);
    const { gain } = staticExchange(attacking, square);
    if (gain > 0) threats.push({ target, square, gain, piece: attacking.board[target] });
  }
  threats.sort((a, b) => b.gain - a.gain || pieceValue(b.piece) - pieceValue(a.piece) || a.target - b.target);
  return threats[0];
}

function distance(from, target) {
  const df = from % 9 - target % 9;
  const dr = Math.floor(from / 9) - Math.floor(target / 9);
  return df * df + dr * dr;
}

function checkingSquare(position, king, side, to) {
  const squares = attackersOf(position, king, side);
  if (squares.includes(to)) return to;
  const index = squareIndex(king);
  return squares.sort((a, b) => distance(squareIndex(a), index) - distance(squareIndex(b), index) ||
    squareIndex(a) - squareIndex(b))[0];
}

export function describeReply(before, move, after, { outcome = getOutcome(after) } = {}) {
  const { to } = parseUsi(move);
  const captured = pieceAt(before, to);
  const king = squareAt(after.kings[after.turn]);
  const humanMove = moveLabel(before, move);
  const arrow = { move, moveText: humanMove, squareMoveText: moveLabel(before, move, { includeDestination: false }) };
  const lines = ui.feedback.reply;
  const marked = (feedback, square, note) => ({
    feedback,
    marks: [{ kind: 'threat', ...arrow }, { kind: 'ring', square, note }],
  });

  if (outcome?.reason === 'checkmate') return marked(lines.mate({ move: humanMove }), king, 'ring');
  if (captured) return marked(lines.capture({ move: humanMove, piece: pieceName(captured).toLowerCase(), square: to }), to, 'replyCapture');
  if (isInCheck(after)) {
    const square = checkingSquare(after, king, before.turn, to);
    const piece = pieceName(pieceAt(after, square)).toLowerCase();
    return marked(lines.check({ move: humanMove, piece, square }), square, 'replyCheck');
  }
  const threat = newThreat(before, after);
  if (threat) {
    const { square, piece } = threat;
    return marked(lines.threat({ move: humanMove, piece: pieceName(piece).toLowerCase(), square }), square, 'replyThreat');
  }
  return { feedback: lines.other({ move: humanMove }), marks: [{ kind: 'reply', ...arrow }] };
}
